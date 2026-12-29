"use client";

import { useState } from "react";

const tasks = [
  "Describe who the community is for",
  "Write a welcome post with one question",
  "Share a problem you’ve solved",
  "Follow up on the first replies"
];

export function Checklist() {
  const [done, setDone] = useState<string[]>([]);
  return <section className="launch-checklist" aria-labelledby="week-heading">
    <div>
      <h2 id="week-heading">Your first week</h2>
      <span aria-live="polite">{done.length} of {tasks.length} done</span>
    </div>
    <progress aria-label="First week tasks completed" value={done.length} max={tasks.length}/>
    {tasks.map(task => <label key={task}>
      <input type="checkbox" checked={done.includes(task)} onChange={e => {
        setDone(e.target.checked ? [...done, task] : done.filter(t => t !== task));
      }}/>
      <span>{task}</span>
    </label>)}
  </section>;
}
