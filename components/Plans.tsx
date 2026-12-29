"use client";

import { useContext, useState } from "react";
import {
  CircleHelp, Laugh, GraduationCap, Timer, MapPin, Shirt, Trophy, MessagesSquare,
  Cpu, ShieldCheck, Compass, Check, ChevronDown
} from "lucide-react";
import { plans, findPlan, weeklyPrice, type PlanId } from "@/lib/plans";
import { Apply, RememberPlan } from "./Application";
import { RedditIcon } from "./Brand";

const icons = {
  qa: CircleHelp, meme: Laugh, education: GraduationCap, productivity: Timer,
  local: MapPin, fashion: Shirt, betting: Trophy, social: MessagesSquare, tech: Cpu,
  moderation: ShieldCheck, other: Compass
};

export function Plans() {
  const [id, setId] = useState<PlanId>("qa");
  const remember = useContext(RememberPlan);
  function select(plan: PlanId) {
    setId(plan);
    remember(plan);
  }
  const plan = findPlan(id)!;
  const Icon = icons[id];

  return <section className="block plans" id="pricing" aria-labelledby="plans-title">
    <div className="wrap">
      <div className="plans-heading">
        <h2 id="plans-title">Growth plans</h2>
        <p>Compare weekly prices in USD. Choose a category to see what’s included.</p>
      </div>
      <div className="plan-browser">
        <div className="plan-list" role="group" aria-label="Choose a category">
          {plans.map(item => {
            const Category = icons[item.id];
            return <button key={item.id} aria-pressed={id === item.id} onClick={() => select(item.id)}>
              <Category/><span>{item.label}</span><span>{item.weeklyUsd === null ? "Custom" : "$" + item.weeklyUsd}</span>
            </button>
          })}
        </div>
        <label className="plan-picker">
          <Icon/>
          <select aria-label="Choose a category" value={id} onChange={e => select(e.target.value as PlanId)}>
            {plans.map(p => <option key={p.id} value={p.id}>{p.label} · {weeklyPrice(p.id)}</option>)}
          </select>
          <ChevronDown/>
        </label>
        <article className="plan-detail" aria-live="polite" aria-atomic="true">
          <div className="plan-head">
            <h3>{plan.name}</h3>
            <div className="plan-price">
              {plan.weeklyUsd === null ? "Custom quote" : <>${plan.weeklyUsd}<small> / week</small></>}
            </div>
          </div>
          <p>{plan.description}</p>
          <ul>{plan.features.map(feature => <li key={feature}><Check/>{feature}</li>)}</ul>
          <div className="sample">
            <div><RedditIcon/> Sample post</div>
            <p>{plan.example}</p>
          </div>
          <Apply label="Apply for this plan" plan={id} className="btn ink"/>
        </article>
      </div>
    </div>
  </section>
}
