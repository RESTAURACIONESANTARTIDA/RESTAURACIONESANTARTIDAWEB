/* Contacto único del sitio: editá SOLO estas dos líneas si cambia el número */
const ANT={wa:"54934345191192",txt:"34345191192",
msg:{restauracion:"Hola, Restauraciones Antártida. Quisiera consultar por la restauración de un mueble u objeto antiguo.",audio:"Hola, quisiera consultar por la reparación o restauración de un equipo de audio.",proyecto:"Hola, quisiera desarrollar un proyecto personalizado con Restauraciones Antártida.",merch:"Hola, quisiera consultar por una remera personalizada.",vinilos:"Hola, quisiera consultar por un disco de vinilo.",general:"Hola, Restauraciones Antártida. Les escribo desde la web."}};
const wl=t=>"https://wa.me/"+ANT.wa+"?text="+encodeURIComponent(t);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wl(ANT.msg[a.dataset.wa]||ANT.msg.general);a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-tel]").forEach(e=>e.textContent=ANT.txt);
const fl=document.createElement("a");fl.className="wa";fl.textContent="WhatsApp";fl.href=wl(ANT.msg.general+" ("+location.pathname+")");fl.target="_blank";fl.rel="noopener";document.body.appendChild(fl);
/* galerías */
fetch("/data/galerias.json").then(r=>r.json()).then(g=>document.querySelectorAll("[data-gal]").forEach(b=>{const L=g[b.dataset.gal]||[];if(L.length)b.innerHTML='<div class="gal">'+L.slice(0,4).map(i=>`<img src="${esc(i.src)}" alt="${esc(i.alt||"Trabajo de Restauraciones Antártida")}" loading="lazy">`).join("")+"</div>"})).catch(()=>{});
/* catálogos: vinilos y remeras */
const cat=document.querySelector("[data-cat]");
if(cat){const K=cat.dataset.cat,lim=+cat.dataset.limit||999;let L=[];
const card=i=>{const t=K=="vinilos"?[i.artista,i.album]:[i.nombre,""],n=t[0]+(t[1]?" – "+t[1]:""),meta=K=="vinilos"?[i.genero,i.anio,i.estado&&("Disco: "+i.estado),i.estado_tapa&&("Tapa: "+i.estado_tapa)]:[i.talles&&("Talles: "+i.talles),i.colores&&("Colores: "+i.colores)],msg=(K=="vinilos"?"Hola, quisiera consultar por este vinilo: ":"Hola, quisiera consultar por esta remera: ")+n;
return`<article class="it">${i.imagen?`<img src="${esc(i.imagen)}" alt="${esc(n)}" loading="lazy">`:""}<div><b>${esc(n)}</b><small>${esc(meta.filter(Boolean).join(" · "))}</small><small>${esc(i.descripcion||"")}</small><b>${esc(i.precio||"Consultar precio")}</b><small>${esc(i.disponibilidad||"Consultar disponibilidad")}</small><a class="btn" target="_blank" rel="noopener" href="${wl(msg)}">${K=="vinilos"?"Consultar por este vinilo":"Consultar esta remera"}</a></div></article>`};
const draw=()=>{const q=(document.getElementById("q")?.value||"").toLowerCase(),e=document.getElementById("fe")?.value||"",d=document.getElementById("fd")?.value||"";
const r=L.filter(i=>(!q||JSON.stringify(i).toLowerCase().includes(q))&&(!e||i.estado==e)&&(!d||(i.disponibilidad||"Consultar disponibilidad")==d)).slice(0,lim);
cat.innerHTML=r.length?r.map(card).join(""):`<p class="empty">${L.length?"No hay resultados con esos filtros.":"El catálogo se está cargando. Mientras tanto, consultanos por WhatsApp."} <a data-wa="${K=="vinilos"?"vinilos":"merch"}" href="#">Consultar por WhatsApp</a></p>`;
cat.querySelectorAll("[data-wa]").forEach(a=>{a.href=wl(ANT.msg[a.dataset.wa]);a.target="_blank"})};
fetch("/data/"+(K=="vinilos"?"vinilos":"remeras")+".json").then(r=>r.json()).then(j=>{L=j.items||[];draw()}).catch(draw);
document.querySelectorAll(".flt input,.flt select").forEach(e=>e.oninput=draw)}
