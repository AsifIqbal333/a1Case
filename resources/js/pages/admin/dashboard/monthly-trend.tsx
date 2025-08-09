import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ChartData } from '@/types/database';
import { CartesianGrid, Line, LineChart, XAxis } from 'recharts';

const chartConfig = {
    value: {
        label: 'Orders',
        color: 'var(--chart-6)',
    },
} satisfies ChartConfig;

export function MonthlyTrend({ chartData }: { chartData: ChartData[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Monthly Trend</CardTitle>
                <CardDescription>Orders by last 12 months</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="max-h-60 w-full">
                    <LineChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="key" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Line dataKey="value" type="linear" stroke="var(--color-value)" strokeWidth={2} dot={false} />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
