(()=>{
 const root=document.getElementById('estado'),text=document.getElementById('mc-status-text'),sub=document.getElementById('mc-status-sub'),dot=document.getElementById('mc-status-dot');if(!root||!text||!sub||!dot)return;
 const en=root.dataset.locale==='en',tz='America/Costa_Rica',days=en?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
 function update(){
  const now=new Date(),dayName=new Intl.DateTimeFormat('en-US',{timeZone:tz,weekday:'short'}).format(now),day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(dayName),clock=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now),[h,m]=clock.split(':').map(Number),mins=h*60+m,within=day>0&&mins>=540&&mins<1080;
  dot.className='status-dot '+(within?'is-open':'is-closed');
  text.textContent=en?(within?'Within Maps-listed hours':'Outside Maps-listed hours'):(within?'Dentro del horario de Maps':'Fuera del horario de Maps');
  sub.textContent=(en?'Costa Rica time: ':'Hora de Costa Rica: ')+days[day]+' '+clock+' · '+(en?'Maps23Oct2026: Mon–Sat09–18, Sunday closed. Sources disagree; confirm with the administration.':'Maps23Oct2026: L–S09–18, domingo cerrado. Las fuentes discrepan; confirme con la administración.');
 }
 update();
})();
