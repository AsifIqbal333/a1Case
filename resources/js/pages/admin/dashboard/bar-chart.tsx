import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ChartProps } from '@/types';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

export function RenderBarChart({ heading, description, label, color = 'var(--chart-6)', chartData }: ChartProps) {
    const chartConfig = {
        value: {
            label,
            color,
        },
    } satisfies ChartConfig;

    return (
        <Card>
            <CardHeader>
                <CardTitle>{heading}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="key" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Bar dataKey="value" fill="var(--color-value)" radius={8} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
