import React from 'react';
import Icon from '../Icon.jsx';
import {groupLabel, liveLabel} from '../../match.js';

// match: utakmica u tijeku ili zadnja završena (ili null); liveCount: broj utakmica u tijeku.
export default function ScheduleHero({match, event, liveCount, onShowMatch}) {
  return <section className="rr-hero" aria-labelledby="rr-title">
    <svg className="rr-rings" width="760" height="620" viewBox="0 0 760 620" fill="none" aria-hidden="true">{[0,1,2,3,4].map(i=><ellipse key={i} cx="380" cy="310" rx={379.5-i*55} ry={309.5-i*55} stroke="#385347"/>)}</svg>
    <div className="rr-hero-copy">{liveCount>0&&<span className="rr-live"><i/>{liveLabel(liveCount)}</span>}<h1 id="rr-title">Svaka utakmica, <em>svaki rezultat.</em></h1><p>Prati raspored, rezultate i tablice svih događaja. Rezultat se pojavi čim ga sudac unese.</p><button className="button rr-lime" onClick={()=>document.getElementById('rr-standings').scrollIntoView({behavior:'smooth',block:'center'})}>Pogledaj tablice <Icon name="arrow" size={16}/></button></div>
    {match&&<aside className="rr-latest" aria-label={match.status==='in_progress'?'Utakmica u tijeku':'Zadnji rezultat'}><small>{match.status==='in_progress'?'Utakmica u tijeku':'Zadnji rezultat'}</small><div className="rr-latest-score"><strong>{match.home_team}</strong><b>{match.home_score} : {match.away_score}</b><strong>{match.away_team}</strong></div><p>{event.title} · {groupLabel(match.group)}</p><button className="button primary" onClick={onShowMatch}>Pogledaj utakmicu</button></aside>}
  </section>;
}
