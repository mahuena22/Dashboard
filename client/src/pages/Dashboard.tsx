import { useKpiData } from '@/hooks/use-kpi-data'
import { KpiCard } from '@/components/dashboard/KpiCard'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { IndicatorGauges } from '@/components/dashboard/IndicatorGauges'
import { ProcessOptimization } from '@/components/dashboard/ProcessOptimization'
import { Loader2 } from 'lucide-react'

export default function Dashboard() {
    const { data, isConnected } = useKpiData()

    if (!data) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background p-4 md:p-8 lg:p-12 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                <header className="mb-8 text-center relative">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                        {' '}
                        Visualiser votre KPI en temps réel
                    </h1>
                    {!isConnected && (
                        <div className="absolute top-0 right-0 text-[10px] bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                            Tableau de bord des KPI
                        </div>
                    )}
                    {isConnected && (
                        <div className="absolute top-0 right-0 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full">
                            Connected to Backend
                        </div>
                    )}
                </header>

                {/* Top Row: KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <KpiCard
                        title="Gross Profit Margin"
                        value={`$${data.gross_profit}M`}
                        percent={data.gpm_percent}
                        trendValue="+ 35%"
                    />
                    <KpiCard
                        title="Expense Ratio"
                        value={`$${data.expense_ratio}M`}
                        percent={data.expense_percent}
                        trendValue="+ 65%"
                    />
                    <KpiCard
                        title="Return on Investment"
                        value={`$${data.roi}M`}
                        percent={data.roi_percent}
                        trendValue="+ 25%"
                    />
                    <KpiCard
                        title="Net Profit Margin"
                        value={`$${data.net_profit}M`}
                        percent={data.net_percent}
                        trendValue="+ 15%"
                    />
                </div>

                {/* Middle Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Chart - Takes up 2 columns */}
                    <div className="lg:col-span-2">
                        <RevenueChart
                            labels={data.revenue_growth.labels}
                            series1={data.revenue_growth.series1}
                            series2={data.revenue_growth.series2}
                        />
                    </div>

                    {/* Right Side Column */}
                    <div className="flex flex-col gap-6">
                        <IndicatorGauges
                            gpm={data.indicator_gpm}
                            expense={data.indicator_expense}
                            roi={data.indicator_roi}
                        />
                        <ProcessOptimization
                            percent={data.process_optimization}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
