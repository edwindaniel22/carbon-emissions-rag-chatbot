import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

const data = [
  { month: "Enero", 2023: 40000, 2024: 35000, 2025: 48000 },
  { month: "Febrero", 2023: 35000, 2024: 42000, 2025: 52000 },
  { month: "Marzo", 2023: 38000, 2024: 48000, 2025: 45000 },
  { month: "Abril", 2023: 45000, 2024: 45000, 2025: 38000 },
  { month: "Mayo", 2023: 50000, 2024: 38000, 2025: 35000 },
  { month: "Junio", 2023: 48000, 2024: 35000, 2025: 42000 },
  { month: "Julio", 2023: 42000, 2024: 40000, 2025: 55000 },
  { month: "Agosto", 2023: 38000, 2024: 48000, 2025: 58000 },
  { month: "Septiembre", 2023: 45000, 2024: 52000, 2025: 52000 },
  { month: "Octubre", 2023: 52000, 2024: 48000, 2025: 45000 },
  { month: "Noviembre", 2023: 48000, 2024: 42000, 2025: 62000 },
];

export function EmissionsChart() {
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="0" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            dx={-10}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            wrapperStyle={{ paddingTop: "20px" }}
          />
          <Line
            type="monotone"
            dataKey="2023"
            stroke="hsl(var(--chart-3))"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="2024"
            stroke="hsl(var(--chart-2))"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="2025"
            stroke="hsl(var(--chart-1))"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
