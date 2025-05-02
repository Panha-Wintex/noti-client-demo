export interface CreateSendWithFileDTO {
  campaign_name: string;
  sender_id: string;
  schedule: boolean;
  schedule_date: string;
  schedule_time: string;
  timezone: string;
  file_path?: string;
}