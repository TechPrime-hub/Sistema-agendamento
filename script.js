const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const money = v => Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const dateBR = d => new Date(d+'T12:00:00').toLocaleDateString('pt-BR');
const todayISO = '2026-12-05';

let clients = [
 {id:1,name:'Mariana Oliveira',phone:'(34) 99912-3456',birth:'1995-04-12',last:'2026-12-03',count:12},
 {id:2,name:'Camila Santos',phone:'(34) 99876-1234',birth:'1998-08-21',last:'2026-12-04',count:8},
 {id:3,name:'Beatriz Almeida',phone:'(34) 99123-4567',birth:'1992-02-15',last:'2026-11-28',count:16},
 {id:4,name:'Juliana Costa',phone:'(34) 99222-1111',birth:'1999-10-09',last:'2026-12-01',count:5},
 {id:5,name:'Larissa Ferreira',phone:'(34) 99333-2222',birth:'1994-06-17',last:'2026-11-25',count:21},
 {id:6,name:'Isabela Martins',phone:'(34) 99444-3333',birth:'2000-01-30',last:'2026-12-02',count:9}
];
let services = [
 {name:'Manutenção',price:75,duration:'1h30',icon:'💅',description:'Cuidado e renovação para manter suas unhas sempre lindas.'},
 {name:'Aplicação',price:120,duration:'2h30',icon:'🌷',description:'Alongamento e aplicação para um visual especial.'},
 {name:'Manicure normal',price:35,duration:'50 min',icon:'🎀',description:'O cuidado clássico que deixa as mãos impecáveis.'}
];
let appointments = [
 {id:1,client:1,service:'Manutenção',date:'2026-12-05',time:'09:00',value:75,status:'Concluído'},
 {id:2,client:2,service:'Aplicação',date:'2026-12-05',time:'10:30',value:120,status:'Agendado'},
 {id:3,client:3,service:'Manicure normal',date:'2026-12-05',time:'13:00',value:35,status:'Agendado'},
 {id:4,client:4,service:'Manutenção',date:'2026-12-05',time:'14:30',value:75,status:'Concluído'},
 {id:5,client:5,service:'Aplicação',date:'2026-12-06',time:'09:00',value:120,status:'Agendado'},
 {id:6,client:6,service:'Manicure normal',date:'2026-12-06',time:'11:00',value:35,status:'Agendado'},
 {id:7,client:1,service:'Manutenção',date:'2026-12-08',time:'15:00',value:75,status:'Agendado'},
 {id:8,client:2,service:'Manicure normal',date:'2026-12-09',time:'10:00',value:35,status:'Cancelado'},
 {id:9,client:3,service:'Aplicação',date:'2026-12-10',time:'14:00',value:120,status:'Agendado'},
 {id:10,client:4,service:'Manutenção',date:'2026-11-20',time:'09:30',value:75,status:'Concluído'},
 {id:11,client:5,service:'Manutenção',date:'2026-11-22',time:'11:00',value:75,status:'Concluído'},
 {id:12,client:6,service:'Aplicação',date:'2026-11-25',time:'13:00',value:120,status:'Concluído'},
 {id:13,client:1,service:'Manicure normal',date:'2026-11-26',time:'15:00',value:35,status:'Concluído'},
 {id:14,client:2,service:'Manutenção',date:'2026-11-28',time:'09:00',value:75,status:'Concluído'},
 {id:15,client:3,service:'Manutenção',date:'2026-11-29',time:'10:00',value:75,status:'Concluído'},
 {id:16,client:4,service:'Aplicação',date:'2026-11-30',time:'14:00',value:120,status:'Concluído'}
];
let calendarDate = new Date(2026,11,1);
let reportRows = [...appointments];

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800)}
function clientById(id){return clients.find(c=>c.id===Number(id))||{name:'Cliente',phone:''}}
function statusClass(s){return s==='Concluído'?'done':s==='Cancelado'?'canceled':'booked'}
function showPage(name){$$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===name));$('#pageCrumb').textContent=({dashboard:'Visão geral',agenda:'Agenda',clientes:'Clientes',servicos:'Serviços',relatorios:'Relatórios',whatsapp:'WhatsApp'})[name];$('#sidebar').classList.remove('open');if(name==='agenda')renderCalendar();if(name==='relatorios')renderReport();if(name==='whatsapp')renderRecipients()}
$$('.nav-link').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.goto)));
$('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$$('[data-open-modal]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.openModal)));
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('.modal-backdrop').classList.remove('show')));
$$('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('show')}));
function openModal(id){$('#'+id).classList.add('show');if(id==='appointmentModal')fillAppointmentClients()}
function fillAppointmentClients(){$('#appointmentClient').innerHTML=clients.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}
function renderDashboard(){
 const todays=appointments.filter(a=>a.date===todayISO);$('#statToday').textContent=String(todays.length+4).padStart(2,'0');$('#statClients').textContent=124+Math.max(0,clients.length-6);$('#statUpcoming').textContent=appointments.filter(a=>a.date>=todayISO&&a.status==='Agendado').length+8;
 $('#todayList').innerHTML=todays.slice(0,4).map(a=>`<div class="schedule-item"><div class="schedule-time">${a.time}</div><div class="schedule-person"><div class="person-dot">${clientById(a.client).name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div><b>${clientById(a.client).name}</b><small>${a.service}</small></div></div><span class="badge ${statusClass(a.status)}">${a.status}</span></div>`).join('');
 const counts=services.map(s=>({name:s.name,count:appointments.filter(a=>a.service===s.name).length}));const max=Math.max(...counts.map(x=>x.count),1);
 $('#serviceChart').innerHTML=counts.map(x=>`<div><div class="bar-label"><span>${x.name}</span><b>${x.count} atend.</b></div><div class="bar-track"><span style="width:${Math.max(12,x.count/max*100)}%"></span></div></div>`).join('');
}
function renderClients(){
 const q=($('#clientSearch')?.value||'').toLowerCase();const list=clients.filter(c=>(c.name+' '+c.phone).toLowerCase().includes(q));
 $('#clientsTable').innerHTML=list.map(c=>`<tr><td><div class="table-client"><div class="person-dot">${c.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div><b>${c.name}</b><small>Cliente desde ${c.birth?new Date(c.birth+'T12:00:00').getFullYear():'—'}</small></div></div></td><td>${c.phone}</td><td>${c.last?dateBR(c.last):'—'}</td><td>${c.count} atendimentos</td><td><button class="action-btn" data-client="${c.id}" title="Ver histórico">♡</button></td></tr>`).join('')||'<tr><td colspan="5">Nenhuma cliente encontrada.</td></tr>';
 $('#clientCount').textContent=`${list.length} cliente(s)`;
 $$('[data-edit-client]').forEach(b=>b.addEventListener('click',()=>editClient(Number(b.dataset.editClient))));
}
$('#clientSearch').addEventListener('input',renderClients);
function renderServices(){$('#serviceCards').innerHTML=services.map((s,i)=>`<article class="service-card"><button class="action-btn" data-service="${i}" title="Editar valor">✎</button><div class="service-illustration">${s.icon||'✧'}</div><h2>${s.name}</h2><p>${s.description||'Um cuidado especial para suas clientes.'}</p><strong class="service-price">${money(s.price)}</strong><span class="service-duration">· ${s.duration||'A combinar'}</span></article>`).join('');$$('[data-service]').forEach(b=>b.addEventListener('click',()=>{const s=services[Number(b.dataset.service)];const p=prompt('Novo valor para '+s.name,s.price);if(p!==null&&!isNaN(Number(p))){s.price=Number(p);renderServices();toast('Valor atualizado na demonstração!')}}))}
function renderCalendar(){
 const y=calendarDate.getFullYear(),m=calendarDate.getMonth();
 const title=calendarDate.toLocaleDateString('pt-BR',{month:'long',year:'numeric'}).replace(/^./,x=>x.toUpperCase());
 if($('#calendarTitle')) $('#calendarTitle').textContent=title;
 const first=new Date(y,m,1),start=first.getDay(),days=new Date(y,m+1,0).getDate(),prevDays=new Date(y,m,0).getDate();
 let html=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d=>`<div class="calendar-weekday">${d}</div>`).join('');
 for(let i=0;i<42;i++){
   let dateObj,muted=false;
   if(i<start){dateObj=new Date(y,m-1,prevDays-start+i+1);muted=true}
   else if(i>=start+days){dateObj=new Date(y,m+1,i-start-days+1);muted=true}
   else dateObj=new Date(y,m,i-start+1);
   const day=dateObj.getDate(),iso=`${dateObj.getFullYear()}-${String(dateObj.getMonth()+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
   const events=appointments.filter(a=>a.date===iso),today=iso===todayISO;
   html+=`<div class="calendar-day ${muted?'muted-day':''} ${today?'today':''}"><span class="day-number">${day}</span>${events.slice(0,2).map(a=>`<span class="calendar-event ${statusClass(a.status)}" title="${clientById(a.client).name}">${a.time} ${clientById(a.client).name.split(' ')[0]}</span>`).join('')}${events.length>2?`<small>+${events.length-2} mais</small>`:''}</div>`;
 }
 if($('#calendarGrid')) $('#calendarGrid').innerHTML=html;
 if($('#homeCalendarGrid')) $('#homeCalendarGrid').innerHTML=html;
}
$('#prevMonth').addEventListener('click',()=>{calendarDate.setMonth(calendarDate.getMonth()-1);renderCalendar()});$('#nextMonth').addEventListener('click',()=>{calendarDate.setMonth(calendarDate.getMonth()+1);renderCalendar()});$('#todayMonth').addEventListener('click',()=>{calendarDate=new Date(2026,11,1);renderCalendar()});
$('#homePrevMonth').addEventListener('click',()=>{calendarDate.setMonth(calendarDate.getMonth()-1);renderCalendar()});$('#homeNextMonth').addEventListener('click',()=>{calendarDate.setMonth(calendarDate.getMonth()+1);renderCalendar()});$('#homeTodayMonth').addEventListener('click',()=>{calendarDate=new Date(2026,11,1);renderCalendar()});
$('#calendarView').addEventListener('change',e=>{if(e.target.value==='list'){const grid=$('#calendarGrid');grid.innerHTML=appointments.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(a=>`<div class="calendar-day"><b>${dateBR(a.date)} · ${a.time}</b><p>${clientById(a.client).name}</p><span class="badge ${statusClass(a.status)}">${a.service} — ${a.status}</span></div>`).join('')}else renderCalendar()});
function renderReport(){
 const start=$('#filterStart').value,end=$('#filterEnd').value,cid=$('#filterClient').value,service=$('#filterService').value;
 reportRows=appointments.filter(a=>(!start||a.date>=start)&&(!end||a.date<=end)&&(!cid||a.client===Number(cid))&&(!service||a.service===service));
 const completed=reportRows.filter(a=>a.status==='Concluído'),revenue=completed.reduce((n,a)=>n+Number(a.value),0),people=new Set(completed.map(a=>a.client));
 $('#reportTotal').textContent=reportRows.length;$('#reportRevenue').textContent=money(revenue);$('#reportPeople').textContent=people.size;
 $('#reportTable').innerHTML=reportRows.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(a=>`<tr><td>${dateBR(a.date)}</td><td>${clientById(a.client).name}</td><td>${a.service}</td><td><span class="badge ${statusClass(a.status)}">${a.status}</span></td><td>${money(a.value)}</td></tr>`).join('')||'<tr><td colspan="5">Nenhum atendimento encontrado com esses filtros.</td></tr>';
}
$('#applyFilters').addEventListener('click',renderReport);$('#clearFilters').addEventListener('click',()=>{$('#filterStart').value='';$('#filterEnd').value='';$('#filterClient').value='';$('#filterService').value='';renderReport()});
$('#filterClient').innerHTML='<option value="">Todas as clientes</option>'+clients.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
$('#exportCsv').addEventListener('click',()=>{const rows=[['Data','Cliente','Atendimento','Status','Valor'],...reportRows.map(a=>[dateBR(a.date),clientById(a.client).name,a.service,a.status,a.value])];const csv='\uFEFF'+rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(';')).join('\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='relatorio-nails-apresentacao.csv';a.click();URL.revokeObjectURL(a.href);toast('Relatório CSV gerado!')});
$('#printReport').addEventListener('click',()=>{showPage('relatorios');window.print()});
function renderRecipients(){
 $('#recipientList').innerHTML=appointments.filter(a=>a.date>=todayISO&&a.status==='Agendado').map(a=>`<label class="recipient-item"><input type="checkbox" class="recipient-check" value="${a.id}" checked> ${clientById(a.client).name} · ${dateBR(a.date)} às ${a.time}</label>`).join('');
 $('#selectAll').checked=true;updatePreview();
}
$('#selectAll').addEventListener('change',e=>$$('.recipient-check').forEach(c=>c.checked=e.target.checked));
function selectedAppointments(){return $$('.recipient-check:checked').map(c=>appointments.find(a=>a.id===Number(c.value))).filter(Boolean)}
function updatePreview(){const a=selectedAppointments()[0]||appointments.find(x=>x.status==='Agendado')||appointments[0];if(!a)return;$('#messagePreview').textContent=$('#messageTemplate').value.replaceAll('{cliente}',clientById(a.client).name.split(' ')[0]).replaceAll('{data}',dateBR(a.date)).replaceAll('{hora}',a.time).replaceAll('{servico}',a.service)}
$('#messageTemplate').addEventListener('input',updatePreview);$('#recipientList').addEventListener('change',updatePreview);
$('#sendMessages').addEventListener('click',()=>{const list=selectedAppointments();if(!list.length){toast('Selecione pelo menos um horário.');return}const box=$('#sendHistory');box.innerHTML=`<span style="color:#65a584;font-weight:700">✓ ${list.length} lembrete(s) simulados com sucesso.</span><br><small>${new Date().toLocaleString('pt-BR')}</small>`;toast(`${list.length} envio(s) demonstrativo(s) concluído(s)!`)});
$('#appointmentForm').addEventListener('submit',e=>{e.preventDefault();const a={id:Date.now(),client:Number($('#appointmentClient').value),service:$('#appointmentService').value,date:$('#appointmentDate').value,time:$('#appointmentTime').value,value:Number($('#appointmentValue').value),status:'Agendado'};appointments.push(a);$('#appointmentModal').classList.remove('show');e.target.reset();renderAll();toast('Agendamento adicionado à demonstração!')});
let editingClientId=null;
function editClient(id){const c=clients.find(item=>item.id===id);if(!c)return;editingClientId=id;$('#clientModalEyebrow').textContent='ATUALIZAR CADASTRO';$('#clientModalTitle').textContent='Editar cliente';$('#clientSubmitButton').textContent='Salvar alterações';$('#newClientName').value=c.name;$('#newClientPhone').value=c.phone;$('#newClientBirth').value=c.birth||'';openModal('clientModal')}
function resetClientModal(){editingClientId=null;$('#clientModalEyebrow').textContent='NOVO CADASTRO';$('#clientModalTitle').textContent='Cadastrar cliente';$('#clientSubmitButton').textContent='Cadastrar cliente';$('#clientForm').reset()}
$('#clientForm').addEventListener('submit',e=>{e.preventDefault();if(editingClientId!==null){const c=clients.find(item=>item.id===editingClientId);c.name=$('#newClientName').value.trim();c.phone=$('#newClientPhone').value.trim();c.birth=$('#newClientBirth').value;toast('Cadastro da cliente atualizado!')}else{const c={id:Date.now(),name:$('#newClientName').value.trim(),phone:$('#newClientPhone').value.trim(),birth:$('#newClientBirth').value,last:'',count:0};clients.push(c);toast('Cliente cadastrada com sucesso!')}$('#clientModal').classList.remove('show');resetClientModal();$('#filterClient').innerHTML='<option value="">Todas as clientes</option>'+clients.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');renderAll()});
$('#clientModal').addEventListener('click',e=>{if(e.target.id==='clientModal')resetClientModal()});
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>{if(b.closest('#clientModal'))resetClientModal()}));
$('#serviceForm').addEventListener('submit',e=>{e.preventDefault();services.push({name:$('#newServiceName').value,price:Number($('#newServicePrice').value),duration:$('#newServiceDuration').value,icon:'✨',description:'Novo serviço cadastrado na demonstração.'});$('#serviceModal').classList.remove('show');e.target.reset();renderServices();$('#appointmentService').insertAdjacentHTML('beforeend',`<option>${services[services.length-1].name}</option>`);$('#filterService').insertAdjacentHTML('beforeend',`<option>${services[services.length-1].name}</option>`);toast('Serviço adicionado!')});
function renderAll(){renderDashboard();renderClients();renderServices();renderCalendar();renderReport();fillAppointmentClients()}
function init(){renderAll();renderRecipients();$('#appointmentDate').value=todayISO;$('#filterStart').value='2026-11-01';$('#filterEnd').value='2026-12-31'}
init();