{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,P=window.PG||{};
$('yr').textContent=new Date().getFullYear();
if($('bubs'))$('bubs').innerHTML=Array.from({length:34},(_,i)=>`<circle class="bub" cx="${420+(i*47)%322}" cy="386" r="${3+i%4}" style="animation-delay:-${(i*.37%3.4).toFixed(2)}s;animation-duration:${2.8+i%5*.35}s"/>`).join('');
if($('floc'))$('floc').innerHTML=Array.from({length:30},(_,i)=>`<circle cx="${356+(i*97+i*i*13)%250}" cy="${224+(i*61+i*i*29)%170}" r="${2+i%4}" opacity="${.5+i%4*.12}"/>`).join('');
// front page only: the wastewater and drinking water pictures take turns until somebody picks one
if($('pw')){let side=0,turn;const show2=n=>{side=n;[['sw','pw'],['sd','pd']].forEach(([a,b],i)=>{$(a).setAttribute('aria-hidden',i!=n);$(b).setAttribute('aria-pressed',i==n)})};
['pw','pd'].forEach((b,i)=>$(b).onclick=()=>{clearInterval(turn);show2(i)});if(!calm)turn=setInterval(()=>show2(1-side),12000);}
// 30 day chart
if(P.chart){
const c=P.chart,sv=$('chart'),all=[c.first.concat(c.bad),c.first.concat(c.good)],F=v=>v.toFixed(c.dec);
function draw(){const d=+$('day').value,w=sv.clientWidth,h=sv.clientHeight,n=w<480,L=38,R=n?16:160,T=26,B=32,x=i=>L+(w-L-R)*(i-1)/29,y=v=>T+(h-T-B)*(c.hi-v)/(c.hi-c.lo),ln=(a,f)=>a.slice(f,d).map((v,i)=>(i?'L':'M')+x(i+f+1).toFixed(1)+' '+y(v).toFixed(1)).join(''),up=c.bad_side=='above',yl=y(c.limit);
 let s=`<rect x="${L}" y="${up?T:yl}" width="${w-L-R}" height="${up?yl-T:h-B-yl}" fill="#ff6537" opacity=".16"/><path d="M${L} ${yl}H${w-R}" stroke="#ff6537" stroke-width="3"/><text x="${L+8}" y="${up?T+22:yl+21}" fill="#ffb39b">${c.limlab}</text>`;
 for(const v of c.ticks)s+=`<text x="0" y="${y(v)+5}" fill="#b5d3d7">${v}</text>`;
 for(const v of[1,10,20,30])s+=`<text x="${x(v)}" y="${h-6}" text-anchor="middle" fill="#b5d3d7">${v}</text>`;
 if(d>10)s+=`<path d="${ln(all[0],9)}" fill="none" stroke="#ff8c69" stroke-width="5" stroke-linejoin="round"/><path d="${ln(all[1],9)}" fill="none" stroke="#37c3cf" stroke-width="7" stroke-linejoin="round"/>`;
 s+=`<path d="${ln(c.first,0)}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
 if(d>=10){const a=y(c.first[9]);s+=`<path d="M${x(10)} ${a+14}V${h-B}" stroke="#fff" stroke-dasharray="3 6" stroke-width="2"/><circle cx="${x(10)}" cy="${a}" r="11" fill="#fff"/><circle cx="${x(10)}" cy="${a}" r="5" fill="#ff6537"/><text x="${x(10)+(c.left?-12:up?12:16)}" y="${up?h-B-12:a-16}" text-anchor="${c.left?'end':'start'}" fill="#fff">${c.act}</text>`}
 if(d==30){const e=(v,col,t,hi)=>n?`<text x="${w-R}" y="${y(v)+(hi?-12:c.left?46:28)}" text-anchor="end" fill="${col}">${t} ${F(v)}</text>`:`<text x="${w-R+14}" y="${y(v)}" fill="${col}" style="font:700 34px 'Barlow Condensed',sans-serif">${F(v)}</text><text x="${w-R+14}" y="${y(v)+20}" fill="${col}">${t}</text>`,b=all[0][29],g=all[1][29];s+=e(b,'#ff9c7d',c.badlab,b>g)+e(g,'#7fe6ee',c.goodlab,g>b)}
 sv.innerHTML=s;$('dayOut').textContent='Day '+d}
let tm;const stop=()=>{clearInterval(tm);tm=0;$('play').textContent='Play the month'};
const play=()=>{stop();$('day').value=1;draw();$('play').textContent='Stop';tm=setInterval(()=>{$('day').value=+$('day').value+1;draw();if(+$('day').value>=30)stop()},190)};
$('play').onclick=()=>tm?(stop(),$('day').value=30,draw()):play();$('day').oninput=()=>{stop();draw()};
new ResizeObserver(draw).observe(sv);
if(!calm){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();play()}},{threshold:.6});io.observe(sv)}
}
// pick a line on the left, read the answer on the right
if(P.qa){let tt;const Q=P.qa,ask=(i,type)=>{clearInterval(tt);clearTimeout(tt);const q=Q[i];[...$('qs').children].forEach((b,j)=>b.setAttribute('aria-pressed',j==i));const show=()=>{$('an').textContent=q[1];$('at').textContent=q[2];$('as').textContent=q[3];$('as').hidden=!q[3]};
 if(!type||calm||P.plain){$('aq').textContent=P.plain?'':q[0];$('aq').hidden=!!P.plain;return show()}$('an').textContent=$('at').textContent=$('as').textContent='';let k=0;tt=setInterval(()=>{$('aq').textContent=q[0].slice(0,++k);if(k>=q[0].length){clearInterval(tt);tt=setTimeout(show,300)}},24)};
$('qs').innerHTML=Q.map(q=>`<button aria-pressed="false">${q[0]}</button>`).join('');[...$('qs').children].forEach((b,i)=>b.onclick=()=>ask(i,1));ask(0)}
// topics: the topic pages
if($('tl')){const T=[['operations','Daily operations','Bench sheets, rounds, operator notes and graphs','<path d="M9 3h6v3H9z"/><path d="M7 5H5v16h14V5h-2"/><path d="M8 11h8M8 15h8M8 19h5"/>'],['process-control','Process control','Mass balance, chemicals, reagents and the plant diagram','<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1.4"/>'],['compliance','Compliance and reporting','Permit limits, sampling calendar, eDMR, biosolids and pretreatment','<path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'],['maintenance','Maintenance (CMMS)','Work orders, PMs, equipment and parts','<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>'],['capital','Capital improvement plan (CIP)','What needs replaced, what it costs and which year, with a report for your council or board','<path d="M4 20h16"/><path d="M6 20v-6h3v6M11 20V9h3v11M16 20V5h3v15"/>'],
['plant-knowledge','Plant knowledge','Your best operator\'s know-how, kept at the plant','<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'],['records','Records you can trust','A name on every number and a full audit trail','<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'],['screens','See the screens','Tailwater running a sample plant','<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'],['modules','Modules and setup','Water or wastewater, and we set it up for you','<path d="M12 3l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4"/><path d="M4 17l8 4 8-4"/>'],['about','Who built it','Forty years of running plants','<path d="M4 15h16"/><path d="M6 15a6 6 0 0 1 12 0"/><path d="M12 9V6"/><path d="M8 19h8"/>'],['contact','Contact us','greg@hydrointel.ai','<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>']];
$('tl').innerHTML=T.map(t=>`<a href="${t[0]}.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t[3]}</svg><div><h3>${t[1]}</h3><p>${t[2]}</p></div><b aria-hidden="true">&rarr;</b></a>`).join('');}
// the demo video plays on the page: wide on a computer, upright on a phone held upright
if($('watch'))$('watch').onclick=e=>{if(!window.HTMLDialogElement)return;e.preventDefault();const up=matchMedia('(max-width:700px) and (orientation:portrait)').matches,n=up?'upright':'wide',d=document.createElement('dialog');d.className='film'+(up?' up':'');d.setAttribute('aria-label','Tailwater demo video');
d.innerHTML=`<button type="button">Close video</button><video controls playsinline preload="auto" poster="video/poster-${n}.jpg" src="video/tailwater-demo-${n}.mp4"></video>`;document.body.append(d);const v=d.querySelector('video');d.querySelector('button').onclick=()=>d.close();d.onclick=x=>{if(x.target===d)d.close()};d.onclose=()=>{v.pause();v.removeAttribute('src');v.load();d.remove()};d.showModal();v.play().catch(()=>{})};
}
