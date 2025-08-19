import React from "react";
import SleepGraph from "./components/SleepGraph.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import useTheme from "./hooks/useTheme.js";
import MonthPicker from "./components/MonthPicker.jsx";
import EditModal from "./components/EditModal.jsx";
import { Link } from "react-router-dom";

function defaultMonthYear() {
  const now = new Date();
  return { year: now.getFullYear(), monthIndex: now.getMonth() };
}

function emptyEntry() {
  return { id: crypto.randomUUID(), start: "", end: "" };
}

export default function App() {
  const [entries, setEntries] = useLocalStorage("sleep.entries", []);
  const [form, setForm] = React.useState({ start: "", end: "" });
  const [editing, setEditing] = React.useState(null);
  const [month, setMonth] = useLocalStorage("sleep.month", defaultMonthYear());

  const { theme, setTheme } = useTheme();

  const add = () => {
    if (!form.start || !form.end) return;
    const e = { id: crypto.randomUUID(), start: form.start, end: form.end };
    setEntries([e, ...entries]);
    setForm({ start: "", end: "" });
  };

  const del = (id) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const openEdit = (e) => setEditing(e);
  const closeEdit = () => setEditing(null);
  const saveEdit = (e) => {
    setEntries(
      entries.map((x) =>
        x.id === e.id ? { ...x, start: e.start, end: e.end } : x
      )
    );
    setEditing(null);
  };

  const filtered = entries.filter((e) => {
    // show entries that overlap the month view at all
    const start = new Date(e.start);
    const end = new Date(e.end);
    const startWindow = new Date(month.year, month.monthIndex, 0, 12); // prev last 12:00
    const endWindow = new Date(month.year, month.monthIndex + 1, 1, 12); // next month's first 12:00
    return end > startWindow && start < endWindow;
  });

  return (
    <div className="min-h-screen w-full flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-white/10">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Sleep Tracker</h1>
          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">
            React • Tailwind • Plotly
          </span>
        </div>
        <div className="flex items-center gap-3">
          <MonthPicker
            year={month.year}
            monthIndex={month.monthIndex}
            onChange={setMonth}
          />
          <a
            className="text-sm underline opacity-80 hover:opacity-100"
            href="/graph"
            title="Graph-only view"
          >
            Graph-only
          </a>
          <button
            className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-white/20"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[380px,1fr] gap-4 p-4 h-[calc(100vh-64px)]">
        {/* Left side: Inputs and entries */}
        <section className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-gray-200 dark:border-white/10 p-4 flex flex-col">
          <h2 className="font-semibold mb-3">Add Sleep</h2>
          <div className="space-y-3">
            <label className="block">
              <div className="text-sm mb-1">Fell asleep</div>
              <input
                type="datetime-local"
                placeholder="select date and time"
                className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-transparent px-3 py-2"
                value={form.start}
                onChange={(e) =>
                  setForm((f) => ({ ...f, start: e.target.value }))
                }
              />
            </label>
            <label className="block">
              <div className="text-sm mb-1">Woke up</div>
              <input
                type="datetime-local"
                placeholder="select date and time"
                className="w-full rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-transparent px-3 py-2"
                value={form.end}
                onChange={(e) =>
                  setForm((f) => ({ ...f, end: e.target.value }))
                }
              />
            </label>
            <button
              onClick={add}
              className="w-full mt-2 rounded-xl bg-black text-white py-2 dark:bg-white dark:text-black"
            >
              Add
            </button>
          </div>

          <div className="mt-6 ">
            <h3 className="font-semibold mb-2">Entries</h3>
            <div className="space-y-2 overflow-auto">
              {entries.length === 0 && (
                <div className="text-sm text-gray-500">No entries yet.</div>
              )}
              {entries.map((e) => (
                <div
                  key={e.id}
                  className="rounded-xl border border-gray-200 dark:border-white/10 p-3 flex justify-between items-start"
                >
                  <div className="text-sm">
                    <div className="font-normal mb-1">
                      {new Date(e.start).toLocaleString("en-GB", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}{" "}
                      –{" "}
                      {new Date(e.end).toLocaleString("en-GB", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(e)}
                      className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-white/10"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => del(e.id)}
                      className="text-xs px-2 py-1 rounded bg-red-100 text-red-600 dark:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right side: Graph */}
        <section className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-gray-200 dark:border-white/10 p-4 overflow-hidden">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Timeline runs from 12:00 PM → 11:59 AM next day. Rows are date
            ranges (e.g., 15–16). Multiple naps per day are supported.
          </div>
          <div className="h-full">
            <SleepGraph
              entries={filtered}
              year={month.year}
              monthIndex={month.monthIndex}
              theme={theme}
              height={"100%"}
              showToolbar={true}
            />
          </div>
        </section>
      </main>

      <EditModal
        open={!!editing}
        entry={editing}
        onClose={closeEdit}
        onSave={saveEdit}
      />
    </div>
  );
}
