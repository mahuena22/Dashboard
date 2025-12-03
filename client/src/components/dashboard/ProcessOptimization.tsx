import { Card, CardContent } from "@/components/ui/card";

interface ProcessOptimizationProps {
  percent: number;
}

export function ProcessOptimization({ percent }: ProcessOptimizationProps) {
  return (
    <Card className="bg-primary text-primary-foreground border-none shadow-md rounded-[2rem] overflow-hidden">
      <CardContent className="p-6 px-8 flex flex-col md:flex-row items-center justify-between gap-6 h-full">
        <div className="flex flex-col min-w-fit">
          <h3 className="text-lg font-medium leading-tight text-white/90">Process</h3>
          <h3 className="text-lg font-medium leading-tight text-white/90">Optimalization</h3>
        </div>
        
        <div className="flex-1 w-full flex items-center gap-4">
            <div className="relative h-6 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                    className="absolute top-0 left-0 h-full bg-secondary rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${percent}%` }}
                />
            </div>
            <span className="text-lg font-bold text-white">{percent}%</span>
        </div>
      </CardContent>
    </Card>
  );
}
