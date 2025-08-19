
import React from 'react'

export default function MonthPicker({ year, monthIndex, onChange }) {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const years = []
  const currentYear = new Date().getFullYear()
  for (let y = currentYear - 5; y <= currentYear + 5; y++) years.push(y)

  return (
    <div className="flex items-center gap-2">
      <select
        className="px-2 py-1 rounded-md border border-gray-300 dark:border-white/20 bg-white dark:bg-transparent"
        value={monthIndex}
        onChange={e => onChange({ year, monthIndex: parseInt(e.target.value, 10) })}
      >
        {months.map((m, i) => <option key={i} value={i}>{m}</option>)}
      </select>
      <select
        className="px-2 py-1 rounded-md border border-gray-300 dark:border-white/20 bg-white dark:bg-transparent"
        value={year}
        onChange={e => onChange({ year: parseInt(e.target.value, 10), monthIndex })}
      >
        {years.map(y => <option key={y} value={y}>{y}</option>)}
      </select>
    </div>
  )
}
