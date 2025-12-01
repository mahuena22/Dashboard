import { Card, CardContent } from "@/components/ui/card";

interface ProcessOptimizationProps {
  percent: number;
}

export function ProcessOptimization({ percent }: ProcessOptimizationProps) {
  return (
    <Card className="bg-primary text-primary-foreground border-none shadow-md rounded-3xl overflow-hidden">
      <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col">
          <h3 className="text-lg font-medium leading-none mb-1">Optimisation</h3>
          <h3 className="text-lg font-medium leading-none">des Processus</h3>
        </div>
        
        <div className="flex-1 w-full flex items-center gap-4">
            <div className="relative h-6 flex-1 bg-blue-400/30 rounded-full overflow-hidden backdrop-blur-sm">
                <div 
                    className="absolute top-0 left-0 h-full bg-secondary rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${percent}%` }}
                />
            </div>
            <span className="text-lg font-bold">{percent}%</span>
        </div>
      </CardContent>
    </Card>
  );
}
