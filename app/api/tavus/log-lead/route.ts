import { NextResponse } from 'next/server';
import type { LogLeadParams } from '@/lib/types';
import { sendLeadNotificationEmail } from '@/lib/resend';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<LogLeadParams>;

    if (!body.first_name || !body.phone || !body.vehicle || !body.interest) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: first_name, phone, vehicle, interest' },
        { status: 400 }
      );
    }

    const validInterests = ['high', 'medium', 'low', 'declined', 'vehicle_sold'] as const;
    if (!validInterests.includes(body.interest as typeof validInterests[number])) {
      return NextResponse.json(
        { success: false, error: `Invalid interest level. Must be one of: ${validInterests.join(', ')}` },
        { status: 400 }
      );
    }

    const params: LogLeadParams = {
      first_name: body.first_name,
      last_name: body.last_name,
      phone: body.phone,
      vehicle: body.vehicle,
      interest: body.interest as LogLeadParams['interest'],
      follow_up_preference: body.follow_up_preference,
      email: body.email,
      dealership_name: body.dealership_name,
      qr_scan_id: body.qr_scan_id,
      notes: body.notes,
    };

    await sendLeadNotificationEmail(params);

    return NextResponse.json({
      success: true,
      message: `Lead logged — ${params.interest} interest. ${params.follow_up_preference ? `Follow-up: ${params.follow_up_preference}` : ''}`,
    });
  } catch (err) {
    console.error('log-lead error:', err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
