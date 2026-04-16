import { Resend } from 'resend';
import type { BookAppointmentParams, LogLeadParams } from './types';

const FROM_EMAIL = 'admin@voxaris.io';
const LEAD_EMAIL = 'ethan@voxaris.io';

/** Escape HTML special characters to prevent XSS in email templates */
function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not configured');
  return new Resend(apiKey);
}

export function buildLeadSummaryHtml(p: BookAppointmentParams): string {
  const fullName = esc([p.customer_first_name, p.customer_last_name].filter(Boolean).join(' '));
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0f1e;color:#f8fafc;padding:32px;">
<div style="max-width:600px;margin:0 auto;background:#0f172a;border-radius:12px;padding:32px;border:1px solid #1e293b;">
  <div style="text-align:center;margin-bottom:24px;">
    <h1 style="color:#3b82f6;font-size:24px;margin:0;">New VIP Appraisal Booked</h1>
    <p style="color:#64748b;font-size:14px;margin:4px 0 0;">via Voxaris Talking Postcard</p>
  </div>
  <table style="width:100%;border-collapse:collapse;">
    <tr><td style="padding:8px 0;color:#94a3b8;width:140px;">Customer</td><td style="padding:8px 0;color:#f8fafc;font-weight:600;">${fullName}</td></tr>
    <tr><td style="padding:8px 0;color:#94a3b8;">Phone</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.customer_phone)}</td></tr>
    ${p.customer_email ? `<tr><td style="padding:8px 0;color:#94a3b8;">Email</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.customer_email)}</td></tr>` : ''}
    <tr><td style="padding:8px 0;color:#94a3b8;">Vehicle</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.vehicle)}</td></tr>
    <tr><td style="padding:8px 0;color:#94a3b8;">Appt Date</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.appointment_date)}</td></tr>
    <tr><td style="padding:8px 0;color:#94a3b8;">Appt Time</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.appointment_time)}</td></tr>
    ${p.equity_estimate ? `<tr><td style="padding:8px 0;color:#94a3b8;">Equity Est.</td><td style="padding:8px 0;color:#f8fafc;">$${esc(p.equity_estimate)}</td></tr>` : ''}
    ${p.dealership_name ? `<tr><td style="padding:8px 0;color:#94a3b8;">Dealership</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.dealership_name)}</td></tr>` : ''}
    ${p.notes ? `<tr><td style="padding:8px 0;color:#94a3b8;">Notes</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.notes)}</td></tr>` : ''}
    ${p.qr_scan_id ? `<tr><td style="padding:8px 0;color:#94a3b8;">QR Scan ID</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.qr_scan_id)}</td></tr>` : ''}
  </table>
  <div style="margin-top:24px;padding-top:16px;border-top:1px solid #1e293b;text-align:center;color:#64748b;font-size:12px;">Powered by Voxaris</div>
</div></body></html>`;
}

export function buildCustomerConfirmationHtml(p: BookAppointmentParams): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#fff;color:#1a1a1a;padding:32px;">
<div style="max-width:600px;margin:0 auto;">
  <div style="text-align:center;margin-bottom:32px;">
    <h1 style="color:#002C5F;font-size:28px;margin:0;">Your VIP Appraisal is Confirmed</h1>
  </div>
  <p>Hi ${esc(p.customer_first_name)},</p>
  <p>Great news! Your VIP vehicle appraisal has been scheduled at <strong>${esc(p.dealership_name ?? 'the dealership')}</strong>.</p>
  <div style="background:#f0f4ff;border-radius:12px;padding:24px;margin:24px 0;border-left:4px solid #002C5F;">
    <p style="margin:0 0 8px;"><strong>Vehicle:</strong> ${esc(p.vehicle)}</p>
    <p style="margin:0 0 8px;"><strong>Date:</strong> ${esc(p.appointment_date)}</p>
    <p style="margin:0 0 8px;"><strong>Time:</strong> ${esc(p.appointment_time)}</p>
    ${p.dealership_address ? `<p style="margin:0;"><strong>Location:</strong> ${esc(p.dealership_address)}</p>` : ''}
  </div>
  <div style="background:#f8fdf0;border-radius:12px;padding:20px;margin:24px 0;">
    <p style="margin:0;font-weight:600;color:#16a34a;">What to bring:</p>
    <ul style="margin:8px 0 0;padding-left:20px;color:#374151;">
      <li>Your original mailer/postcard</li>
      <li>Vehicle registration</li>
      <li>All keys and key fobs</li>
      <li>Valid photo ID</li>
    </ul>
  </div>
  <p>When you arrive, ask for the <strong>VIP desk</strong> — they'll be expecting you.</p>
  <p style="color:#64748b;font-size:14px;margin-top:32px;">If you need to reschedule, just reply to this email or call the dealership directly.</p>
  <div style="margin-top:32px;padding-top:16px;border-top:1px solid #e5e7eb;text-align:center;color:#9ca3af;font-size:12px;">Powered by Voxaris</div>
</div></body></html>`;
}

function interestBadgeColor(level: string): string {
  const map: Record<string, string> = { high: '#16a34a', medium: '#eab308', low: '#f97316', declined: '#ef4444', vehicle_sold: '#94a3b8' };
  return map[level] ?? '#94a3b8';
}

export function buildLeadNotificationHtml(p: LogLeadParams): string {
  const badge = interestBadgeColor(p.interest);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0f1e;color:#f8fafc;padding:32px;">
<div style="max-width:600px;margin:0 auto;background:#0f172a;border-radius:12px;padding:32px;border:1px solid #1e293b;">
  <div style="text-align:center;margin-bottom:24px;">
    <h1 style="color:#94a3b8;font-size:24px;margin:0;">Lead Activity</h1>
    <div style="display:inline-block;background:${badge};color:#fff;padding:4px 16px;border-radius:99px;font-size:13px;font-weight:600;margin-top:8px;text-transform:uppercase;">${p.interest}</div>
  </div>
  <table style="width:100%;border-collapse:collapse;">
    <tr><td style="padding:8px 0;color:#94a3b8;width:140px;">Customer</td><td style="padding:8px 0;color:#f8fafc;font-weight:600;">${esc([p.first_name, p.last_name].filter(Boolean).join(' '))}</td></tr>
    <tr><td style="padding:8px 0;color:#94a3b8;">Phone</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.phone)}</td></tr>
    ${p.email ? `<tr><td style="padding:8px 0;color:#94a3b8;">Email</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.email)}</td></tr>` : ''}
    <tr><td style="padding:8px 0;color:#94a3b8;">Vehicle</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.vehicle)}</td></tr>
    ${p.dealership_name ? `<tr><td style="padding:8px 0;color:#94a3b8;">Dealership</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.dealership_name)}</td></tr>` : ''}
    ${p.follow_up_preference ? `<tr><td style="padding:8px 0;color:#94a3b8;">Follow-up</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.follow_up_preference)}</td></tr>` : ''}
    ${p.notes ? `<tr><td style="padding:8px 0;color:#94a3b8;">Notes</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.notes)}</td></tr>` : ''}
    ${p.qr_scan_id ? `<tr><td style="padding:8px 0;color:#94a3b8;">QR Scan ID</td><td style="padding:8px 0;color:#f8fafc;">${esc(p.qr_scan_id)}</td></tr>` : ''}
  </table>
  <div style="margin-top:24px;padding-top:16px;border-top:1px solid #1e293b;text-align:center;color:#64748b;font-size:12px;">Powered by Voxaris</div>
</div></body></html>`;
}

export async function sendLeadSummaryEmail(p: BookAppointmentParams): Promise<void> {
  const fullName = [p.customer_first_name, p.customer_last_name].filter(Boolean).join(' ');
  await getResend().emails.send({
    from: FROM_EMAIL, to: LEAD_EMAIL,
    subject: `New VIP Appraisal — ${fullName} — ${p.vehicle}`,
    html: buildLeadSummaryHtml(p),
  });
}

export async function sendAdfEmail(adfXml: string, p: BookAppointmentParams): Promise<void> {
  const fullName = [p.customer_first_name, p.customer_last_name].filter(Boolean).join(' ');
  await getResend().emails.send({
    from: FROM_EMAIL, to: LEAD_EMAIL,
    subject: `ADF Lead — ${fullName} — ${p.vehicle}`,
    html: `<pre style="font-family:monospace;font-size:12px;white-space:pre-wrap;">${adfXml.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`,
  });
}

export async function sendCustomerConfirmationEmail(p: BookAppointmentParams): Promise<void> {
  const email = p.customer_email?.trim();
  if (!email || !email.includes('@')) return;
  await getResend().emails.send({
    from: FROM_EMAIL, to: email,
    subject: `Your VIP Appraisal at ${p.dealership_name ?? 'the dealership'} is Confirmed`,
    html: buildCustomerConfirmationHtml(p),
  });
}

export async function sendLeadNotificationEmail(p: LogLeadParams): Promise<void> {
  const fullName = [p.first_name, p.last_name].filter(Boolean).join(' ');
  await getResend().emails.send({
    from: FROM_EMAIL, to: LEAD_EMAIL,
    subject: `Lead [${p.interest.toUpperCase()}] — ${fullName} — ${p.vehicle}`,
    html: buildLeadNotificationHtml(p),
  });
}
