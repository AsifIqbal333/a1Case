import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ChartData } from '@/types/database';
import { LabelList, Pie, PieChart } from 'recharts';

const COLORS = [
    // 'var(--chart-1)',
    'var(--chart-2)',
    'var(--chart-3)',
    // 'var(--chart-4)',
    'var(--chart-5)',
    'var(--chart-6)',
    // 'var(--chart-7)',
    'var(--chart-8)',
    'var(--chart-9)',
    'var(--chart-10)',
    'var(--chart-1)',
];

export function OrderByStatus({ chartData }: { chartData: ChartData[] }) {
    // Dynamically generate chartConfig based on chartData
    const pieData: {
        status: string;
        orders: number;
        fill: string;
    }[] = [];

    const chartConfig: Record<string, { label: string; color: string }> = {} satisfies ChartConfig;
    let colorIndex = 0;

    chartData.forEach(({ key, value }) => {
        const statusKey = key.toLowerCase();
        let color: string;

        if (statusKey === 'pending') {
            color = 'var(--chart-4)';
        } else if (statusKey === 'cancelled') {
            color = 'var(--chart-1)';
        } else if (statusKey === 'completed') {
            color = 'var(--chart-7)';
        } else {
            color = COLORS[colorIndex % COLORS.length];
            colorIndex++;
        }

        pieData.push({
            status: key,
            orders: value,
            fill: color,
        });

        chartConfig[statusKey] = {
            label: key,
            color,
        };
    });

    return (
        <Card className="flex flex-col">
            <CardHeader className="pb-0">
                <CardTitle>Orders by Status</CardTitle>
                <CardDescription>Distribution of order statuses</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-0">
                <ChartContainer config={chartConfig} className="[&_.recharts-text]:fill-background mx-auto aspect-square max-h-[250px]">
                    <PieChart>
                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    nameKey="status"
                                    // valueKey="orders"
                                    // formatter={(value: number, name: string) => [`${value} orders `, name]}
                                />
                            }
                        />
                        <Pie data={pieData} dataKey="orders" nameKey="status" outerRadius="90%">
                            <LabelList dataKey="status" className="fill-background" fontSize={12} position="inside" />
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
