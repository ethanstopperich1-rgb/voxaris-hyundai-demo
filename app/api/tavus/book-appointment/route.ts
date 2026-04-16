import { NextResponse } from 'next/server';
import type { BookAppointmentParams } from '@/lib/types';
import { buildAdfXml } from '@/lib/adf';
import {
  sendLeadSummaryEmail,
  sendAdfEmail,
  sendCustomerConfirmationEmail,
} from '@/lib/resend';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<BookAppointmentParams>;

    if (!body.customer_first_name || !body.customer_phone || !body.vehicle || !body.appointment_date || !body.appointment_time) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const params: BookAppointmentParams = {
      customer_first_name: body.customer_first_name,
      customer_last_name: body.customer_last_name,
      customer_phone: body.customer_phone,
      customer_email: body.customer_email,
      vehicle: body.vehicle,
      appointment_date: body.appointment_date,
      appointment_time: body.appointment_time,
      equity_estimate: body.equity_estimate,
      dealership_name: body.dealership_name,
      dealership_address: body.dealership_address,
      qr_scan_id: body.qr_scan_id,
      notes: body.notes,
    };

    const adfXml = buildAdfXml(params);

    // Fire all 3 emails in parallel
    const results = await Promise.allSettled([
      sendLeadSummaryEmail(params),
      sendAdfEmail(adfXml, params),
      sendCustomerConfirmationEmail(params),
    ]);

    const failures = results.filter((r) => r.status === 'rejected');
    if (failures.length > 0) {
      console.error('Some emails failed:', failures);
    }

    return NextResponse.json({
      success: true,
      message: `Appointment booked for ${params.appointment_date} at ${params.appointment_time}. ${params.customer_email ? 'Confirmation email sent.' : ''}`,
      appointment_date: params.appointment_date,
      appointment_time: params.appointment_time,
      dealership_name: params.dealership_name,
    });
  } catch (err) {
    console.error('book-appointment error:', err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
