import React from 'react';
import {groupLabel, hasScore, matchTime, statusLabels, teamBadge} from '../../match.js';

function Badge({name}) {
  const {short,color}=teamBadge(name);
  return <span className="rr-badge" style={{background:color}} aria-hidden="true">{short}</span>;
}
export default function MatchRow({match, followed, onFollow, onDetails}) {
  const {home_team:home, away_team:away, home_score:h, away_score:a, status}=match;
  const live=status==='in_progress', finished=status==='finished', scored=hasScore(match);
  return <li className={`rr-match ${live?'highlighted':''}`}>
    <div className="rr-match-info">{status==='scheduled'?<strong>{matchTime(match)}</strong>:<span className="rr-status">{statusLabels[status]}</span>}<small>{groupLabel(match.group)}</small></div>
    <div className={`rr-team home ${finished&&h<a?'lost':''}`}><span>{home}</span><Badge name={home}/></div>
    {scored?<div className="rr-score">{h} : {a}</div>:<div className="rr-score upcoming">{matchTime(match)}</div>}
    <div className={`rr-team ${finished&&a<h?'lost':''}`}><Badge name={away}/><span>{away}</span></div>
    <div className="rr-match-action">{live
      ?<button className="rr-outline" aria-pressed={followed} onClick={onFollow}>{followed?'Pratiš':'Prati'}</button>
      :<button className="rr-outline" aria-label={`Detalji: ${home} – ${away}`} onClick={onDetails}>Detalji</button>}</div>
  </li>;
}
