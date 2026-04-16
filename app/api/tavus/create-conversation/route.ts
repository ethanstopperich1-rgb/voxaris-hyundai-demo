import { NextResponse } from 'next/server';
import { createConversation } from '@/lib/tavus';
import type { CreateConversationRequest } from '@/lib/types';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<CreateConversationRequest>;

    if (!body.first_name || !body.vehicle || !body.dealership_name) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: first_name, vehicle, dealership_name' },
        { status: 400 }
      );
    }

    // Check if Tavus credentials are configured
    if (!process.env.TAVUS_API_KEY || process.env.TAVUS_API_KEY === 'your_tavus_api_key') {
      // Demo mode — return a mock conversation so the UI flow still works
      return NextResponse.json({
        success: true,
        demo: true,
        conversation_url: '',
        conversation_id: 'demo-' + Date.now(),
        message: 'Demo mode — Tavus API key not configured. Set TAVUS_API_KEY in .env.local.',
      });
    }

    const params: CreateConversationRequest = {
      first_name: body.first_name,
      vehicle: body.vehicle,
      dealership_name: body.dealership_name,
      dealership_address: body.dealership_address ?? '',
      dealership_hours: body.dealership_hours ?? '',
      equity_estimate: body.equity_estimate ?? '',
      qr_scan_id: body.qr_scan_id ?? '',
      scan_timestamp: body.scan_timestamp ?? new Date().toISOString(),
    };

    const result = await createConversation(params);

    return NextResponse.json({
      success: true,
      conversation_url: result.conversation_url,
      conversation_id: result.conversation_id,
    });
  } catch (err) {
    console.error('create-conversation error:', err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
