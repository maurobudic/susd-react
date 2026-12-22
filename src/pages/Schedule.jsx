import React, {useEffect, useMemo, useState} from 'react';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';
import MatchRow from '../components/schedule/MatchRow.jsx';
import RefereeCard from '../components/schedule/RefereeCard.jsx';
import ScheduleFilters from '../components/schedule/ScheduleFilters.jsx';
import ScheduleHero from '../components/schedule/ScheduleHero.jsx';
import Standings from '../components/schedule/Standings.jsx';
import {getSchedule} from '../api.js';
import {dayLabel, groupLabel, hasScore, matchDate, matchTime, statusLabels, todayISO} from '../match.js';
import {periods} from '../schedule.js';
import {normalize} from '../text.js';
import './Schedule.css';

const defaultFilters = {sport:'Svi sportovi', query:'', period:1, eventId:'all'};
const byTime = (a,b)=>a.start_time.localeCompare(b.start_time);

// Utakmice svih događaja složene po danima; događaj bez utakmica dobije prazan dan na svoj datum.
function buildDays(events, schedules) {
  const days=new Map();
  for (const event of events) {
    const matches=schedules[event.id]??[];
    if (!matches.length) days.set(`${event.id}-${event.date}`,{id:`${event.id}-${event.date}`,date:event.date,event,matches:[]});
    for (const match of matches) {
      const date=matchDate(match), id=`${event.id}-${date}`;
      if (!days.has(id)) days.set(id,{id,date,event,matches:[]});
      days.get(id).matches.push({...match,eventId:event.id});
    }
  }
  return [...days.values()].map(day=>({...day,matches:day.matches.sort(byTime)})).sort((a,b)=>a.date.localeCompare(b.date));
}

export default function Schedule({notice, events, onEventDetails}) {
  const [filters,setFilters]=useState(defaultFilters);
  const {sport,query,period,eventId}=filters;
  const [followed,setFollowed]=useState(false);
  const [modal,setModal]=useState(null);
  const [data,setData]=useState({status:'loading'});
  const [attempt,setAttempt]=useState(0);
  const eventIds=events.map(e=>e.id).join(',');
  useEffect(()=>{
    let active=true;
    setData({status:'loading'});
    const ids=eventIds.split(',').map(Number);
    Promise.all(ids.map(id=>getSchedule(id)))
      .then(lists=>active&&setData({status:'ready',schedules:Object.fromEntries(ids.map((id,i)=>[id,lists[i]]))}))
      .catch(()=>active&&setData({status:'error'}));
    return ()=>{active=false;};
  },[eventIds,attempt]);

  const eventOf=id=>events.find(e=>e.id===id);
  const days=useMemo(()=>data.status==='ready'?buildDays(events,data.schedules):[],[data,events]);
  const allMatches=days.flatMap(day=>day.matches);
  const live=allMatches.filter(m=>m.status==='in_progress');
  const latest=live[0]??allMatches.filter(m=>m.status==='finished'&&hasScore(m)).sort(byTime).at(-1)??null;
  const today=todayISO();
  const range=periods[period];
  const q=normalize(query.trim());
  const visible=days.flatMap(day=>{
    const {event}=day;
    if(day.date<range.from||day.date>range.to||(sport!=='Svi sportovi'&&event.sport!==sport)||(eventId!=='all'&&event.id!==Number(eventId)))return [];
    if(normalize(`${event.title} ${event.sport} ${event.location}`).includes(q))return [day];
    const matches=day.matches.filter(m=>normalize(`${m.home_team} ${m.away_team}`).includes(q));
    return matches.length?[{...day,matches}]:[];
  });
  const standingsEvent=eventOf(eventId!=='all'?Number(eventId):latest?.eventId)??events[0];
  const showMatch=match=>setModal({match});
  const reset=()=>setFilters(defaultFilters);
  const selected=modal?.match, selectedEvent=selected&&eventOf(selected.eventId);
  return <>{notice}<div className="rr">
    <ScheduleHero match={latest} event={latest&&eventOf(latest.eventId)} liveCount={live.length} onShowMatch={()=>showMatch(latest)}/>
    <ScheduleFilters filters={filters} events={events} onChange={change=>setFilters({...filters,...change})}/>
    <div className="rr-layout">
      <div className="rr-days">
        {data.status==='loading'&&<div className="empty"><h3>Učitavam raspored…</h3></div>}
        {data.status==='error'&&<div className="empty"><h3>Raspored se nije učitao.</h3><p>Provjeri vezu s poslužiteljem pa pokušaj ponovno.</p><button className="button primary" onClick={()=>setAttempt(attempt+1)}>Pokušaj ponovno</button></div>}
        {visible.map(day=>{
          const free=day.event.capacity-day.event.registered;
          return <section key={day.id} aria-labelledby={`rr-${day.id}`}>
            <div className="rr-day-heading"><h3 id={`rr-${day.id}`}>{dayLabel(day.date)}{day.date===today&&<span className="rr-today">Danas</span>}</h3><div><span className={`rr-sport ${day.event.art}`}>{day.event.sport}</span><span>{day.event.title} · {day.event.location}</span></div></div>
            {day.matches.length>0
              ?<ul className="rr-matches">{day.matches.map(m=><MatchRow key={m.id} match={m} followed={followed} onFollow={()=>setFollowed(!followed)} onDetails={()=>showMatch(m)}/>)}</ul>
              :<div className="rr-pending"><div><h4>Raspored još nije objavljen</h4><p>{free>0?`Još je ${free} slobodnih mjesta, pa tvoj tim stigne u ždrijeb.`:'Sva mjesta su popunjena. Raspored se pojavi čim se objavi.'}</p></div>{free>0&&<button className="button primary" onClick={()=>onEventDetails(day.event.id)}>Prijavi tim</button>}</div>}
          </section>;
        })}
        {data.status==='ready'&&visible.length===0&&<div className="empty"><h3>Nema utakmica.</h3><p>Za odabrane filtre još nema objavljenog rasporeda.</p><button className="button primary" onClick={reset}>Poništi filtre</button></div>}
      </div>
      <aside className="rr-aside"><Standings event={standingsEvent}/><RefereeCard onEnterResult={()=>setModal({referee:true})}/></aside>
    </div>
    {selected&&<Modal title={`${selected.home_team} – ${selected.away_team}`} onClose={()=>setModal(null)}><div className="rr-modal-score">{hasScore(selected)?`${selected.home_score} : ${selected.away_score}`:matchTime(selected)}</div><p>{selectedEvent.title} · {groupLabel(selected.group)} · {statusLabels[selected.status]}</p><div className="event-meta"><Icon name="calendar"/>{dayLabel(matchDate(selected))}, {matchTime(selected)}</div><div className="event-meta"><Icon name="pin"/>{selectedEvent.location}</div></Modal>}
    {modal?.referee&&<Modal title="Unos rezultata" onClose={()=>setModal(null)}><p>Rezultat može unijeti samo sudac dodijeljen utakmici.</p><p className="demo-note">Ovo je prototip; unos rezultata bit će dostupan nakon povezivanja s backendom.</p></Modal>}
  </div></>;
}
