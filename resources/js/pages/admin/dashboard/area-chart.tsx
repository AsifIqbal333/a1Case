'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ChartProps } from '@/types';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

export function RenderAreaChart({ heading, description, label, color = 'var(--chart-6)', chartData }: ChartProps) {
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
                    <AreaChart
                        accessibilityLayer
                        data={chartData}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="key" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Area dataKey="value" type="linear" fill="var(--color-value)" fillOpacity={0.4} stroke="var(--color-value)" />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
