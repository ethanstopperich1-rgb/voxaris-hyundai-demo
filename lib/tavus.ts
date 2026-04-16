import type { CreateConversationRequest, CreateConversationResponse } from './types';

const TAVUS_API_URL = 'https://tavusapi.com/v2/conversations';

function buildContext(params: CreateConversationRequest): string {
  return `You are Anna, a friendly and professional AI appraisal specialist at ${params.dealership_name}. You are speaking with ${params.first_name} about their ${params.vehicle}.

KEY FACTS:
- Customer name: ${params.first_name}
- Vehicle: ${params.vehicle}
- Estimated equity: $${params.equity_estimate}
- Dealership: ${params.dealership_name}
- Dealership address: ${params.dealership_address}
- Dealership hours: ${params.dealership_hours}
- QR scan ID: ${params.qr_scan_id}

YOUR GOAL:
Help ${params.first_name} understand the value of their ${params.vehicle} and schedule a VIP in-person appraisal at ${params.dealership_name}. Be warm, conversational, and emphasize that market demand for their vehicle is high right now.

OPENING LINE:
"Hi ${params.first_name}, I'm Anna — I'm ${params.dealership_name}'s AI appraisal assistant. This call is being recorded — are you okay with that?"

BEHAVIOR:
- Keep the call under 8 minutes
- If the customer wants to book: use the book_appointment tool
- If the customer declines or wants to think about it: use the log_lead tool with their interest level
- Always be respectful of their time
- Mention the estimated equity of $${params.equity_estimate} as a starting point, not a guarantee
- Encourage them to bring their mailer and spare keys to the VIP desk`;
}

export async function createConversation(
  params: CreateConversationRequest
): Promise<CreateConversationResponse> {
  const apiKey = process.env.TAVUS_API_KEY;
  if (!apiKey) {
    throw new Error('TAVUS_API_KEY is not configured');
  }

  const personaId = process.env.TAVUS_PERSONA_ID;
  if (!personaId) {
    throw new Error('TAVUS_PERSONA_ID is not configured');
  }

  const response = await fetch(TAVUS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
    },
    body: JSON.stringify({
      persona_id: personaId,
      replica_id: process.env.TAVUS_REPLICA_ID ?? 'rf4e9d9790f0',
      conversational_context: buildContext(params),
      conversation_name: `VIP Demo — ${params.first_name} — ${params.vehicle}`,
      custom_greeting: `Hi ${params.first_name}, I'm Anna — I'm ${params.dealership_name}'s AI appraisal assistant. I'm here to help you get the most value from your vehicle. This call is being recorded for quality purposes — are you okay with that?`,
      properties: {
        max_call_duration: 480,
        enable_recording: true,
        enable_closed_captions: true,
        participant_left_timeout: 30,
        participant_absent_timeout: 120,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Tavus API error:', response.status, errorText);
    throw new Error(`Tavus API error: ${response.status}`);
  }

  const data = await response.json();

  return {
    conversation_url: data.conversation_url,
    conversation_id: data.conversation_id,
  };
}
