/* ===== CONFIG (edite aqui) ===== */
const PHONE="558689049072";/* numero do studio, confirmado no proprio link de mensagem do Linktree */
const waURL=m=>`https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`;
const PEAK={perfil:null,resp:[]};
const CAMPS=["Momento","Motivo","Ritmo","Jeito","Horário"];
const summary=()=>PEAK.perfil?"\n\n*Peak Check*\n*Perfil:* "+PEAK.perfil+"\n"+PEAK.resp.map((r,i)=>`*${CAMPS[i]}:* ${r}`).join("\n"):"";
const pm=i=>"Oi! Vim do biolink do Studio Peak.\n\n*Interesse:* "+i+summary()+"\n\nQuero agendar minha aula experimental.";
const PIXEL_ID="",GA_ID="";
const PEAK_CHECK=[
 {camp:"Momento",q:"Como está seu momento com o treino?",opts:[["Começando agora","b"],["Voltando à rotina","r"],["Já treino e quero constância","r"],["Quero novos desafios","c"]],coach:["Começar bem é ir no seu ritmo. O treinador adapta.","Voltar é um passo de cada vez. Conte seu momento ao treinador.","Constância se constrói com horário que cabe na semana.","Desafio bom é o que dá vontade de voltar."]},
 {camp:"Motivo",q:"O que mais te move?",opts:[["Energia pro dia a dia","b"],["Treinar acompanhado","r"],["Uma meta pessoal","c"],["Sair da rotina","r"]],coach:["Treinar cedo ou no fim do dia, o que importa é o seu Peak.","Em turma, tem sempre alguém junto.","Meta pessoal pede plano. O treinador conversa com você.","Mudar de ambiente muda o ânimo."]},
 {camp:"Ritmo",q:"Quantas vezes por semana cabe?",opts:[["1 ou 2 vezes","b"],["3 vezes","r"],["4 ou mais","c"],["Ainda não sei","b"]],coach:["Duas vezes já é um bom começo.","Três vezes é um ritmo bonito de manter.","Mais dias, mais constância. Sempre no seu passo.","Sem pressa. O check-in flexível ajuda a descobrir."]},
 {camp:"Jeito",q:"Como gosta de treinar?",opts:[["Em turma","r"],["Com mais atenção do treinador","b"],["Musculação","c"],["Ao ar livre","c"]],coach:["Turma pequena tem energia boa.","Peça atenção na aula experimental.","A sala tem leg press, polias e rack.","Os treinões acontecem com parceiros. Datas no Instagram."]},
 {camp:"Horário",q:"Qual horário combina com você?",opts:[["Cedinho","c"],["Manhã","r"],["Tarde","b"],["Noite","r"]],coach:["Quem acorda cedo começa o dia no cume.","Manhã rende.","Tarde também conta.","Noite é a hora de desligar a cabeça."]}
];
const PROFILES={
 b:{n:"Base",d:"Você está montando o primeiro acampamento. Comece no seu ritmo e deixe o treinador conhecer você.",try:["Aula experimental em turma","Conversa inicial com o treinador","Check-in de 2x por semana"]},
 r:{n:"Ritmo",d:"Você quer encaixar o treino na rotina e manter a sequência. Constância é o seu terreno.",try:["Turma no seu período","Check-in flexível de 3x","Treinão coletivo de vez em quando"]},
 c:{n:"Cume",d:"Você quer subir de nível. Desafios, musculação e treinões entram bem aqui.",try:["Musculação com personal","Calendário de desafios","Check-in de 4x"]}
};
const TURMA_N=10;
const FORMS=["Aquecimento","Acessórios","Condicionamento"],FORMS_R=["Mobilidade geral","Acessórios","Condicionamento"];
const DESAFIOS=[
 {t:"Treinão coletivo",tag:"Ao ar livre",img:"p27",d:"Corrida em grupo com Zona Tri e Fitland.",more:"Datas e horários saem no Instagram do studio. Chame no WhatsApp para saber o próximo."},
 {t:"Skills semanal",tag:"Toda semana",img:"p28",d:"Uma habilidade nova para treinar por semana.",more:"Conteúdo fixo nos destaques do Instagram. Confirme com o studio como funciona."},
 {t:"TBT da turma",tag:"Comunidade",img:"p01",d:"Reveja os treinos e marque seus amigos.",more:"Fotos de quem treina e autorizou a publicação."},
 {t:"Today is a Peak day",tag:"Todo dia",img:"p26",d:"O lembrete de que hoje é dia de subir.",more:"A frase do neon da casinha azul."}
];
const TEAM=[["murilo","Murilo","Araujo"],["thays","Thays","Feitosa"],["karol","Karol","Rocha"],["ana","Ana","Alice"],["vinicius","Vinicius","Mello"],["lucas","Lucas","Moura"]];
const CHECKIN_PERIODS=["Manhã","Tarde","Noite"];
const FAQ=[
 ["Como funciona a aula experimental?","O studio lhe presenteará com uma aula experimental gratuita. Chame no WhatsApp para combinar dia e horário."],
 ["O que é a turma de 10?","Turmas pequenas para o treinador acompanhar de perto. Pergunte ao studio as turmas abertas."],
 ["Tem musculação?","Sim. O studio tem sala de musculação e informa personal na musculação, com horário flexível."],
 ["Como funciona o check-in flexível?","Você escolhe dias e período que cabem na semana. O studio confirma horários e vagas."],
 ["E os treinões?","São treinos coletivos ao ar livre com parceiros. As datas saem no Instagram @studiopeakp."],
 ["Tenho uma limitação, posso treinar?","Conte para o treinador na aula experimental. Ele orienta o ritmo e a carga."]
];
const SPEECH={inicio:["Hoje é dia de Peak!","Bem-vindo à casinha azul."],check:["Vamos subir juntos?","Cinco passos até o cume."],turma:["Dez vagas, bora?","Arrasta uma bolinha."],treino:["Escolha seu formato.","Tem desafio novo."],checkin:["Monte sua semana.","Sem pressa."],galera:["Essa é a galera.","Pergunte o que quiser."],casinha:["Essa é a casinha!","Rua Hugo Napoleão, 1671."],contato:["Te vejo na aula!","Chama no zap."]};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const dataLayer=window.dataLayer=window.dataLayer||[];
function track(n,p){dataLayer.push({event:n,...p});try{window.fbq&&fbq("trackCustom",n)}catch(e){}try{window.gtag&&gtag("event",n,p||{})}catch(e){}}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),3200)}
async function copy(t){try{await navigator.clipboard.writeText(t);return true}catch(e){try{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove();return true}catch(e2){return false}}}
function sendWA(a,msg){track("whatsapp_click");a.href=waURL(msg);toast("Abrindo o WhatsApp com o seu resumo.")}
/* titles */
$$(".t").forEach(t=>{let n=0;const wrap=(node)=>{[...node.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(" "));return}const s=document.createElement("span");s.className="w";s.style.setProperty("--n",n++);s.textContent=p;f.appendChild(s)});c.replaceWith(f)}else if(c.nodeType===1)wrap(c)})};wrap(t)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in")}}),{threshold:.15});
$$(".rv,.t").forEach(e=>io.observe(e));
/* ripple */
document.addEventListener("pointerdown",e=>{const b=e.target.closest(".btn");if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement("span");s.className="ripple";const d=Math.max(r.width,r.height);s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),700)});
$$("[data-wa]").forEach(a=>{a.href=waURL(pm(a.dataset.wa));a.addEventListener("click",()=>sendWA(a,pm(a.dataset.wa)))});
$$("[data-track]").forEach(a=>a.addEventListener("click",()=>track(a.dataset.track)));
/* ===== INTRO ===== */
(function(){
 const cv=$("#stage"),ctx=cv.getContext("2d"),intro=$("#intro");let W,H,dpr=Math.min(devicePixelRatio||1,2);
 function size(){const r=cv.parentElement.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px"}
 size();addEventListener("resize",size);
 const N=10,SLOT=6;
 const grid=i=>{const c=i%5,r=(i/5)|0;return[W*(.14+.18*c),H*(.58+.17*r)]};
 const tri=i=>{const rows=[1,2,3,4];let k=i,row=0;while(k>=rows[row]){k-=rows[row];row++}const n=rows[row];return[W*.5+(k-(n-1)/2)*W*.17,H*.2+row*H*.17]};
 const dots=[...Array(N)].map((_,i)=>{const[x,y]=grid(i);return{x,y,tx:x,ty:y,ph:Math.random()*6}});
 const trainers=[0,1,2].map(i=>({x:W*(.25+.25*i),y:H*.14}));
 let phase=0,t0=performance.now(),done=false,anyTap=false,beam=0;
 function tap(){if(phase===0){phase=1;anyTap=true;$("#introT").innerHTML="Os treinadores <b>olham</b> pra você";const w=$("#introT");w.querySelectorAll("b").forEach(()=>{});$("#introP").textContent="Sua vaga está garantida na turma. Falta o check-in.";$("#goBtn").classList.add("show");track("abertura_concluida",{etapa:1})}}
 function go(){if(phase>=2)return;phase=2;anyTap=true;$("#goBtn").classList.remove("show");$("#introP").textContent="Today is a Peak day.";dots.forEach((d,i)=>{[d.tx,d.ty]=tri(i)});setTimeout(()=>{phase=3;$("#introLogo").style.opacity=1;$("#introLogo").style.transform="translate(-50%,-50%) scale(1)"},1500);setTimeout(enter,3100)}
 function enter(){if(done)return;done=true;intro.classList.add("out");document.body.classList.remove("lock");document.body.classList.add("ready");track("abertura_concluida",{etapa:2});setTimeout(()=>{intro.remove();mascot.start()},900)}
 cv.addEventListener("pointerdown",tap);$("#goBtn").addEventListener("click",go);$("#skip").addEventListener("click",()=>{phase=3;enter()});
 setTimeout(()=>{if(!anyTap&&!done){tap();setTimeout(()=>{if(phase===1)go()},1400)}},3500);
 function frame(now){if(done)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);const tt=(now-t0)/1000;
  // contours
  ctx.strokeStyle="rgba(111,208,240,.14)";ctx.lineWidth=1;for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(W/2,H*.6,W*(.18+.1*k)+Math.sin(tt+k)*4,0,6.283);ctx.stroke()}
  if(phase<2)trainers.forEach((p,i)=>{p.x=W*(.25+.25*i)+Math.sin(tt*.9+i)*6;ctx.fillStyle="#6fd0f0";ctx.beginPath();ctx.moveTo(p.x,p.y-12);ctx.lineTo(p.x+11,p.y+9);ctx.lineTo(p.x-11,p.y+9);ctx.closePath();ctx.fill()});
  if(phase===1){beam=Math.min(1,beam+.04);const[sx,sy]=[dots[SLOT].x,dots[SLOT].y];trainers.forEach(p=>{const g=ctx.createLinearGradient(p.x,p.y,sx,sy);g.addColorStop(0,"rgba(111,208,240,.55)");g.addColorStop(1,"rgba(111,208,240,0)");ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(p.x-4,p.y);ctx.lineTo(p.x+4,p.y);ctx.lineTo(sx+(sx-p.x)*0+28*beam,sy);ctx.lineTo(sx-28*beam,sy);ctx.closePath();ctx.fill()})}
  dots.forEach((d,i)=>{d.x+=(d.tx-d.x)*.07;d.y+=(d.ty-d.y)*.07;const me=i===SLOT;let r=11,col="rgba(255,255,255,.88)";
   if(me&&phase<2){const b=.5+.5*Math.sin(tt*5);r=11+b*6;col=phase===1?"#fff":`rgba(111,208,240,${.5+b*.5})`;ctx.strokeStyle="rgba(111,208,240,.7)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(d.x,d.y,r+8+b*6,0,6.283);ctx.stroke()}
   else if(phase<2){d.y+=Math.sin(tt*2+d.ph)*.08}
   if(phase>=2)col="#6fd0f0";ctx.fillStyle=col;ctx.beginPath();ctx.arc(d.x,d.y,r,0,6.283);ctx.fill();
   if(me&&phase===1){ctx.fillStyle="#06122b";ctx.font="600 9px Outfit";ctx.textAlign="center";ctx.fillText("VOCÊ",d.x,d.y+3)}});
  if(phase>=2&&phase<3){ctx.strokeStyle="rgba(111,208,240,.5)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...tri(0));ctx.lineTo(...tri(6));ctx.lineTo(...tri(9));ctx.lineTo(...tri(3));ctx.closePath();ctx.stroke()}
  if(phase===3)cv.style.opacity=Math.max(0,(+cv.style.opacity||1)-.04);
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
})();
/* ===== MENU + SECTIONS ===== */
const secs=$$("main .sec"),links=$$("#menu a");let cur="inicio";
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=e.target.dataset.sp;links.forEach(a=>a.classList.toggle("on",a.dataset.s===cur));mascot.section(cur)}}),{rootMargin:"-45% 0px -45% 0px",threshold:0});
secs.forEach(s=>so.observe(s));
const po=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("off",!e.isIntersecting)),{rootMargin:"120px"});secs.forEach(s=>po.observe(s));
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;$("#prog").style.transform=`scaleX(${Math.min(1,scrollY/h)})`;secs.forEach(s=>{if(s.classList.contains("mid")){const r=s.getBoundingClientRect();s.style.setProperty("--alt",Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height))))}})},{passive:true});
/* ===== PEAK CHECK ===== */
(function(){
 const svg=$("#pk"),NS="http://www.w3.org/2000/svg";
 const P=t=>[20+130*t,180-170*t];
 svg.innerHTML=`<path d="M150 10L280 180H20Z" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linejoin="round"/>`+[.25,.5,.75].map(k=>`<path d="M${20+130*k} ${180-170*k}H${280-130*k}" stroke="rgba(111,208,240,.4)" stroke-dasharray="4 6"><animate attributeName="stroke-dashoffset" from="0" to="-20" dur="2s" repeatCount="indefinite"/></path>`).join("")+PEAK_CHECK.map((c,i)=>{const[x,y]=P(i/4);return`<g class="cm" data-i="${i}"><circle cx="${x}" cy="${y}" r="9" fill="#06122b" stroke="#6fd0f0" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="600" fill="#fff" font-family="Outfit">${i+1}</text><text x="${x+15}" y="${y+4}" text-anchor="start" font-size="11" fill="#fff" font-family="Outfit" class="camp">${c.camp}</text></g>`}).join("")+`<g id="mk"><use href="#tri" width="22" height="22" x="-11" y="-26" style="color:#fff"/></g>`;
 const mk=$("#mk");function place(i){const[x,y]=P(i/4);mk.style.transition=RM?"none":"transform .9s cubic-bezier(.16,1,.3,1)";mk.style.transform=`translate(${x}px,${y}px)`;$$(".cm circle",svg).forEach((c,k)=>c.setAttribute("fill",k<=i?"#6fd0f0":"#06122b"))}
 place(0);
 let step=0,ans=[],lab=[],started=false;const box=$("#qbox");
 function render(){const s=PEAK_CHECK[step];place(step);box.className="slide";box.innerHTML=`<h3 class="t q"><b>${s.q.split(" ")[0]}</b> ${s.q.split(" ").slice(1).join(" ")}</h3><div class="opts">${s.opts.map((o,i)=>`<button class="opt" type="button" data-i="${i}">${o[0]}</button>`).join("")}</div><div id="co"></div>`;void box.offsetWidth;
  $$(".opt",box).forEach(b=>b.addEventListener("click",()=>{if(!started){started=true;track("peak_check_iniciado")}const i=+b.dataset.i;$$(".opt",box).forEach(x=>x.classList.remove("sel"));b.classList.add("sel");ans[step]=s.opts[i][1];lab[step]=s.opts[i][0];$("#co").innerHTML=`<div class="coach"><span class="cav"><svg><use href="#tri"/></svg></span><div><small>Peak responde</small>${s.coach[i]}</div></div>`;$$(".opt",box).forEach(x=>x.disabled=true);setTimeout(()=>{step++;step<PEAK_CHECK.length?render():finish()},1700)}))}
 function finish(){place(4);mk.style.transform=`translate(150px,10px)`;$("#qa").style.display="none";const c={b:0,r:0,c:0};ans.forEach(a=>c[a]++);const k=Object.keys(c).sort((a,b)=>c[b]-c[a]||(a==="r"?-1:1))[0];const p=PROFILES[k];const res=$("#res");
  PEAK.perfil=p.n;PEAK.resp=lab.slice();
  const code=p.n.slice(0,3).toUpperCase();let h=0;for(const ch of p.n+lab.join("|"))h=(h*31+ch.charCodeAt(0))>>>0;let bars="",bx=0;for(let i=0;i<44;i++){h=(h*1103515245+12345)>>>0;const w=1+(h>>>9)%3;if(i%2===0)bars+=`<rect x="${bx}" y="0" width="${w}" height="34" style="animation-delay:${i*40}ms"/>`;bx+=w+1}
  const fld=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
  res.innerHTML=`<p class="camp">Você chegou ao cume. Seu cartão de embarque:</p><div class="pass"><div class="pm"><div class="ph2"><span class="pl"><svg><use href="#tri"/></svg>Check-in Peak</span><span class="ps">Today is a Peak day</span></div><div class="route"><div><small>De</small><b class="big">${code}</b><span>${p.n}</span></div><svg class="rt" viewBox="0 0 120 40" aria-hidden="true"><path class="rl" d="M4 32C30 32 40 8 60 8S90 32 116 32" fill="none" stroke="#0348a5" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/><g class="rp"><use href="#tri" x="-9" y="-12" width="18" height="18" style="color:#0348a5"/></g></svg><div class="r2"><small>Para</small><b class="big">PEK</b><span>Cume</span></div></div><div class="fl">${fld("Momento",lab[0])}${fld("Motivo",lab[1])}${fld("Ritmo",lab[2])}${fld("Jeito",lab[3])}${fld("Horário",lab[4])}</div><div class="stamp">Check-in<br>feito</div></div><div class="pst"><div class="pt"><small>Para experimentar</small><ul>${p.try.map(x=>`<li>${x}</li>`).join("")}</ul></div><svg class="bar" viewBox="0 0 ${bx} 34" preserveAspectRatio="none" aria-hidden="true">${bars}</svg></div></div><p class="lead" style="margin-top:0">${p.d}</p><a class="btn pri edge" id="rwa" href="${waURL("Oi! Quero agendar minha aula experimental no Studio Peak."+summary())}" target="_blank" rel="noopener"><svg class="i"><use href="#i-whatsapp-logo"/></svg>Enviar minha triagem no WhatsApp</a><div class="row two"><button class="btn sec2" id="rsh" type="button"><svg class="i"><use href="#i-download-simple"/></svg>Salvar imagem</button><button class="btn sec2" id="rre" type="button">Refazer</button></div><p class="note">Sem dados de saúde, sem avaliação física. Se tiver alguma limitação, conte ao treinador na aula experimental.</p>`;
  res.classList.add("show");$$(".t",res).forEach(e=>e.classList.add("in"));track("peak_check_concluido");track("perfil_"+p.n.toLowerCase());
  $("#rwa").addEventListener("click",()=>sendWA($("#rwa"),pm("Aula experimental")));
  $("#rre").onclick=()=>{step=0;ans=[];lab=[];PEAK.perfil=null;PEAK.resp=[];res.classList.remove("show");$("#qa").style.display="";place(0);render()};
  $("#rsh").onclick=()=>shareImg(p.n)}
 function shareImg(n){const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,"#06122b");g.addColorStop(1,"#0348a5");x.fillStyle=g;x.fillRect(0,0,1080,1350);x.fillStyle="#6fd0f0";x.beginPath();x.moveTo(540,260);x.lineTo(900,900);x.lineTo(180,900);x.closePath();x.globalAlpha=.18;x.fill();x.globalAlpha=1;x.fillStyle="#fff";x.textAlign="center";x.font="200 80px Outfit";x.fillText("Meu perfil Peak",540,1010);x.font="700 200px Outfit";x.fillText(n,540,1200);x.font="300 40px Outfit";x.fillText("Studio Peak, Today is a Peak day",540,1290);const a=document.createElement("a");a.download="meu-peak.png";a.href=c.toDataURL("image/png");a.click();toast("Imagem salva.")}
 render();
})();
/* ===== TURMA ===== */
(function(){
 const cv=$("#field"),ctx=cv.getContext("2d");let S,dpr=Math.min(devicePixelRatio||1,2);
 function size(){S=cv.getBoundingClientRect().width;cv.width=S*dpr;cv.height=S*dpr}size();addEventListener("resize",size);
 let form=0;const pos=f=>i=>{if(f===0){const c=i%5,r=(i/5)|0;return[S*(.14+.18*c),S*(.38+.24*r)]}if(f===1){const a=i/TURMA_N*6.283-1.57;return[S*.5+Math.cos(a)*S*.33,S*.5+Math.sin(a)*S*.33]}const r=[3,4,3];let k=i,row=0;while(k>=r[row]){k-=r[row];row++}return[S*(.5+(k-(r[row]-1)/2)*.2),S*(.28+row*.22)]};
 const dots=[...Array(TURMA_N)].map((_,i)=>{const[x,y]=pos(0)(i);return{x,y,tx:x,ty:y,drag:false}});
 const tr=[{a:0},{a:2},{a:4}];let sel=-1,moved=0;
 function setForm(f){form=f;dots.forEach((d,i)=>{[d.tx,d.ty]=pos(f)(i)});$("#r2 span").textContent=FORMS_R[f];$$("#forms .sg").forEach((b,i)=>b.classList.toggle("on",i===f));track("checkin_montado",{origem:"turma"})}
 $$("#forms .sg").forEach(b=>b.addEventListener("click",()=>setForm(+b.dataset.f)));
 const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left),(e.clientY-r.top)]};
 cv.addEventListener("pointerdown",e=>{const[x,y]=xy(e);sel=dots.findIndex(d=>Math.hypot(d.x-x,d.y-y)<26);if(sel>=0){dots[sel].drag=true;cv.setPointerCapture(e.pointerId)}});
 cv.addEventListener("pointermove",e=>{if(sel<0)return;const[x,y]=xy(e);const d=dots[sel];d.x=d.tx=x;d.y=d.ty=y;moved=1;$("#r1 span").textContent=dots.filter(q=>Math.hypot(q.x-S/2,q.y-S/2)<S*.46).length+" na turma"});
 const up=()=>{if(sel>=0){dots[sel].drag=false;setTimeout(()=>{$("#r1 span").textContent=TURMA_N+" vagas"},1500)}sel=-1};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 let t0=performance.now();
 function fr(now){const t=Math.max(0,(now-t0)/1000);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,S,S);
  ctx.strokeStyle="rgba(111,208,240,.12)";for(let k=1;k<5;k++){ctx.beginPath();ctx.arc(S/2,S/2,S*.1*k+Math.sin(t+k)*3,0,6.283);ctx.stroke()}
  dots.forEach(d=>{if(!d.drag){d.x+=(d.tx-d.x)*.1;d.y+=(d.ty-d.y)*.1}});
  tr.forEach((q,i)=>{const d=dots[(Math.floor(t/2.2)*3+i*3+q.a)%TURMA_N];q.x=(q.x??d.x);q.y=(q.y??d.y);q.x+=(d.x+16-q.x)*.04;q.y+=(d.y-24-q.y)*.04;ctx.fillStyle="#6fd0f0";ctx.beginPath();ctx.moveTo(q.x,q.y-10);ctx.lineTo(q.x+9,q.y+7);ctx.lineTo(q.x-9,q.y+7);ctx.closePath();ctx.fill();ctx.strokeStyle="rgba(111,208,240,.25)";ctx.beginPath();ctx.moveTo(q.x,q.y+7);ctx.lineTo(d.x,d.y);ctx.stroke()});
  dots.forEach((d,i)=>{ctx.fillStyle=d.drag?"#6fd0f0":"#fff";ctx.beginPath();ctx.arc(d.x,d.y,d.drag?17:13,0,6.283);ctx.fill();ctx.fillStyle="#0a2150";ctx.font="600 11px Outfit";ctx.textAlign="center";ctx.fillText(i+1,d.x,d.y+4)});
  requestAnimationFrame(fr)}
 requestAnimationFrame(fr);
})();
/* ===== TREINO ===== */
$$("[data-tr] .h").forEach(b=>b.addEventListener("click",()=>{const t=b.parentElement;t.classList.toggle("open")}));
(function(){
 const cal=$("#cal");cal.innerHTML=DESAFIOS.map((d,i)=>`<button class="ch" type="button" data-i="${i}"><div class="ph"><img src="img/${d.img}.jpg" alt="" width="240" height="120"></div><div class="tx"><span class="tag">${d.tag}</span><h4 class="t"><b>${d.t}</b></h4><span>${d.d}</span><span class="more">${d.more}</span></div></button>`).join("").repeat(2);
 let down=false,sx=0,sl=0,drag=0,hold=0,pos=0;cal.addEventListener("pointerdown",e=>{down=true;sx=e.clientX;sl=cal.scrollLeft;drag=0});addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>6){drag=1;cal.scrollLeft=sl-dx}});addEventListener("pointerup",()=>{if(down){down=false;hold=performance.now()+2200;pos=cal.scrollLeft}});
 cal.addEventListener("wheel",()=>{hold=performance.now()+2200},{passive:true});cal.addEventListener("touchmove",()=>{hold=performance.now()+2200},{passive:true});
 const noMo=matchMedia("(prefers-reduced-motion:reduce)").matches;let lt=0,vis=false;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cal);
 (function loop(t){const dt=Math.min(50,t-lt||16);lt=t;if(vis&&!noMo){const half=cal.scrollWidth/2;if(down||t<hold||$(".ch.open",cal)){pos=cal.scrollLeft}else{pos+=dt*.045}if(half>0){if(pos>=half)pos-=half;else if(pos<0)pos+=half}if(!down&&t>=hold)cal.scrollLeft=pos}requestAnimationFrame(loop)})(0);
 $$(".ch",cal).forEach(c=>c.addEventListener("click",()=>{if(drag)return;c.classList.toggle("open");if(c.classList.contains("open"))track("desafio_aberto",{id:c.dataset.i})}));
})();
/* ===== CHECK-IN ===== */
(function(){
 const st={n:3,p:"Manhã",f:"Turma"};
 function upd(){const n=st.n,tl=$$("#tl div");const w=[1,1,1,1];tl.forEach((d,i)=>{d.style.flex=i<n?"2":"0.6";d.textContent=i<n?(st.f==="Turma"?"Turma":"Sala"):"Livre"});$("#ckTxt").textContent=`${n}x por semana, ${st.p.toLowerCase()}, ${st.f.toLowerCase()}.`}
 [["#ckN","n",1],["#ckP","p",0],["#ckF","f",0]].forEach(([s,k,num])=>$$(s+" .sg").forEach(b=>b.addEventListener("click",()=>{$$(s+" .sg").forEach(x=>x.classList.remove("on"));b.classList.add("on");st[k]=num?+b.dataset.v:b.dataset.v;upd();track("checkin_montado")})));
 upd();
 const ckMsg=()=>"Oi! Vim do biolink do Studio Peak e montei meu check-in flexível.\n\n*Frequência:* "+st.n+"x por semana\n*Período:* "+st.p.toLowerCase()+"\n*Formato:* "+st.f.toLowerCase()+summary()+"\n\nTem vaga? Posso fazer a aula experimental?";
 $("#ckGo").addEventListener("click",()=>{$("#ckGo").href=waURL(ckMsg());sendWA($("#ckGo"),ckMsg())});
})();
/* ===== GALERA + FAQ ===== */
(function(){
 const ids=[...Array(18)].map((_,i)=>"p"+String(i+2).padStart(2,"0"));
 const mk=(a)=>a.map(i=>`<img src="img/${i}.jpg" alt="Aluno treinando no Studio Peak" height="150" width="150">`).join("");
 const a=ids.filter((_,i)=>i%2===0),b=ids.filter((_,i)=>i%2===1);$("#s1").innerHTML=mk(a)+mk(a);$("#s2").innerHTML=mk(b)+mk(b);
 const f=$("#faq");f.innerHTML=FAQ.map((q,i)=>`<button class="fq" type="button" data-i="${i}">${q[0]}</button><div class="ans" id="an${i}"><div class="av"><svg><use href="#tri"/></svg></div><div class="bub"></div></div>`).join("");
 $$(".fq",f).forEach(b=>b.addEventListener("click",()=>{const i=+b.dataset.i,an=$("#an"+i),bub=$(".bub",an);if(an.classList.contains("show")){an.classList.remove("show");return}an.classList.add("show");bub.innerHTML='<span class="typing"><i></i><i></i><i></i></span>';setTimeout(()=>{bub.textContent=FAQ[i][1]},RM?0:700)}));
})();
/* ===== MASCOT ===== */
const mascot=(()=>{
 const el=$("#mascot"),bl=$(".bl",el);let section="inicio",stage=0,run=false,sp=0;
 const S=48,pad=8;
 const top=()=>72,bot=()=>innerHeight-S-pad-6,L=()=>pad,R=()=>innerWidth-S-pad;
 const route=[["bot","L","R"],["top","R","L"],["bot","R","L"],["top","L","R"]];
 function put(x,y,ms){el.style.transition=ms?`left ${ms}ms linear,top ${ms}ms linear`:"none";el.style.left=x+"px";el.style.top=y+"px"}
 const sleep=t=>new Promise(r=>setTimeout(r,t));
 async function loop(){
  if(RM){el.style.opacity=1;put(R(),bot(),0);el.classList.add("bot","R","say");bl.textContent=SPEECH[section][0];return}
  el.style.opacity=1;
  const corners=[["bot","L"],["top","R"],["bot","R"],["top","L"]];
  while(true){const[v,a]=corners[stage%4];const y=v==="top"?top():bot();const off=a==="L"?-S-10:innerWidth+10,inn=a==="L"?L():R();
   el.classList.remove("say");el.classList.toggle("top",v==="top");el.classList.toggle("bot",v==="bot");el.classList.toggle("L",a==="L");el.classList.toggle("R",a==="R");
   put(off,y,0);await sleep(60);put(inn,y,900);await sleep(1000);
   bl.textContent=SPEECH[section][sp++%2];el.classList.add("say");await sleep(3600);el.classList.remove("say");await sleep(300);
   put(off,y,900);await sleep(1100);stage++}
 }
 return{start(){if(run)return;run=true;loop()},section(s){section=s}};
})();

/* ===== EQUIPE ===== */
(function(){
 const tg=$("#tg");if(!tg)return;
 const rot=[-3,2.5,-2,3,-2.5,2];
 tg.innerHTML=TEAM.map(([k,a,b],i)=>`<button class="tm" type="button" data-i="${i}" aria-label="${a} ${b}, equipe Peak" style="--d:${i*110}ms;--r:${rot[i]}deg"><span class="ti"><img src="img/t-${k}.jpg" alt="${a} ${b}, equipe do Studio Peak" width="320" height="400"><span class="tfade"></span><span class="tbeam"></span></span><span class="tnum"><svg viewBox="0 0 100 100"><path d="M50 8L94 90H6Z"/></svg><b>${String(i+1).padStart(2,"0")}</b></span><span class="tnm"><span class="f">${[...a].map((c,j)=>`<span class="l" style="--i:${j}">${c}</span>`).join("")}</span><span class="s">${[...b].map((c,j)=>`<span class="l" style="--i:${j+a.length}">${c}</span>`).join("")}</span><i></i><em>Equipe Peak</em></span></button>`).join("");
 const cards=$$(".tm",tg);const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");tio.unobserve(e.target)}}),{threshold:.2});cards.forEach(c=>tio.observe(c));
 let cur=-1,hold=0,vis=false;
 function spot(i){cards.forEach((c,k)=>c.classList.toggle("spot",k===i));tg.classList.toggle("sp",i>=0);cur=i}
 cards.forEach((c,i)=>c.addEventListener("click",()=>{spot(cur===i?-1:i);hold=Date.now()+6000;track("equipe_card",{i})}));
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(!vis)spot(-1)},{threshold:.3}).observe(tg);
 if(!RM)setInterval(()=>{if(!vis||Date.now()<hold)return;if(!cards.every(c=>c.classList.contains("in")))return;spot((cur+1)%cards.length)},2600);
 /* parallax: colunas em velocidades diferentes */
 addEventListener("scroll",()=>{if(!vis||RM||innerWidth>=1024)return;const r=tg.getBoundingClientRect(),p=(r.top+r.height/2-innerHeight/2)/innerHeight;cards.forEach((c,i)=>c.style.setProperty("translate",`0 ${(i%2?1:-1)*p*18}px`))},{passive:true});
})();
