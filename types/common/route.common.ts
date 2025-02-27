export interface Route  {
  name: string;
  icon?: Component | null;
  path?: string;
  sub?: {
    name: string;
    path: string;
  }[]
}