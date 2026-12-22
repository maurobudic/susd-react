import React, {useEffect, useState} from 'react';
import {getStandings} from '../../api.js';
import {clock, formatGoalDifference, groupLabel} from '../../match.js';

// Tablicu računa backend; frontend samo prikazuje redove onim redom kojim stignu.
export default function Standings({event}) {
  const [state,setState]=useState({status:'loading'});
  const [group,setGroup]=useState(null);
  useEffect(()=>{
    let active=true;
    setState({status:'loading'});
    getStandings(event.id)
      .then(standings=>{if(active){setState({status:'ready',standings,fetchedAt:new Date()});setGroup(Object.keys(standings)[0]??null);}})
      .catch(()=>active&&setState({status:'error'}));
    return ()=>{active=false;};
  },[event.id]);
  const groups=state.status==='ready'?Object.keys(state.standings):[];
  const rows=group?state.standings?.[group]??[]:[];
  return <section id="rr-standings" className="rr-standings" aria-labelledby="rr-standings-title">
    <h3 id="rr-standings-title">Tablica</h3>
    <p>{event.title}{state.status==='ready'&&` · ažurirano u ${clock(state.fetchedAt)}`}</p>
    {state.status==='loading'&&<p className="rr-standings-note">Učitavam tablicu…</p>}
    {state.status==='error'&&<p className="rr-standings-note">Tablica se nije učitala. Osvježi stranicu za novi pokušaj.</p>}
    {state.status==='ready'&&groups.length===0&&<p className="rr-standings-note">Tablica će se pojaviti kad se odigra prva utakmica.</p>}
    {groups.length>0&&<>
      <div className="rr-segments" role="group" aria-label="Odabir skupine">{groups.map(g=><button key={g} className={group===g?'selected':''} aria-pressed={group===g} onClick={()=>setGroup(g)}>{groupLabel(g)}</button>)}</div>
      <table><thead><tr><th scope="col">#</th><th scope="col">Tim</th><th scope="col"><abbr title="Utakmice">U</abbr></th><th scope="col"><abbr title="Gol-razlika">GR</abbr></th><th scope="col"><abbr title="Bodovi">Bod</abbr></th></tr></thead>
        <tbody>{rows.map((row,i)=><tr key={row.team} className={i<2&&row.played>0?'qualifies':''}><td>{i+1}</td><th scope="row"><span>{row.team}</span></th><td>{row.played}</td><td>{formatGoalDifference(row.goal_difference)}</td><td>{row.points}</td></tr>)}</tbody></table>
      <p className="rr-legend">Prva dva tima idu u polufinale. Utakmica u tijeku nije uračunata.</p>
    </>}
  </section>;
}
