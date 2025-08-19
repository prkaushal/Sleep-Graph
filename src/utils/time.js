
export const MS = 1000
export const MIN = 60 * MS
export const HOUR = 60 * MIN
export const DAY = 24 * HOUR

export function daysInMonth(year, monthIndex) {
  // monthIndex: 0-11
  return new Date(year, monthIndex + 1, 0).getDate()
}

export function pad(n) {
  return String(n).padStart(2, '0')
}

export function fmtDateTimeLocal(dt) {
  const d = new Date(dt)
  const yyyy = d.getFullYear()
  const mm = pad(d.getMonth() + 1)
  const dd = pad(d.getDate())
  const hh = pad(d.getHours())
  const mi = pad(d.getMinutes())
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`
}

// Return e.g. "15-16"
export function rangeLabel(date) {
  const d1 = date.getDate()
  const temp = new Date(date)
  temp.setDate(temp.getDate() + 1)
  const d2 = temp.getDate()
  return `${d1}-${d2}`
}

// Build row windows from prev month's last day 12:00 -> this month last day 12:00
export function buildRows(year, monthIndex) {
  const prev = new Date(year, monthIndex, 0) // last day of prev month
  const first = new Date(year, monthIndex, 1)
  const last = new Date(year, monthIndex + 1, 0)
  // starting from prev day at 12:00
  const start = new Date(prev.getFullYear(), prev.getMonth(), prev.getDate(), 12, 0, 0, 0)
  const rows = []
  // iterate day by day from prev's date through entire month
  const cursor = new Date(start)
  // total rows: 1 (prev-last) + daysInMonth
  const total = daysInMonth(year, monthIndex) + 1
  for (let i = 0; i < total; i++) {
    const rowStart = new Date(cursor)
    const rowEnd = new Date(cursor.getTime() + 24 * 60 * 60 * 1000)
    rows.push({
      label: rangeLabel(rowStart),
      start: rowStart,
      end: rowEnd
    })
    cursor.setDate(cursor.getDate() + 1)
  }
  return rows
}

// Map a Date to hours since 12:00 local time (range [0,24))
export function xHourSinceNoon(dt) {
  const h = dt.getHours()
  const m = dt.getMinutes()
  const s = dt.getSeconds()
  let hours = (h - 12) + (m / 60) + (s / 3600)
  if (hours < 0) hours += 24
  return hours
}

// Split an entry into segments per row window
export function segmentEntryOverRows(entry, rows) {
  const start = new Date(entry.start)
  const end = new Date(entry.end)
  const segs = []
  for (const row of rows) {
    const maxStart = new Date(Math.max(start.getTime(), row.start.getTime()))
    const minEnd = new Date(Math.min(end.getTime(), row.end.getTime()))
    if (maxStart < minEnd) {
      segs.push({
        y: row.label,
        x0: xHourSinceNoon(maxStart),
        x1: xHourSinceNoon(new Date(minEnd.getTime() - 1)), // nudge inside the window
        start: maxStart,
        end: minEnd
      })
    }
  }
  return segs
}

export function humanTime(dt) {
  const d = new Date(dt)
  let h = d.getHours()
  const m = pad(d.getMinutes())
  const ampm = h >= 12 ? 'PM' : 'AM'
  h = h % 12
  if (h === 0) h = 12
  return `${h}:${m} ${ampm}`
}
