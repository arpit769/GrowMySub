"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle, X } from "lucide-react";
import { application, community } from "@/lib/application";
import { DISCORD, findPlan, moderationUsd, plans, weeklyPrice, type PlanId } from "@/lib/plans";
import type { Mode } from "@/lib/mode";

const OpenApplication = createContext<(plan?: PlanId) => void>(() => {});
export const RememberPlan = createContext<(plan: PlanId) => void>(() => {});

export function Apply({ label, plan, className = "btn primary", diagonal }: {
  label: string; plan?: PlanId; className?: string; diagonal?: boolean;
}) {
  const open = useContext(OpenApplication);
  return <button className={className} onClick={() => open(plan)}>
    {label}{diagonal ? <ArrowUpRight size={18}/> : <ArrowRight size={20}/>}
  </button>
}

export function ApplicationProvider({ children, mode }: {children: ReactNode; mode: Mode}) {
  const [active, setActive] = useState<PlanId | "" | null>(null);
  const selection = useRef<PlanId | "">("");
  return <OpenApplication.Provider value={(plan) => setActive(plan ?? selection.current)}>
    <RememberPlan.Provider value={plan => { selection.current = plan; }}>
      {children}
    </RememberPlan.Provider>
    {active !== null && <ApplicationDialog mode={mode} initial={active} close={() => setActive(null)}/>}
  </OpenApplication.Provider>
}

function ApplicationDialog({ initial, mode, close }: {initial: PlanId | ""; mode: Mode; close: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const request = useRef("");
  const pending = useRef(false);
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState(initial);
  const [extraModeration, setExtraModeration] = useState(false);
  const price = plan && weeklyPrice(plan, extraModeration);
  const [channel, setChannel] = useState("Discord");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const local = mode === "local";

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    dialog.current?.scrollTo(0, 0);
    dialog.current?.querySelector<HTMLElement>("h2")?.focus({preventScroll: true});
  }, [step]);

  useEffect(() => {
    if (error) dialog.current?.querySelector('[role="alert"]')?.scrollIntoView({ block: "nearest" });
  }, [error]);

  function move(to: number) {
    setError("");
    setStep(to);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const fields = new FormData(form.current!);
    const sub = community.safeParse(fields.get("subreddit"));
    if (!sub.success) return setError("Enter a subreddit like r/gardening or its full Reddit URL.");
    if (!plan) return setError("Choose a plan to continue.");
    if (step === 1) return move(2);
    request.current ||= crypto.randomUUID();
    const data = application.safeParse({
      ...Object.fromEntries(fields),
      requestId: request.current,
      members: Number(fields.get("members")),
      visitors: Number(fields.get("visitors")),
      moderation: plan === "moderation" || fields.has("moderation"),
      modConfirmed: fields.has("modConfirmed")
    });
    if (!data.success) {
      setError(data.error.issues[0].message);
      return;
    }
    setError("");
    pending.current = true;
    setBusy(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST", headers: { "Content-Type": "application/json", "X-Application-Mode": mode },
        body: JSON.stringify(data.data), signal: AbortSignal.timeout(18000)
      });
      const result = await res.json();
      if (!res.ok || typeof result?.reference !== "string" || !result.reference) {
        setError(typeof result?.error === "string" && result.error
          ? result.error : "We couldn’t confirm your application. Please try again.");
        return;
      }
      setReference(result.reference);
      move(3);
    } catch {
      setError("We couldn’t confirm your application. Check your connection and retry.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return <dialog ref={dialog} aria-labelledby="apply-title" onCancel={e => {
    e.preventDefault();
    if (!busy) close();
  }} onClick={e => { if (e.target === e.currentTarget && !busy) close(); }}>
    <div className="dialog-inner">
      <button className="icon-btn close" aria-label="Close application" disabled={busy} onClick={close}><X size={20}/></button>
      {step === 3 ? <div className="success" role="status">
        <CheckCircle size={46}/>
        <h2 tabIndex={-1} id="apply-title">{local ? "Saved locally" : "Application received"}</h2>
        <p>{local ? "This preview saved the application on this computer only. Nothing was sent to the GrowMySub team." :
          "We’ll review your subreddit and contact you on " + channel + " to confirm the details."}</p>
        <p className="ref">Reference {reference}</p>
        <button className="btn ink" onClick={close}>Done</button>
      </div> : <>
        <div className="form-status">Application · Step {step} of 2</div>
        <div aria-hidden="true" className="step-track" data-step={step}/>
        <h2 tabIndex={-1} id="apply-title">{step === 1 ? "About your subreddit" : "How can we reach you?"}</h2>
        {local && <div className="notice">Local preview · Your details stay on this device.</div>}
        <form ref={form} onSubmit={submit} aria-busy={busy}>
          <div hidden={step !== 1}>
            <label>Subreddit<input name="subreddit" maxLength={160} autoComplete="off" required placeholder="r/YourCommunity"/></label>
            <label>Preferred plan<select required name="plan" value={plan} onChange={e => {
              setPlan(e.target.value as PlanId | "");
              if (e.target.value === "moderation") setExtraModeration(false);
            }}>
              <option value="">Choose a plan</option>
              {plans.map(p => <option value={p.id} key={p.id}>{p.name} · {weeklyPrice(p.id)}</option>)}
            </select></label>
            <div className="pair">
              <label>Current members<input name="members" type="number" inputMode="numeric" min="0" max="2147483647" placeholder="e.g. 1250" required/></label>
              <label>Weekly visitors<input name="visitors" type="number" inputMode="numeric" min="0" max="2147483647" placeholder="Estimate" required/></label>
            </div>
            <label><span>Campaign goals <span className="optional">(optional)</span></span>
              <textarea name="goals" maxLength={1000} placeholder="What would you like to change?" rows={2}/>
            </label>
            {plan === "moderation" ? <p className="hint">Moderator support is included in this request.</p> :
              <label className="check"><input name="moderation" type="checkbox" checked={extraModeration} onChange={e => setExtraModeration(e.target.checked)}/>Add managed moderation (+${moderationUsd}/week)</label>}
            {price && <div className="summary" aria-live="polite">Weekly cost <strong>{price}</strong></div>}
          </div>
          <fieldset hidden={step !== 2} disabled={step !== 2 || busy}>
            <div className="summary"><span>{findPlan(plan)?.name}{extraModeration && " + moderation"}</span><strong>{price}</strong></div>
            <label>Full name<input name="name" autoComplete="name" maxLength={100} pattern=".*\S.*" required={step === 2}/></label>
            <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required={step === 2}/></label>
            <div className="pair contact">
              <label>Contact via<select name="channel" value={channel} onChange={e => setChannel(e.target.value)}>
                <option>Discord</option><option>Telegram</option><option>WhatsApp</option>
              </select></label>
              <label>{channel === "WhatsApp" ? "Phone number" : "Username"}
                <input name="contact" key={channel} minLength={2} maxLength={100} placeholder={channel === "WhatsApp" ? "+1 555 010 2000" : "@username"} required={step === 2}/>
              </label>
            </div>
            <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
            <label className="check"><input type="checkbox" name="modConfirmed" required={step === 2}/>I’m an active moderator and can stay in touch during the campaign.</label>
            <p className="hint">{local ? "Use sample details for testing." : <>
              {mode === "formspree" && "This sends your application to GrowMySub via Formspree. "}
              We’ll use your details to review your application and follow up. No payment is taken.
            </>}</p>
          </fieldset>
          {error && <p className="error" role="alert">{error} {step === 2 && !local && <a href={DISCORD} rel="noopener noreferrer" target="_blank">Contact us on Discord</a>}</p>}
          <div className="form-actions">
            {step === 2 && <button type="button" className="back" disabled={busy} onClick={() => move(1)}><ArrowLeft size={17}/> Back</button>}
            <button className="btn ink" disabled={busy} type="submit">
              {step === 1 ? "Continue" : busy ? (local ? "Saving…" : "Submitting…") : local ? "Save locally" : "Submit application"}
              <ArrowRight size={18}/>
            </button>
          </div>
        </form>
      </>}
    </div>
  </dialog>
}
