"use client";

import { useState } from "react";
import { ChartColumn, ChartSpline, ChevronLeft, ChevronRight } from "lucide-react";
import { RedditIcon } from "./Brand";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// Illustrative daily visits are scaled from relative bar heights and rounded to hundreds.
// Compute totals from the points so the chart always matches the weekly figure.
const reports = [
  { name: "Productivity", members: "41,592", contributions: "22,600", goal: 83,
    daily: [44600, 56800, 48700, 73100, 64900, 89300, 109600], ceiling: 120000 },
  { name: "Smart shopping", members: "27,820", contributions: "1,200", goal: 85,
    daily: [7100, 8500, 11500, 10800, 13700, 13000, 17400], ceiling: 20000 }
];

function VisitsChart({ daily, ceiling }: { daily: number[], ceiling: number }) {
  const [bars, setBars] = useState(false);
  const [day, setDay] = useState(3);
  const total = daily.reduce((sum, value) => sum + value, 0);
  const height = (value: number) => value / ceiling * 100;
  const pos = (i: number) => (i + 0.5) / days.length * 100;
  const label = days[day] + " · " + daily[day].toLocaleString("en-US");
  const points = daily.map(value => 100 - height(value));
  // Horizontal tangents keep the curve inside each pair of measured heights.
  const curve = points.map((y, i) => i === 0 ? "M 50 " + y :
    `C ${i * 100 - 8} ${points[i-1]}, ${i * 100 + 8} ${y}, ${i * 100 + 50} ${y}`).join(" ");

  return <>
    <div className="chart-intro">
      <div>
        <span>Weekly visits</span>
        <strong aria-live="polite">{total.toLocaleString("en-US")}</strong>
      </div>
      <div className="chart-controls" role="group" aria-label="Chart type">
        <button className="icon-btn" aria-label="Line chart" title="Line chart" aria-pressed={!bars} onClick={() => setBars(false)}><ChartSpline/></button>
        <button className="icon-btn" aria-label="Bar chart" title="Bar chart" aria-pressed={bars} onClick={() => setBars(true)}><ChartColumn/></button>
      </div>
    </div>
    <div className="chart" onPointerMove={event => {
      if (event.pointerType !== "mouse") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      setDay(Math.max(0, Math.min(6, Math.floor((event.clientX - bounds.left) * 7 / bounds.width))));
    }}>
      <div className="plot" aria-hidden="true">
        {[4,3,2,1,0].map(tick => <div className="gridline" key={tick} style={{top: (4 - tick) * 25 + "%"}}>
          <span>{tick ? ceiling / 4000 * tick + "k" : "0"}</span>
        </div>)}
        <svg viewBox="0 0 700 100" preserveAspectRatio="none">
          {bars ? daily.map((value, i) => (
            <rect key={i} x={i * 100 + 22} y={100 - height(value)} width="56" height={height(value)}
              rx="5" ry="3" fill="currentColor" fillOpacity={i === day ? 1 : .54}
              stroke="var(--accent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
          )) : <>
            <defs>
              <linearGradient id="visitFill" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".24"/>
                <stop offset="1" stopColor="currentColor" stopOpacity=".015"/>
              </linearGradient>
            </defs>
            <path d={curve + " V100 H50 Z"} fill="url(#visitFill)"/>
            <path d={curve} stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
          </>}
        </svg>
        {!bars && <span className="guide" style={{left: pos(day) + "%", height: height(daily[day]) + "%"}}/>}
        <span className="readout" style={{left: `clamp(48px, ${pos(day)}%, 100% - 48px)`, bottom: `min(${height(daily[day])}%, 100% - 20px)`}}>{label}</span>
        <div className="day-labels">{days.map((d,i) => <span key={d} data-active={day === i}>{d}</span>)}</div>
      </div>
      <input type="range" min="0" max="6" step="1" value={day}
        aria-label="Illustrative daily visits" aria-valuetext={label + " visits"}
        onChange={e => setDay(e.currentTarget.valueAsNumber)}/>
    </div>
  </>;
}

export function Results() {
  const [index, setIndex] = useState(0);
  const report = reports[index];

  return <section className="report" id="report" aria-label="Interactive example report">
    <div className="report-top">
      <RedditIcon/>
      <div className="report-name" aria-live="polite">
        <h2>{report.name}</h2>
        <span>Example report · Illustrative daily split</span>
      </div>
      <div className="report-buttons">
        <button className="icon-btn" aria-label="Previous report" title="Previous report" onClick={() => setIndex((index+reports.length-1)%reports.length)}><ChevronLeft/></button>
        <button className="icon-btn" aria-label="Next report" title="Next report" onClick={() => setIndex((index+1)%reports.length)}><ChevronRight/></button>
      </div>
    </div>
    <VisitsChart daily={report.daily} ceiling={report.ceiling}/>
    <dl>
      <div><dt>Members</dt><dd>{report.members}</dd></div>
      <div><dt>Contributions</dt><dd>{report.contributions}</dd></div>
      <div><dt>Member goal</dt><dd>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="var(--line)"/>
          <circle cx="12" cy="12" r="10" stroke="var(--orange)" pathLength="100" strokeDasharray={report.goal + " 100"} transform="rotate(-90 12 12)"/>
        </svg>{report.goal}%
      </dd></div>
    </dl>
  </section>
}
