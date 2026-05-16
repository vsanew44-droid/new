'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

// Mock data for the chart
const data = [
  { day: 'الأحد', present: 85, absent: 10, late: 5 },
  { day: 'الإثنين', present: 88, absent: 8, late: 4 },
  { day: 'الثلاثاء', present: 82, absent: 12, late: 6 },
  { day: 'الأربعاء', present: 90, absent: 7, late: 3 },
  { day: 'الخميس', present: 87, absent: 9, late: 4 },
  { day: 'الجمعة', present: 0, absent: 0, late: 0 },
  { day: 'السبت', present: 0, absent: 0, late: 0 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 shadow-lg border border-border/50">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium ltr-nums">{entry.value}%</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function AttendanceChart() {
  // Compute colors in JavaScript for Recharts
  const colors = {
    present: 'oklch(0.65 0.18 155)',
    absent: 'oklch(0.55 0.22 25)',
    late: 'oklch(0.75 0.18 85)',
    grid: 'oklch(0.25 0.03 250)',
    text: 'oklch(0.65 0.02 250)',
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.present} stopOpacity={0.4} />
              <stop offset="95%" stopColor={colors.present} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorAbsent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.absent} stopOpacity={0.4} />
              <stop offset="95%" stopColor={colors.absent} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorLate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colors.late} stopOpacity={0.4} />
              <stop offset="95%" stopColor={colors.late} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
          <XAxis
            dataKey="day"
            tick={{ fill: colors.text, fontSize: 12 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={{ stroke: colors.grid }}
          />
          <YAxis
            tick={{ fill: colors.text, fontSize: 12 }}
            axisLine={{ stroke: colors.grid }}
            tickLine={{ stroke: colors.grid }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => (
              <span style={{ color: colors.text }}>
                {value === 'present' ? 'حاضر' : value === 'absent' ? 'غائب' : 'متأخر'}
              </span>
            )}
          />
          <Area
            type="monotone"
            dataKey="present"
            name="present"
            stroke={colors.present}
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorPresent)"
          />
          <Area
            type="monotone"
            dataKey="absent"
            name="absent"
            stroke={colors.absent}
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorAbsent)"
          />
          <Area
            type="monotone"
            dataKey="late"
            name="late"
            stroke={colors.late}
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorLate)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
