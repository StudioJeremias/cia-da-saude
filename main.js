const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5535988697901";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Cia da Saúde e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// bolsa: cada item tocado entra e vai na mensagem
const NOME={garrafa:"a garrafa",toalha:"a toalha",camiseta:"a camiseta",tenis:"o tênis",fone:"o fone",vontade:"a vontade"},tem=["vontade"],moc=$(".moc");
const junta=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l.at(-1);
const mochila=()=>{$$("[data-i]").forEach(b=>b.setAttribute("aria-pressed",tem.includes(b.dataset.i)));$$("[data-k]").forEach(g=>g.classList.toggle("on",tem.includes(g.dataset.k)));const l=junta(tem.map(k=>NOME[k])),so=tem.length==1&&tem[0]=="vontade";
$("[data-sua]").textContent=!tem.length?"Bolsa vazia também serve.":so?"Só a vontade? Já dá para começar.":tem.length==6?"Bolsa pronta. Agora é só marcar.":`Na bolsa: ${l}.`;
liga($("[data-envia]"),tem.length?`Olá! Vi o site da Cia da Saúde e quero começar a treinar. Já separei ${l}. Qual é o melhor horário para eu ir?`:"Olá! Vi o site da Cia da Saúde e quero começar a treinar. O que preciso levar?")};
$$("[data-i]").forEach(b=>b.onclick=()=>{const k=b.dataset.i,i=tem.indexOf(k);i<0?tem.push(k):tem.splice(i,1);mochila();moc.classList.remove("bate");void moc.getBoundingClientRect();moc.classList.add("bate")});mochila();
// horário de Itajubá (UTC-3 o ano todo). FIM: aviso de fim de ano publicado pela academia
const H={0:[],1:[[6,22]],2:[[6,22]],3:[[6,22]],4:[[6,22]],5:[[6,22]],6:[[8,12]]},A=[[7,11],[16,20]],B=[[7,11],[14,18]],FIM={"2026-12-21":A,"2026-12-22":A,"2026-12-23":A,"2026-12-24":B,"2026-12-25":[],"2026-12-26":[],"2026-12-28":A,"2026-12-29":A,"2026-12-30":A,"2026-12-31":B,"2027-01-01":[],"2027-01-02":[]},SEM=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const doDia=d=>FIM[d.toISOString().slice(0,10)]??H[d.getUTCDay()];let visto=false;
const agora=()=>{const n=new Date(Date.now()-108e5),d=n.getUTCDay(),t=n.getUTCHours()+n.getUTCMinutes()/60,j=doDia(n),on=j.find(([a,z])=>t>=a&&t<z),px=j.find(([a])=>t<a);let s;if(on)s=`até as ${on[1]}h`;else if(px)s=`abre hoje às ${px[0]}h`;else for(let i=1;i<15;i++){const x=new Date(+n+i*864e5),k=doDia(x);if(k.length){s=`abre ${i==1?"amanhã":i<7?SEM[x.getUTCDay()]:`dia ${x.getUTCDate()}/${x.getUTCMonth()+1}`} às ${k[0][0]}h`;break}}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",!!on));
const q=d==0?0:d==6?2:1;$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d==q));$("[data-f='0']").classList.toggle("aceso",q==0);
const p=j.length?Math.min(1,Math.max(0,(t-j[0][0])/(j.at(-1)[1]-j[0][0]))):0;$$("[data-e]").forEach(e=>e.style.transform=`scaleY(${visto&&e.dataset.e==q?p:0})`);
if(n<Date.UTC(2027,0,3)&&n>Date.UTC(2026,11,21))$("[data-nota]").textContent="Horário especial de fim de ano até 2 de janeiro. No dia 4 volta o normal, das 6h às 22h."};agora();setInterval(agora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add("v");if(e.target.matches(".ho__m")){visto=true;agora()}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v],h2,.dias").forEach(e=>io.observe(e));
