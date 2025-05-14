import type { DateTimeQuery } from "./pagination.dto";

export interface DashboardCardDTO {
  total_campaign: CardDto;
  total_quicksend: CardDto;
  total_send_fail: CardDto;
  total_send_success: CardDto;
}

export enum CardDirection {
  UP = "up",
  DOWN = "down",
  NEATURAL = "neutral",
}

export interface CardDto {
  direction: CardDirection;
  percentage: string;
  total: number;
}

export interface DashboardCardQuery extends DateTimeQuery {}