
import React from 'react'

export default function EditModal({ open, onClose, entry, onSave }) {
  if (!open || !entry) return null

  const [start, setStart] = React.useState(entry.start.slice(0,16))
  const [end, setEnd] = React.useState(entry.end.slice(0,16))
  React.useEffect(()=>{
    setStart(entry.start.slice(0,16))
    setEnd(entry.end.slice(0,16))
  }, [entry])

  const save = () => {
    onSave({ ...entry, start: start, end: end })
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md rounded-2xl p-4 bg-white dark:bg-card-dark shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Edit Sleep Entry</h3>
          <button onClick={onClose} className="text-sm px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-white/10">Close</button>
        </div>
        <div className="space-y-3">
          <label className="block">
            <div className="text-sm mb-1">Fell asleep</div>
            <input
              type="datetime-local"
              placeholder="select date and time"
              className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-transparent px-3 py-2"
              value={start}
              onChange={e=>setStart(e.target.value)}
            />
          </label>
          <label className="block">
            <div className="text-sm mb-1">Woke up</div>
            <input
              type="datetime-local"
              placeholder="select date and time"
              className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-transparent px-3 py-2"
              value={end}
              onChange={e=>setEnd(e.target.value)}
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-white/10">Cancel</button>
            <button onClick={save} className="px-3 py-1.5 rounded-lg bg-black text-white dark:bg-white dark:text-black">Save</button>
          </div>
        </div>
      </div>
    </div>
  )
}
