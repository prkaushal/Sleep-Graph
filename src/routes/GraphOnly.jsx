
import React from 'react'
import SleepGraph from '../components/SleepGraph.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import useTheme from '../hooks/useTheme.js'
import MonthPicker from '../components/MonthPicker.jsx'

export default function GraphOnly() {
  const [entries] = useLocalStorage('sleep.entries', [])
  const [month, setMonth] = useLocalStorage('sleep.month', (() => {
    const now = new Date(); return { year: now.getFullYear(), monthIndex: now.getMonth() }
  })())
  const { theme, setTheme } = useTheme()

  return (
    <div className="min-h-screen w-full">
      <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
        <MonthPicker year={month.year} monthIndex={month.monthIndex} onChange={setMonth} />
        <button
          className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-black/40 backdrop-blur"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </div>
      <div className="h-screen w-screen px-60 mt-10">
        <SleepGraph
          entries={entries}
          year={month.year}
          monthIndex={month.monthIndex}
          theme={theme}
          showToolbar={true}
        />
      </div>
    </div>
  )
}
