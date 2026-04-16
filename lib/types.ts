// URL params from QR code mailer
export interface URLParams {
  first_name: string;
  vehicle: string;
  dealership_name: string;
  dealership_address: string;
  dealership_hours: string;
  equity_estimate: string;
  qr_scan_id: string;
  scan_timestamp: string;
}

// Tavus create-conversation request
export interface CreateConversationRequest extends URLParams {}

export interface CreateConversationResponse {
  conversation_url: string;
  conversation_id: string;
}

// Matches exact tool schema from persona JSON: book_appointment
export interface BookAppointmentParams {
  customer_first_name: string;
  customer_last_name?: string;
  customer_phone: string;
  customer_email?: string;
  vehicle: string;
  appointment_date: string;
  appointment_time: string;
  equity_estimate?: string;
  dealership_name?: string;
  dealership_address?: string;
  qr_scan_id?: string;
  notes?: string;
}

// Matches exact tool schema from persona JSON: log_lead
export interface LogLeadParams {
  first_name: string;
  last_name?: string;
  phone: string;
  vehicle: string;
  interest: 'high' | 'medium' | 'low' | 'declined' | 'vehicle_sold';
  follow_up_preference?: string;
  email?: string;
  dealership_name?: string;
  qr_scan_id?: string;
  notes?: string;
}

export interface ToolCallEvent {
  event_type: 'conversation.tool_call';
  properties: {
    tool_name: string;
    parameters: Record<string, unknown>;
    inference_id: string;
  };
}

export interface ToolCallResult {
  message_type: 'conversation';
  event_type: 'conversation.tool_call_result';
  conversation_id: string;
  properties: {
    inference_id: string;
    tool_name: string;
    result: string;
  };
}

