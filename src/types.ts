export type AppStep =
  | 'asking'
  | 'yesCelebration'
  | 'dateSelection'
  | 'activitySelection'
  | 'specialQuestion'
  | 'smileScreen'
  | 'summary'
  | 'confirmed';

export interface DatePlan {
  date: string | null; // Хөтөчид хадгалахад тохиромжтой ISO огноо
  time: string;
  activities: string[];
  special: string;
}

export const INITIAL_PLAN: DatePlan = {
  date: null,
  time: '',
  activities: [],
  special: '',
};
