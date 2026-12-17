import { useState } from "react";

const paths = [
  ["M3 4h18v16H3z M3 9h18 M9 9v11", "M9 4H4v5 M15 4h5v5 M4 15v5h5 M20 15v5h-5 M8 12h8", "M6 4l13 9-6 1-3 6z M16 16l4 4"],
  ["M3 4v16h18 M7 14l4-4 4 2 5-6", "M4 5h16v15H4z M4 10h16 M4 15h16 M10 5v15", "M5 19V9 M12 19V4 M19 19v-6"],
  ["M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4", "M9 4H4v16h5 M15 4h5v16h-5 M7 12l3 3 6-7", "M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18 M8 16h2 M14 16h2"],
];

function SymbolIcon({path}) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>;
}

function Branches({merge = false}) {
  const curves = [
    "M300 0 V9 Q300 32 277 32 H123 Q100 32 100 55 V64",
    "M300 0 V64",
    "M300 0 V9 Q300 32 323 32 H477 Q500 32 500 55 V64"
  ];
  return <svg className={merge ? "ax-flow-lines ax-merge" : "ax-flow-lines"} viewBox="0 0 600 64"
      preserveAspectRatio="none" fill="none" aria-hidden="true">
    {curves.map(d=><g key={d}>
      <path d={d} vectorEffect="non-scaling-stroke" />
      <path d={d} pathLength="1" className="ax-pulse" />
    </g>)}
  </svg>;
}

export default function Collaboration({t}) {
  const [selected, select] = useState(0);
  const scenario = t.examples[selected];
  return <section className="axi-shell ax-collab" id="team" aria-labelledby="team-title">
    <div className="ax-collab-stage">
      <div className="ax-collab-intro">
        <p className="axi-kicker">{t.teamKicker}</p>
        <h2 id="team-title">{t.teamTitle}<br/><span>{t.teamAccent}</span></h2>
        <p className="axi-lead">{t.teamLead}</p>
        <div className="ax-cases" role="group" aria-label={t.exampleLabel}>
          {t.examples.map(({label},i)=><button type="button" key={i} onClick={()=>select(i)}
              aria-pressed={selected===i} aria-controls="team-diagram">{label}</button>)}
        </div>
      </div>
      <div id="team-diagram" aria-live="polite" aria-atomic="true">
        <div className="ax-flow" key={selected}>
          <div className="ax-request">
            <img src={import.meta.env.BASE_URL+"aporiax-icon.png"} alt="AporiaX" width="30" height="30"/>
            <span><small>{t.example}</small>{scenario.request}</span>
          </div>
          <Branches/>
          <ol className="ax-lanes">
            {scenario.tasks.map((task,i)=><li key={i}>
              <SymbolIcon path={paths[selected][i]}/>
              <span>{i===0 ? t.leadAgent : "Subagent 0"+i}</span>
              <strong>{task}</strong>
            </li>)}
          </ol>
          <Branches merge/>
          <div className="ax-result">
            <SymbolIcon path="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M8 12l3 3 5-6"/>
            <span>{scenario.result}</span>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
