(()=>{
const WA="54934345191192",GA="";/* GA: pegá acá tu ID de Google Analytics 4 (ej: G-XXXXXXXXXX) */
const W=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
if(GA){const s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id="+GA;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA)}
const ev=(n,p)=>{try{window.gtag&&gtag("event",n,p||{})}catch(e){}};
const st=document.createElement("style");st.textContent=".ant-wa{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:40;background:#25D366;color:#fff;font:700 15px system-ui,sans-serif;text-decoration:none;padding:13px 18px;border-radius:99px;box-shadow:0 6px 20px #0006}.ant-wa:hover{filter:brightness(1.08)}";document.head.appendChild(st);
const a=document.createElement("a");a.className="ant-wa";a.href=W("Hola Restauraciones Antártida! Te escribo desde la web ("+location.pathname+"). ");a.target="_blank";a.rel="noopener";a.setAttribute("aria-label","Escribinos por WhatsApp");a.textContent="💬 WhatsApp";document.body.appendChild(a);
document.addEventListener("click",e=>{const l=e.target.closest("a[href*='wa.me']");if(l)ev("whatsapp_click",{page:location.pathname})});
/* antes / después: solo se muestra si existen las dos fotos */
const sec=document.getElementById("ba-sec");
document.querySelectorAll("figure.ba[data-a]").forEach(f=>{const A=new Image,D=new Image;let n=0;const ok=()=>{if(++n<2)return;f.innerHTML='<img alt="Después" src="'+D.src+'"><img class="t" alt="Antes" src="'+A.src+'"><i>Antes</i><i>Después</i><input type="range" min="0" max="100" value="50" aria-label="Comparar antes y después">';f.hidden=false;if(sec)sec.hidden=false;f.querySelector("input").oninput=e=>f.querySelector(".t").style.clipPath="inset(0 "+(100-e.target.value)+"% 0 0)"};A.onload=D.onload=ok;A.src=f.dataset.a;D.src=f.dataset.d});
/* formulario: Netlify Forms + salida por WhatsApp si falla */
document.querySelectorAll("form[data-ant-form]").forEach(f=>f.addEventListener("submit",async e=>{e.preventDefault();const b=f.querySelector("button[type=submit]"),m=f.querySelector(".ant-msg"),fd=new FormData(f),g=k=>fd.get(k)||"";
const wa=W("Hola Restauraciones Antártida! Soy "+g("nombre")+". Consulta: "+g("tipo")+". "+g("mensaje")+(g("telefono")?" Tel: "+g("telefono"):"")+" (desde "+location.pathname+")");b.disabled=true;b.textContent="Enviando…";
try{const r=await fetch("/",{method:"POST",body:fd});if(!r.ok)throw 0;m.innerHTML='✅ ¡Consulta enviada! Te respondemos a la brevedad. Si es urgente, <a target="_blank" rel="noopener" href="'+wa+'">escribinos también por WhatsApp</a>.';f.reset();ev("form_submit",{page:location.pathname})}
catch(x){m.innerHTML='No pudimos enviar el formulario. <a target="_blank" rel="noopener" href="'+wa+'">Mandanos tu consulta por WhatsApp</a>.'}
b.disabled=false;b.textContent="Enviar consulta"}));
})();