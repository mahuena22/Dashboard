import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CircleGaugeProps {
  percent: number;
  label: string;
}

const CircleGauge = ({ percent, label }: CircleGaugeProps) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background Track */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted"
          />
          {/* Progress */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-primary transition-all duration-1000 ease-out"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-xl font-bold text-foreground">
          {percent}%
        </div>
        {/* Decorative dot at end of progress - simpler to skip for rapid prototype, but adds style */}
      </div>
      <span className="text-xs font-medium text-center text-muted-foreground max-w-[80px] leading-tight">
        {label}
      </span>
    </div>
  );
};

interface IndicatorGaugesProps {
  gpm: number;
  expense: number;
  roi: number;
}

export function IndicatorGauges({ gpm, expense, roi }: IndicatorGaugesProps) {
  return (
    <Card className="border-none shadow-sm rounded-3xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">Indicator</CardTitle>
      </CardHeader>
      <CardContent className="pt-4 pb-8">
        <div className="flex justify-between items-start gap-2">
          <CircleGauge percent={gpm} label="Gross Profit Margin" />
          <CircleGauge percent={expense} label="Expense Ratio" />
          <CircleGauge percent={roi} label="Return on Investment" />
        </div>
      </CardContent>
    </Card>
  );
}
