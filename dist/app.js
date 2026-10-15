"use strict";
(() => {
  const KEY = "nextgen-fitness-v1";
  const catalog = [
    {id:"fuerza-inicial",name:"Fuerza inicial",category:"Fuerza",description:"Conoce los movimientos y el equipamiento en una sesión introductoria.",duration:50,time:"18:00",day:1},
    {id:"cardio-circuito",name:"Cardio en circuito",category:"Cardio",description:"Recorre estaciones y encuentra tu ritmo en una experiencia grupal.",duration:45,time:"19:00",day:1},
    {id:"movilidad",name:"Movilidad consciente",category:"Movilidad",description:"Explora el movimiento con una sesión tranquila y guiada.",duration:40,time:"08:00",day:2},
    {id:"fuerza-control",name:"Fuerza y control",category:"Fuerza",description:"Practica movimientos controlados y familiarízate con el trabajo en sala.",duration:50,time:"18:00",day:2},
    {id:"cardio-ritmo",name:"Muévete al ritmo",category:"Cardio",description:"Una clase de movimiento continuo con música y energía compartida.",duration:45,time:"19:00",day:3},
    {id:"movilidad-activa",name:"Movilidad activa",category:"Movilidad",description:"Reserva un momento de tu semana para explorar movimientos amplios.",duration:40,time:"09:00",day:3}
  ];
  const plans = ["Esencial", "Integral", "Personalizado"];
  const $ = (id) => document.getElementById(id);
  const dateFor = (offset) => new Intl.DateTimeFormat("sv-SE", {timeZone:"America/Lima",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(Date.now() + offset * 86400000));
  const displayDate = (date) => new Intl.DateTimeFormat("es-PE", {weekday:"long",day:"numeric",month:"short",timeZone:"America/Lima"}).format(new Date(`${date}T12:00:00-05:00`));
  const dateLabel = (item) => `${displayDate(item.date)} · ${item.time}`;
  const schedule = catalog.map(item => ({...item, date:dateFor(item.day)}));
  let storageAvailable = true;
  let state = {reservations:[], plan:null};
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if(saved && typeof saved === "object") {
      const seen = new Set();
      state.reservations = Array.isArray(saved.reservations) ? saved.reservations.filter(r => {
        if(!r || !catalog.some(c => c.id === r.id) || typeof r.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(r.date) || typeof r.name !== "string" || !r.name.trim() || r.date < dateFor(0)) return false;
        const key = `${r.id}|${r.date}`;
        if(seen.has(key)) return false;
        seen.add(key);
        return true;
      }).map(r => ({id:r.id,date:r.date,name:r.name.trim().slice(0,60)})) : [];
      state.plan = plans.includes(saved.plan) ? saved.plan : null;
    }
  } catch {storageAvailable = false;}
  let category = "Todas";
  let day = "all";
  let pendingClass = null;
  let pendingPlan = null;
  let toastTimer;
  function save() {try{localStorage.setItem(KEY,JSON.stringify(state));storageAvailable = true;}catch{storageAvailable = false;}}
  function notify(message) {clearTimeout(toastTimer);$("toast").textContent=message;$("toast").hidden=false;toastTimer=setTimeout(() => {$("toast").hidden=true;},4500);}
  function hasReservation(item) {return state.reservations.some(r => r.id===item.id && r.date===item.date);}
  function updateCount() {const n=state.reservations.length;$("agenda-count").textContent=String(n);$("agenda-count").setAttribute("aria-label",`${n} ${n===1?"reserva":"reservas"}`);}
  function setCategory(value) {category=value;document.querySelectorAll("[data-filter]").forEach(b => {const active=b.dataset.filter===value;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});renderClasses();}
  function openBooking(item) {
    if(hasReservation(item)) return;
    pendingClass=item;
    $("booking-title").textContent=item.name;
    $("booking-detail").textContent=`${dateLabel(item)} · ${item.duration} minutos`;
    $("booking-error").textContent="";
    $("booking-form").reset();
    $("booking-dialog").showModal();
  }
  function renderClasses() {
    const visible=schedule.filter(item => (category==="Todas" || item.category===category) && (day==="all" || item.date===day));
    $("class-grid").replaceChildren();
    for(const item of visible) {
      const card=document.createElement("article");
      card.className="class-card";
      card.innerHTML=`<div class="class-top"><span class="class-category">${item.category}</span><span class="class-length">${item.duration} MIN</span></div><h3>${item.name}</h3><p class="class-desc">${item.description}</p><p class="class-date">${displayDate(item.date)}<strong>${item.time} h</strong></p>`;
      const button=document.createElement("button");
      button.className="button button-outline";
      button.disabled=hasReservation(item);
      button.textContent=button.disabled ? "Reservada ✓" : "Reservar clase ↗";
      button.setAttribute("aria-label",button.disabled?`${item.name}, ya reservada`:`Reservar ${item.name}`);
      button.addEventListener("click",() => openBooking(item));
      card.append(button);$("class-grid").append(card);
    }
    $("class-summary").textContent=`${visible.length} ${visible.length===1?"clase disponible":"clases disponibles"}${category==="Todas"?"":` · ${category}`}`;
    $("class-empty").hidden=visible.length>0;
    updateCount();
  }
  function renderAgenda() {
    const plan=$("selected-plan");plan.replaceChildren();
    if(state.plan){plan.append("Tu plan de práctica: ");const strong=document.createElement("strong");strong.textContent=state.plan;plan.append(strong);}
    else plan.textContent="Aún no has elegido un plan de práctica.";
    const list=$("agenda-list");list.replaceChildren();
    if(!state.reservations.length){const empty=document.createElement("p");empty.className="agenda-empty";empty.textContent="Tu agenda está libre. Explora las clases y reserva la que quieras probar.";list.append(empty);return;}
    const sorted=[...state.reservations].sort((a,b)=>`${a.date}${catalog.find(c=>c.id===a.id).time}`.localeCompare(`${b.date}${catalog.find(c=>c.id===b.id).time}`));
    for(const reservation of sorted){
      const item={...catalog.find(c=>c.id===reservation.id),date:reservation.date};
      const row=document.createElement("article");row.className="agenda-item";
      const detail=document.createElement("div");const heading=document.createElement("h3");heading.textContent=item.name;
      const date=document.createElement("p");date.textContent=dateLabel(item);
      const name=document.createElement("p");name.textContent=`A nombre de ${reservation.name}`;
      detail.append(heading,date,name);
      const cancel=document.createElement("button");cancel.className="cancel-button";cancel.textContent="Cancelar";cancel.setAttribute("aria-label",`Cancelar reserva de ${item.name}`);
      cancel.addEventListener("click",()=>{state.reservations=state.reservations.filter(r=>!(r.id===item.id&&r.date===item.date));save();renderClasses();renderAgenda();notify("Reserva de práctica cancelada.");});
      row.append(detail,cancel);list.append(row);
    }
  }
  for(const date of [...new Set(schedule.map(c=>c.date))]){const option=document.createElement("option");option.value=date;option.textContent=displayDate(date);$("day-filter").append(option);}
  document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.filter)));
  document.querySelectorAll("[data-category-link]").forEach(a=>a.addEventListener("click",()=>{day="all";$("day-filter").value="all";setCategory(a.dataset.categoryLink);}));
  $("day-filter").addEventListener("change",e=>{day=e.target.value;renderClasses();});
  $("reset-filters").addEventListener("click",()=>{day="all";$("day-filter").value="all";setCategory("Todas");});
  $("booking-form").addEventListener("submit",e=>{
    e.preventDefault();const name=$("booking-name").value.trim();
    if(!name){$("booking-error").textContent="Escribe tu nombre o un alias para identificar la reserva.";$("booking-name").focus();return;}
    if(!pendingClass || hasReservation(pendingClass)){ $("booking-error").textContent="Esta clase ya está en tu agenda.";return;}
    state.reservations.push({id:pendingClass.id,date:pendingClass.date,name:name.slice(0,60)});save();$("booking-dialog").close();renderClasses();renderAgenda();notify(storageAvailable?"Tu reserva de práctica ya está en Mi agenda.":"Reserva guardada durante esta visita; el navegador no permite conservarla.");
  });
  $("agenda-open").addEventListener("click",()=>{renderAgenda();$("agenda-dialog").showModal();});
  document.querySelectorAll("[data-plan]").forEach(b=>b.addEventListener("click",()=>{pendingPlan=b.dataset.plan;$("plan-title").textContent=`Plan ${pendingPlan}`;$("plan-detail").textContent=`Elegiste explorar el plan ${pendingPlan.toLowerCase()} de NextGen Fitness.`;$("plan-dialog").showModal();}));
  $("plan-confirm").addEventListener("click",()=>{if(!plans.includes(pendingPlan))return;state.plan=pendingPlan;save();$("plan-dialog").close();notify(storageAvailable?"Elección guardada. Puedes verla en Mi agenda.":"Elección guardada durante esta visita.");});
  document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.close).close()));
  renderClasses();
})();
