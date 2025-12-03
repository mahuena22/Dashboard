import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface SemiCircleGaugeProps {
  percent: number;
  colorClass?: string;
}

const SemiCircleGauge = ({ percent, colorClass = "text-primary" }: SemiCircleGaugeProps) => {
  // SVG calculations
  // Radius = 40
  // Center = 50, 50
  // Circumference = PI * R = 3.14 * 40 = 125.6 (approx)
  const radius = 36;
  const circumference = Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-24 h-14 flex items-end justify-center overflow-hidden">
      <svg className="w-24 h-24 -mb-12 rotate-[180deg]" viewBox="0 0 100 100">
        {/* Background Track */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          className="text-muted/50"
          strokeDasharray={circumference}
          strokeLinecap="round"
        />
        {/* Progress */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          className={cn(colorClass, "transition-all duration-1000 ease-out")}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute bottom-1 text-xs font-bold text-foreground/80">
        {percent}%
      </div>
    </div>
  );
};

interface KpiCardProps {
  title: string;
  value: string;
  percent: number;
  trendLabel?: string;
  trendValue?: string;
}

export function KpiCard({ title, value, percent, trendLabel = "From Last Period", trendValue = "+ 35%" }: KpiCardProps) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow rounded-[2rem] p-1">
      <CardContent className="p-6 flex flex-col h-full justify-between">
        <div className="flex justify-between items-start w-full mb-2">
           <h3 className="text-sm font-medium text-muted-foreground leading-tight max-w-[60%]">{title}</h3>
           <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-bold">{trendValue}</span>
        </div>
        
        <div className="flex items-end justify-between w-full">
          <div className="flex flex-col mb-1">
            <span className="text-3xl font-bold text-secondary font-sans tracking-tight">{value}</span>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">{trendLabel}</span>
          </div>
          
          <div className="-mb-2 -mr-2">
             <SemiCircleGauge percent={percent} colorClass="text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
