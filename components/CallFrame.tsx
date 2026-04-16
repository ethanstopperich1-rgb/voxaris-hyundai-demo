'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface DailyCallObject {
  on: (event: string, handler: (event?: Record<string, unknown>) => void) => void;
  join: (opts: { url: string; userName?: string }) => Promise<void>;
  leave: () => void;
  destroy: () => void;
  sendAppMessage: (msg: Record<string, unknown>, to: string) => void;
  iframe: () => HTMLIFrameElement | null;
}

interface DailyFactory {
  createFrame: (container: HTMLElement, opts?: Record<string, unknown>) => DailyCallObject;
}

declare global {
  interface Window {
    Daily?: DailyFactory;
  }
}

interface CallFrameProps {
  conversationUrl: string;
  conversationId: string;
  firstName?: string;
  onCallEnd: (booked: boolean) => void;
  onStatusChange: (status: 'connecting' | 'live' | 'ended') => void;
}

export function CallFrame({ conversationUrl, conversationId, firstName, onCallEnd, onStatusChange }: CallFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callRef = useRef<DailyCallObject | null>(null);
  const [showBookedToast, setShowBookedToast] = useState(false);
  const bookedRef = useRef(false);

  const endCall = useCallback(() => {
    if (callRef.current) {
      try {
        callRef.current.leave();
      } catch {
        // already left
      }
    }
  }, []);

  const handleToolCall = useCallback(
    async (
      call: DailyCallObject,
      toolName: string,
      parameters: Record<string, unknown>,
      inferenceId: string
    ) => {
      let result: Record<string, unknown>;

      try {
        if (toolName === 'book_appointment') {
          const res = await fetch('/api/tavus/book-appointment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(parameters),
          });
          result = await res.json();
          if ((result as { success?: boolean }).success) {
            bookedRef.current = true;
            setShowBookedToast(true);
            setTimeout(() => setShowBookedToast(false), 5000);
          }
        } else if (toolName === 'log_lead') {
          const res = await fetch('/api/tavus/log-lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(parameters),
          });
          result = await res.json();
        } else {
          result = { success: false, error: `Unknown tool: ${toolName}` };
        }
      } catch (err) {
        result = { success: false, error: err instanceof Error ? err.message : 'Unknown error' };
      }

      call.sendAppMessage(
        {
          message_type: 'conversation',
          event_type: 'conversation.tool_call_result',
          conversation_id: conversationId,
          properties: {
            inference_id: inferenceId,
            tool_name: toolName,
            result: JSON.stringify(result),
          },
        },
        '*'
      );
    },
    [conversationId]
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    let destroyed = false;

    const initCall = async () => {
      // Load Daily.js from CDN (pinned version)
      if (!window.Daily) {
        const existing = document.querySelector('script[src*="daily-js"]');
        if (!existing) {
          await new Promise<void>((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/@daily-co/daily-js';
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load Daily.js'));
            document.head.appendChild(script);
          });
        }
      }

      if (destroyed || !window.Daily || !containerRef.current) return;

      const call = window.Daily.createFrame(containerRef.current, {
        iframeStyle: {
          width: '100%',
          height: '100%',
          border: 'none',
          borderRadius: '0px',
        },
        showLeaveButton: false,
        showFullscreenButton: false,
        userName: firstName || 'Guest',
      });

      callRef.current = call;

      call.on('joined-meeting', () => {
        if (!destroyed) onStatusChange('live');
      });

      call.on('left-meeting', () => {
        if (!destroyed) {
          onStatusChange('ended');
          onCallEnd(bookedRef.current);
        }
      });

      call.on('error', (evt) => {
        console.error('Daily error:', evt);
        if (!destroyed) {
          onStatusChange('ended');
          onCallEnd(bookedRef.current);
        }
      });

      call.on('app-message', (event) => {
        const data = event?.data as Record<string, unknown> | undefined;
        if (data?.event_type !== 'conversation.tool_call') return;
        const props = data.properties as {
          tool_name: string;
          parameters: Record<string, unknown>;
          inference_id: string;
        };
        handleToolCall(call, props.tool_name, props.parameters, props.inference_id);
      });

      onStatusChange('connecting');
      await call.join({ url: conversationUrl, userName: firstName || 'Guest' });
    };

    initCall().catch((err) => {
      console.error('Failed to initialize call:', err);
    });

    return () => {
      destroyed = true;
      if (callRef.current) {
        try {
          callRef.current.leave();
          callRef.current.destroy();
        } catch {
          // already destroyed
        }
      }
    };
  }, [conversationUrl, conversationId, firstName, onCallEnd, onStatusChange, handleToolCall]);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" />

      {/* End Call button — always visible during call */}
      <button
        onClick={endCall}
        className="absolute bottom-6 left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        aria-label="End call"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 0 1 0 7.072m2.828-9.9a9 9 0 0 1 0 12.728M6.343 6.343a9 9 0 0 0 0 12.728m2.829-9.9a5 5 0 0 0 0 7.072M12 12h.01" />
        </svg>
      </button>

      {/* Booked toast overlay */}
      {showBookedToast && (
        <div className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#16a34a]/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm">
          Appointment booked! Check your email.
        </div>
      )}
    </div>
  );
}
