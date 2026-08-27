export type Condition = "under" | "over";

export type Game = {
  id: string;
  result: number;
  number: number;
  condition: Condition;
  isSuccess: boolean;
  timestamp: number;
};