import { useState } from "react";
import { roster } from "./product.json";

const asset = name => import.meta.env.BASE_URL + "product/" + name + ".png";
const colors = ["#20adeb","#1672e6","#70334f","#e8c523","#ed655d","#167980"];

function Screen({item, t, caption, dark}) {
  const src = asset(item.image);
  return <figure className={"axi-screen" + (dark ? " axi-screen--night" : "")}>
    <div className="axi-screen-viewport"><img src={src} width="1600" height="1000" alt={item.alt} loading="lazy" decoding="async" /></div>
    <figcaption><span>{caption || t.showcaseNote}</span><a href={src} target="_blank" rel="noreferrer">{t.enlarge} ↗</a></figcaption>
  </figure>;
}

function Heading({t, name}) {
  return <header className="axi-section-head"><div><p className="axi-kicker">{t[name+"Kicker"]}</p>
    <h2>{t[name+"Title"]}</h2></div><p className="axi-lead">{t[name+"Lead"]}</p></header>;
}

function Tabs({t, workflow = false}) {
  const [index, select] = useState(0);
  const items = workflow ? t.steps : t.capabilities;
  const item = items[index];
  const id = workflow ? "workflow" : "capabilities";
  function move(e) {
    const n = items.length;
    const next = { ArrowRight:index+1, ArrowDown:index+1, ArrowLeft:index-1, ArrowUp:index-1, Home:0, End:n-1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next+n)%n;
    select(i);
    e.currentTarget.parentElement.children[i].focus();
  }
  return <>
    <div role="tablist" aria-label={t[id+"Label"]} aria-orientation={workflow ? "vertical" : "horizontal"}
      className={workflow ? "axi-steps" : "axi-capability-tabs"}>
      {items.map((entry,i)=><button type="button" role="tab" id={id+entry.id} key={entry.id}
        aria-controls={id+"-panel"} tabIndex={i===index?0:-1} aria-selected={i===index}
        onClick={()=>select(i)} onKeyDown={move}>
        {workflow ? <><span className="axi-step-number">{entry.number}</span><span><strong>{entry.title}</strong>
          <span className="axi-step-body">{entry.body}</span></span></> : entry.title}
      </button>)}
    </div>
    <div role="tabpanel" id={id+"-panel"} aria-labelledby={id+item.id} className={workflow ? "" : "axi-capability-stage"}>
      {!workflow && <div className="axi-capability-copy"><span className="axi-kicker">APORIAX / 0{index+1}</span>
        <h3>{item.title}</h3><p>{item.body}</p><ul>{t.tools.map(tool=><li key={tool}>{tool}</li>)}</ul></div>}
      <Screen item={item} t={t} caption={workflow ? item.title+" / "+t.showcaseNote : null} />
    </div>
  </>;
}

export default function Product({ t, zh }) {
  const [dark,setDark] = useState(false);
  const [role,setRole] = useState(0);
  const i = zh ? 0 : 1;
  const person = roster[role];
  return <div className="axp-product axi-product">
    <section className="axi-showcase axi-shell" id="product">
      <Heading t={t} name="showcase"/>
      <div className="axi-preview-top"><span>AporiaX / Windows x64</span>
        <div className="axi-theme-switch" role="group" aria-label={t.themeLabel}>
          <button aria-pressed={!dark} onClick={()=>setDark(false)}>☼ {t.light}</button>
          <button aria-pressed={dark} onClick={()=>setDark(true)}>☾ {t.dark}</button>
        </div>
      </div>
      <Screen item={{image:dark ? "dialogue-dark" : "dialogue", alt:t.workbenchAlt}} t={t} dark={dark} />
      <dl className="axi-pillars">{t.pillars.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
    </section>
    <section className="axi-team axi-shell" id="team">
      <div className="axi-team-stage">
        <div className="axi-team-intro">
          <p className="axi-kicker">{t.teamKicker}</p><h2>{t.teamTitle}</h2>
          <p className="axi-lead">{t.teamLead}</p><p className="axi-team-note">{t.teamNote}</p>
        </div>
        <figure className="axi-office">
          <div className="axi-office-viewport"><img src={asset("agent-office-dark-112")} alt={t.officeAlt} loading="lazy" width="1600" height="1000"/></div>
          <figcaption>{t.showcaseNote}</figcaption>
        </figure>
        <div className="axi-roster" role="group" aria-label={t.teamSelect}>
          {roster.map((p,j)=><button key={p.id} aria-pressed={role===j} onClick={()=>setRole(j)}>
            <span className="axi-roster-swatch" style={{backgroundColor:colors[j]}}/>
            <strong>{p.name[i]}</strong><span>{p.job[i]}</span>
          </button>)}
        </div>
        <div className="axi-person-detail" aria-live="polite">
          <span className="axi-role-marker">0{role+1} / 06</span>
          <div><h3>{person.name[i]}<span>{person.job[i]}</span></h3><p>{person.detail[i]}</p></div>
        </div>
      </div>
      <div className="axi-team-chat"><span>☵</span><h3>{t.teamChat}</h3><p>{t.teamChatBody}</p>
        <a href={asset("team-messages-112")} aria-label={t.enlarge} target="_blank" rel="noreferrer">↗</a></div>
    </section>
    <section className="axi-workflow axi-shell" id="workflow">
      <Heading t={t} name="workflow"/><div className="axi-workflow-layout"><Tabs workflow t={t}/></div>
    </section>
    <section className="axi-capabilities axi-shell" id="principles">
      <Heading t={t} name="capabilities"/><Tabs t={t}/>
      <aside className="axi-permission"><span className="axi-permission-icon">✓</span>
        <div><h3>{t.permission}</h3><p>{t.permissionBody}</p></div></aside>
    </section>
  </div>;
}
