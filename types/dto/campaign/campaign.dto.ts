export interface CampaignDTO {
  uid: string;
  created_at: string;
  campaign_name: string;
  schedule_time: string | null;
  status: CampaignStatus;
  upload_type: string;
  delivery_at: string;
  cashback_at: string | null;
  percent_success: number;
  contact: number;
}

export type CampaignStatus = 'DELIVERED' | 'CANCELLED' | 'PROCESSING' | 'FAILED' | 'SCHEDULED'

export interface CreateCampaignDTO {
  campaign_name: string;
  sender_id: string;
  contact_groups: string[];
  message: string;
  schedule?: boolean;
  schedule_date?: string;
  schedule_time?: string;
  timezone?: string;
}
