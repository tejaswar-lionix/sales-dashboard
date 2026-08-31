export interface FunnelStage { stage: string; amount: number; probability: number; }

export function weightedForecast(stages: FunnelStage[]) {
  return stages.reduce((sum, s) => sum + s.amount * s.probability, 0);
}

export function funnelConversion(stages: FunnelStage[]) {
  return stages.map((s,i) => ({
    ...s,
    conversion: i===0?1: stages[i].amount / stages[0].amount
  }));
}
