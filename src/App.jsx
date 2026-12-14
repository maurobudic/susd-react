import React, {useMemo,useState} from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import EventCard, {Capacity, RegistrationButton} from './components/EventCard.jsx';
import Modal from './components/Modal.jsx';
import Icon from './components/Icon.jsx';
import {events,sports,formatDate} from './events.js';

// Samo frontend demo: nema stvarne autentikacije ni servera.
const normalize = text => text.toLocaleLowerCase('hr').normalize('NFD').replace(/\p{Diacritic}/gu,'');
function readJoins(){try {const saved=JSON.parse(localStorage.getItem('susd-demo-joins')||'[]');return Array.isArray(saved)?events.filter(e=>e.registered<e.capacity&&saved.includes(e.id)).map(e=>e.id):[];} catch{return [];}}
export default function App(){
  const [page,setPage]=useState('home');
  const [sport,setSport]=useState('Svi sportovi');
  const [query,setQuery]=useState('');
  const [sort,setSort]=useState('default');
  const [joined,setJoined]=useState(readJoins);
  const [user,setUser]=useState(null);
  const [modal,setModal]=useState(null);
  const [notice,setNotice]=useState('');
  const current=useMemo(()=>events.map(e=>({...e,registered:e.registered+(joined.includes(e.id)?1:0)})),[joined]);
  const visible=useMemo(()=>{
    const list=current.filter(e=>page==='mine'?joined.includes(e.id):(sport==='Svi sportovi'||e.sport===sport)&&normalize(`${e.title} ${e.sport} ${e.location}`).includes(normalize(query.trim())));
    if(page!=='mine') {if(sort==='date')list.sort((a,b)=>a.date.localeCompare(b.date));if(sort==='newest')list.sort((a,b)=>b.date.localeCompare(a.date));if(sort==='capacity')list.sort((a,b)=>(b.capacity-b.registered)-(a.capacity-a.registered));}
    return list;
  },[current,joined,page,sport,query,sort]);
  const selected=modal?.type==='details'?current.find(e=>e.id===modal.id):null;
  function navigate(next){setPage(next);setSport('Svi sportovi');setQuery('');setSort('default');setNotice('');window.scrollTo({top:0,behavior:'smooth'});}
  function saveJoins(next){setJoined(next);try{localStorage.setItem('susd-demo-joins',JSON.stringify(next));}catch{/* demo ostaje aktivan u memoriji */}}
  function join(id){const e=current.find(e=>e.id===id);if(!e||joined.includes(id)||e.registered>=e.capacity)return;saveJoins([...joined,id]);setModal(null);setNotice(`Uspješno si se prijavio/la na: ${e.title}.`);}
  function cancel(id){setModal(null);saveJoins(joined.filter(x=>x!==id));setNotice('Prijava je otkazana.');}
  function authSubmit(e){e.preventDefault();const form=new FormData(e.currentTarget);setUser({name:form.get('name')||String(form.get('email')).split('@')[0]});setModal(null);setNotice('Demonstracijska prijava je uspješna. Nije korišten backend.');}
  const openDetails=id=>setModal({type:'details',id});
  return <><Header page={page} navigate={navigate} user={user} openAuth={type=>setModal({type})} logout={()=>{setUser(null);setNotice('Odjavljen/a si iz demonstracijskog profila.');}}/>
    <main className="container main">
      {page==='home'&&<Hero featured={current[1]} onExplore={()=>document.getElementById('events').scrollIntoView({behavior:'smooth'})} onDetails={openDetails}/>}
      {notice&&<div className="notice" role="status">{notice}<button className="icon-button" onClick={()=>setNotice('')} aria-label="Zatvori obavijest"><Icon name="close"/></button></div>}
      <section id="events" className={`events-section ${page!=='home'?'standalone':''}`} aria-labelledby="events-title">
        <div className="section-heading"><div><h2 id="events-title">{page==='mine'?'Moje prijave':'Nadolazeći događaji'}</h2><p>{page==='mine'?'Pregledaj i upravljaj svojim prijavama.':'Odaberi sport i pronađi događaj za sebe.'}</p></div>{page!=='mine'&&<label className="search"><Icon name="search" size={20}/><input aria-label="Pretraži događaje" placeholder="Pretraži događaje..." value={query} onChange={e=>setQuery(e.target.value)}/></label>}</div>
        {page!=='mine'&&<div className="filter-row"><div className="filters" aria-label="Filtriranje po sportu">{sports.map(s=><button key={s} className={`filter ${sport===s?'selected':''}`} aria-pressed={sport===s} onClick={()=>setSport(s)}>{s}</button>)}</div><select className="sort" aria-label="Sortiranje događaja" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Preporučeni događaji</option><option value="date">Najbliži datum</option><option value="newest">Najkasniji datum</option><option value="capacity">Slobodna mjesta</option></select></div>}
        <div className="event-grid">{visible.map(event=><EventCard key={event.id} event={event} joined={joined.includes(event.id)} onJoin={join} onDetails={openDetails} onCancel={cancel}/>)}</div>
        {visible.length===0&&<div className="empty"><h3>{page==='mine'?'Još nemaš prijava.':'Nema rezultata.'}</h3><p>{page==='mine'?'Pronađi sportski događaj i prijavi se.':'Pokušaj promijeniti filter ili upisati drugi pojam.'}</p><button className="button primary" onClick={()=>navigate('events')}>Prikaži sve događaje</button></div>}
      </section>
    </main>
    <footer className="container footer"><span>SUSD • Sustav za upravljanje sportskim događajima</span><button className="text-button" onClick={()=>setModal({type:'help'})}>Kontakt / Pomoć</button></footer>
    {selected&&<Modal title={selected.title} onClose={()=>setModal(null)}><div className="modal-art"><img src={`${import.meta.env.BASE_URL}art/${selected.art}.svg`} alt=""/></div><p>{selected.description}</p><div className="event-meta"><Icon name="calendar"/>{formatDate(selected.date)}</div><div className="event-meta"><Icon name="pin"/>{selected.location}</div><Capacity event={selected}/><RegistrationButton event={selected} joined={joined.includes(selected.id)} onJoin={join} onCancel={cancel}/></Modal>}
    {(modal?.type==='login'||modal?.type==='register')&&<Modal title={modal.type==='login'?'Prijava':'Registracija'} onClose={()=>setModal(null)}><p className="demo-note">Ovo je demonstracija sučelja. Unesi izmišljene podatke; lozinka se ne sprema niti šalje.</p><form className="auth-form" onSubmit={authSubmit}>{modal.type==='register'&&<label>Ime i prezime<input name="name" required placeholder="Ivan Horvat"/></label>}<label>E-mail<input type="email" name="email" required placeholder="ime@example.com"/></label><label>Lozinka<input type="password" name="password" minLength={6} required placeholder="Najmanje 6 znakova"/></label><button className="button primary wide" type="submit">{modal.type==='login'?'Prijavi se (demo)':'Registriraj se (demo)'}</button></form><button className="text-button details wide" onClick={()=>setModal({type:modal.type==='login'?'register':'login'})}>{modal.type==='login'?'Nemaš račun? Registriraj se':'Već imaš račun? Prijavi se'}</button></Modal>}
    {modal?.type==='help'&&<Modal title="Kontakt / Pomoć" onClose={()=>setModal(null)}><p>Odaberi događaj, provjeri slobodna mjesta i klikni Prijavi se. U odjeljku Moje prijave možeš pregledati ili otkazati svoje prijave.</p><p className="demo-note">Ovo je prototip; kontakt organizatora bit će dodan nakon povezivanja s backendom.</p></Modal>}
  </>;
}
