{const $=i=>document.getElementById(i);
if($('watch'))$('watch').onclick=e=>{if(!window.HTMLDialogElement)return;e.preventDefault();const up=matchMedia('(max-width:700px) and (orientation:portrait)').matches,n=up?'upright':'wide',d=document.createElement('dialog');d.className='film'+(up?' up':'');d.setAttribute('aria-label','Tailwater demo video');
d.innerHTML=`<button type="button">Close video</button><video controls playsinline preload="auto" poster="video/poster-${n}.jpg" src="video/tailwater-demo-${n}.mp4"></video>`;document.body.append(d);const v=d.querySelector('video');d.querySelector('button').onclick=()=>d.close();d.onclick=x=>{if(x.target===d)d.close()};d.onclose=()=>{v.pause();v.removeAttribute('src');v.load();d.remove()};d.showModal();v.play().catch(()=>{})};
}
