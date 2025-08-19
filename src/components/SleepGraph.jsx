import React, { useMemo, useRef } from "react";
import Plot from "react-plotly.js";
import Plotly from "plotly.js-dist-min";
import { buildRows, segmentEntryOverRows } from "../utils/time.js";

const hourTicks = Array.from({ length: 25 }, (_, i) => i); // 0..24
const hourLabels = [...Array(24).keys()].map((i) => {
  const h = (12 + i) % 24; // start at 12:00 then 13..
  const label = h === 0 ? "00" : h < 10 ? `0${h}` : String(h);
  return label;
});

export default function SleepGraph({
  entries,
  year,
  monthIndex,
  theme = "light",
  height = "100%",
  showToolbar = true,
}) {
  const rows = useMemo(() => buildRows(year, monthIndex), [year, monthIndex]);

  const traces = useMemo(() => {
    const all = [];
    for (const e of entries) {
      const segs = segmentEntryOverRows(e, rows);
      for (const s of segs) {
        all.push({
          type: "scatter",
          mode: "lines+markers",
          x: [s.x0, s.x1],
          y: [s.y, s.y],
          line: { width: 3, shape: "linear", color: "black" },
          marker: { size: 8 },
          text: [
            new Date(s.start).toLocaleString("en-GB", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }), // for first dot
            new Date(s.end).toLocaleString("en-GB", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }), // for second dot
          ],
          hovertemplate: `
            <b>%{y}</b><br>
            %{text}
            <extra></extra>
          `,
          showlegend: false,
        });
      }
    }
    return all;
  }, [entries, rows]);

  const layout = useMemo(
    () => ({
      template: theme === "dark" ? "plotly_dark" : "plotly",
      margin: { l: 40, r: 40, t: 60, b: 90 },
      height: typeof height === "number" ? height : undefined,
      title: {
        text: "Sleep Tracker", // Main graph title
        font: { size: 22 },
      },
      xaxis: {
        range: [0, 24],
        tickmode: "array",
        tickvals: hourTicks.slice(0, 24),
        ticktext: hourLabels,
        ticks: "outside",
        zeroline: false,
        showgrid: true,
        dtick: 1,
        title: {
          text: "Hour of Day", // X-axis title
          font: { size: 16 },
        },
      },
      yaxis: {
        type: "category",
        categoryorder: "array",
        categoryarray: rows.map((r) => r.label),
        ticks: "outside",
        automargin: true,
        title: {
          text: "Date", // Y-axis title
          font: { size: 16 },
          standoff: 10,
        },
        showticklabels: true,
        
        tickfont: { size: 12 },
      },
      hovermode: "closest",
    }),
    [theme, rows, height]
  );

  const figRef = useRef(null);

  const handleExport = async () => {
    const gd = figRef.current && figRef.current.el;
    if (!gd) return;
    await Plotly.downloadImage(gd, {
      format: "png",
      width: 1080,
      height: 1080,
      filename: `sleep-graph-${year}-${monthIndex + 1}`,
    });
  };

  return (
    <div className="relative w-full h-full flex flex-col">
      <div className="flex-1 min-h-0">
        <Plot
          ref={figRef}
          data={traces}
          layout={layout}
          config={{ displayModeBar: false, responsive: true }}
          useResizeHandler
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      {showToolbar && (
        <div className="w-full flex justify-center mt-4 mb-5 ">
          <button
            onClick={handleExport}
            className="px-3 py-1.5 rounded-lg bg-black/80 text-white text-sm dark:bg-white/20"
          >
            Export PNG
          </button>
        </div>
      )}
    </div>
  );
}
