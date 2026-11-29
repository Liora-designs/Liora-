import { useState } from "react";
import { PageHero } from "../components/Heroes.jsx";
import { PLAN_GROUPS, EST_TYPES, EST_ADDONS } from "../data/pricing.js";
import { inr, withGst, estimate } from "../lib/util.js";
import { useApp } from "../context.jsx";
import { store } from "../hooks.js";

function Estimator() {
  const { openForm } = useApp();
  const [type, setType] = useState("website");
  const [add, setAdd] = useState([]);
  const r = estimate(type, add);
  const toggle = (id) => setAdd(add.includes(id) ? add.filter((x) => x !== id) : [...add, id]);
  return (
    <div className="est">
      <div className="estl">
        <h3>Project estimator</h3>
        <p>Pick what you need and get an instant ballpark in INR.</p>
        <div className="chips">{EST_TYPES.map((t) => (<button key={t.id} className={"chip" + (t.id === type ? " on" : "")} onClick={() => setType(t.id)}>{t.label}</button>))}</div>
        <div>{EST_ADDONS.map((a) => (
          <label className="oc" key={a.id}><input type="checkbox" checked={add.includes(a.id)} onChange={() => toggle(a.id)} /><span>{a.label} (+{inr(a.price)})</span></label>
        ))}</div>
      </div>
      <div className="estr">
        <small>Estimated budget</small>
        <b>{inr(r.low)} - {inr(r.high)}</b>
        <small>Indicative, GST extra. Exact quote after a free consultation.</small>
        <button className="btn" onClick={() => openForm("project", { role: "Estimate: " + r.label + (add.length ? " + " + add.join(", ") : "") + " (" + inr(r.low) + " - " + inr(r.high) + ")" })}>Get an exact quote</button>
      </div>
    </div>
  );
}

export default function Pricing() {
  const { openForm } = useApp();
  const saved = store.get("liora_group");
  const [group, setGroup] = useState(PLAN_GROUPS.some((g) => g.id === saved) ? saved : "web");
  const [gst, setGst] = useState(false);
  const g = PLAN_GROUPS.find((x) => x.id === group);
  const pick = (id) => { setGroup(id); store.set("liora_group", id); };
  return (
    <>
      <PageHero id="pricing" />
      <section className="sec">
        <div className="wrap">
          <div className="pbar">
            <div className="chips">{PLAN_GROUPS.map((x) => (<button key={x.id} className={"chip" + (x.id === group ? " on" : "")} onClick={() => pick(x.id)}>{x.label}</button>))}</div>
            <button className={"sw" + (gst ? " on" : "")} onClick={() => setGst(!gst)}><i></i>Show prices with 18% GST</button>
          </div>
          <div className="plans">
            {g.plans.map((p) => (
              <div key={g.id + p.name} className={"plan rv in" + (p.popular ? " hi" : "")}>
                {p.popular && <span className="pop">MOST POPULAR</span>}
                <h3>{p.name}</h3>
                <div className="pr">{inr(withGst(p.price, gst))}{p.plus ? "+" : ""}<span className="per">{g.unit === "one-time" ? "" : g.unit}</span></div>
                <span className="gn">{gst ? "incl. 18% GST" : "+ 18% GST extra"}{g.unit === "one-time" ? " · one-time" : ""}</span>
                <ul>{p.features.map((f) => (<li key={f}>{f}</li>))}</ul>
                <button className="btn" onClick={() => openForm("project", { role: g.label + " - " + p.name })}>Get {p.name}</button>
              </div>
            ))}
          </div>
          <p className="note">Prices are starting points in INR. Need something different? <button className="chip" style={{ marginLeft: 6 }} onClick={() => openForm("project")}>Request a custom quote</button></p>
          <Estimator />
        </div>
      </section>
    </>
  );
}
