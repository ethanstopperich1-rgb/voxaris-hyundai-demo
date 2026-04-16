import type { BookAppointmentParams } from './types';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildAdfXml(p: BookAppointmentParams): string {
  const now = new Date().toISOString();
  const parts = p.vehicle.split(' ');
  const year = parts[0] ?? '';
  const make = parts[1] ?? '';
  const model = parts.slice(2).join(' ') ?? '';
  const fullName = [p.customer_first_name, p.customer_last_name].filter(Boolean).join(' ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?adf version="1.0"?>
<adf>
  <prospect>
    <id sequence="1" source="Voxaris AI">${escapeXml(p.qr_scan_id ?? 'unknown')}</id>
    <requestdate>${now}</requestdate>
    <vehicle>
      <year>${escapeXml(year)}</year>
      <make>${escapeXml(make)}</make>
      <model>${escapeXml(model)}</model>
    </vehicle>
    <customer>
      <contact>
        <name part="full">${escapeXml(fullName)}</name>
        ${p.customer_email ? `<email>${escapeXml(p.customer_email)}</email>` : ''}
        <phone type="phone">${escapeXml(p.customer_phone)}</phone>
      </contact>
      <comments>VIP Buyback Appraisal — Scheduled via AI Video Agent (Voxaris Talking Postcard).
Preferred Date: ${escapeXml(p.appointment_date)}
Preferred Time: ${escapeXml(p.appointment_time)}
${p.equity_estimate ? `Equity Estimate: $${escapeXml(p.equity_estimate)}` : ''}
${p.notes ? `Notes: ${escapeXml(p.notes)}` : ''}</comments>
    </customer>
    <vendor>
      <vendorname>${escapeXml(p.dealership_name ?? '')}</vendorname>
      <contact>
        <name part="full">Voxaris AI Appraisal Assistant</name>
        <email>admin@voxaris.io</email>
      </contact>
    </vendor>
    <provider>
      <name part="full">Voxaris</name>
      <service>AI Video Appraisal — Talking Postcard</service>
      <url>https://voxaris.io</url>
    </provider>
  </prospect>
</adf>`;
}
