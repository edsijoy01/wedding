const C=window.INVITE,$=s=>document.querySelector(s),d=new Date(C.date+"T"+C.time);
document.querySelectorAll("[data-a]").forEach(e=>e.textContent=C.couple.a);
document.querySelectorAll("[data-b]").forEach(e=>e.textContent=C.couple.b);
document.querySelectorAll("[data-date]").forEach(e=>e.textContent=C.dateText);
document.querySelectorAll("[data-photo]").forEach(e=>e.src=C.photo);
document.title=`${C.couple.a} & ${C.couple.b} · Wedding invitation`;
const y=d.getFullYear(),m=d.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
let g=["S","M","T","W","T","F","S"].map(x=>`<i class=h>${x}</i>`).join("")+"<i></i>".repeat(first);
for(let i=1;i<=n;i++)g+=`<i class="${i==d.getDate()?"on":""}">${i}</i>`;
const map=C.venue.mapUrl||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(C.venue.name+" "+C.venue.address);
$("#details").innerHTML=`<section><div class=paper><h2>Dear family and friends,</h2><p>${C.message}</p><p class=sig>${C.couple.a} &amp; ${C.couple.b}</p></div></section>
<section><h2>Save the date</h2><p class=sub>Save this page, and mark your calendar</p><div class=card><b>${d.toLocaleString("en",{month:"long"})} ${y}</b><div class=grid>${g}</div></div><button id=mark>Mark calendar</button></section>
<section class=venue><h2>Venue</h2><p class=vn>${C.venue.name}</p><p>${C.venue.address}</p><p>${C.timeText}</p><a class=btn target=_blank rel=noopener href="${map}">Open map</a></section>`;
$("#mark").onclick=()=>{const f=t=>t.toISOString().replace(/[-:]|\.\d+/g,""),e=new Date(d.getTime()+6*36e5);
const s=`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nUID:${f(d)}@invite\nDTSTAMP:${f(new Date)}\nDTSTART:${f(d)}\nDTEND:${f(e)}\nSUMMARY:Wedding of ${C.couple.a} & ${C.couple.b}\nLOCATION:${C.venue.name}, ${C.venue.address}\nEND:VEVENT\nEND:VCALENDAR`;
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([s],{type:"text/calendar"}));a.download="wedding.ics";a.click();$("#mark").textContent="Added ✓"};
