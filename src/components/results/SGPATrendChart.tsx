'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts';
import { bestAttempts } from '@/lib/gpa';
import { calcGPA } from '@/lib/gpa';
import type { ConsolidatedResult } from '@/types/results';

export default function SGPATrendChart({ results }: { results: ConsolidatedResult }) {
  const data = results.results.map(sem => ({
    semester: sem.semester,
    sgpa: parseFloat(calcGPA(bestAttempts(sem.exams)).toFixed(2)),
  }));
  if (data.length < 2) return null;
  const avg = data.reduce((s, d) => s + d.sgpa, 0) / data.length;

  return (
    <div className="print:hidden bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
      <h2 className="font-semibold text-gray-900 dark:text-white text-sm mb-0.5">SGPA Trend</h2>
      <p className="text-xs text-gray-400 mb-4">Semester-wise SGPA across your academic journey.</p>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data} margin={{ top: 4, right: 12, left: -20, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="semester" tick={{ fontSize: 11 }} />
          <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
          <Tooltip
            formatter={(v: number) => [v.toFixed(2), 'SGPA']}
            contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
          />
          <ReferenceLine y={avg} stroke="#f59e0b" strokeDasharray="4 2" label={{ value: `Avg ${avg.toFixed(2)}`, position: 'insideTopRight', fontSize: 10, fill: '#f59e0b' }} />
          <Line type="monotone" dataKey="sgpa" stroke="#1C61E7" strokeWidth={2.5} dot={{ r: 4, fill: '#1C61E7', strokeWidth: 0 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
