"use client";
import { Bar, BarChart, ResponsiveContainer } from "recharts";

const chartData = [
  { value: 35 },
  { value: 60 },
  { value: 85 },
  { value: 72 },
  { value: 100 },
  { value: 78 },
  { value: 90 },
];

export default function ActivityChart() {
  return (
    <div className="h-36 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 8, right: 4, bottom: 0, left: 4 }}
          barCategoryGap="25%"
        >
          <Bar
            dataKey="value"
            fill="var(--primary)"
            radius={[5, 5, 0, 0]}
            animationDuration={1000}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
