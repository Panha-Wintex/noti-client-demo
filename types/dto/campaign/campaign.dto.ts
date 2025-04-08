export interface CampaignDTO {
  uid: string;
  created_at: string;
  campaign_name: string;
  schedule_time: string | null;
  status: string;
  upload_type: string;
  delivery_at: string;
  cashback_at: string | null;
  percent_success: number;
  contact: number;
}
