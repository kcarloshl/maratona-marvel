const NOMES={mcu:"MCU",xmen:"X-Men",aranha:"Homem-Aranha (Sony)",outros:"Outros",tv:"Séries fora do MCU",anim:"Animações"},U=Object.keys(NOMES);
function onde(i){
  const p=Object.keys(PLATAFORMAS).find(n=>PLATAFORMAS[n].includes(i.w));
  if(p)return p;
  // MCU (menos Hulk e Homem-Aranha) e X-Men: Disney+
  if((i.u==="mcu"&&!/Incredible Hulk|Spider-Man:/.test(i.w))||i.u==="xmen")return "Disney+";
  return "Ver disponibilidade";
}
const itens=DADOS.split("\n").map(l=>{const[t,w,a,k,f,c,u]=l.split("|");return{t,w,a:+a,k,f,c:+c,u}});
const CHAVE="maratona-marvel",capas={},$=id=>document.getElementById(id);
let vistos=new Set(),modo="lan",pend=false,uni="";
try{vistos=new Set(JSON.parse(localStorage.getItem(CHAVE))||[])}catch(e){}

const CHAVE_PULOS=CHAVE+"-sem-interesse";
let pulos=new Set();
try{pulos=new Set(JSON.parse(localStorage.getItem(CHAVE_PULOS))||[])}catch(e){}
function salvar(){
  try{localStorage.setItem(CHAVE,JSON.stringify([...vistos]));localStorage.setItem(CHAVE_PULOS,JSON.stringify([...pulos]))}catch(e){}
}

function desenhar(){
  const ordem=itens.filter(i=>!uni||i.u===uni).sort(modo==="cro"?(a,b)=>U.indexOf(a.u)-U.indexOf(b.u)||a.c-b.c:(a,b)=>a.a-b.a);
  $("lista").replaceChildren(...ordem.filter(i=>!pend||!(vistos.has(i.w)||pulos.has(i.w))).map(i=>{
    const li=document.createElement("li"),v=vistos.has(i.w),x=pulos.has(i.w);
    li.className=v?"visto":x?"pulado":"";
    li.innerHTML=`<div class="capa">${i.t}${capas[i.w]?`<img src="${capas[i.w]}" alt="" loading="lazy">`:""}</div>
<h2>${ordem.indexOf(i)+1}. ${i.t}</h2><p>${i.a}, ${{F:"filme",S:"série",E:"especial"}[i.k]}, ${i.f?"fase "+i.f:NOMES[i.u]}</p>
<a href="https://www.justwatch.com/br/busca?q=${encodeURIComponent(i.t.replace(/ \(.*\)/,""))}" target="_blank" rel="noopener">Onde assistir: ${onde(i)}</a>
<button aria-pressed="${v}">${v?"Assistido":"Marcar como assistido"}</button>
<button class="nao" aria-pressed="${x}">${x?"Sem interesse (desfazer)":"Sem interesse"}</button>`;
    const [bv,bx]=li.querySelectorAll("button");
    bv.onclick=()=>{v?vistos.delete(i.w):(vistos.add(i.w),pulos.delete(i.w));salvar();desenhar()};
    bx.onclick=()=>{x?pulos.delete(i.w):(pulos.add(i.w),vistos.delete(i.w));salvar();desenhar()};
    return li;
  }));
  $("conta").textContent=`${vistos.size} de ${itens.length-pulos.size} assistidos, ${pulos.size} sem interesse`;
  document.querySelector("#fita i").style.width=vistos.size/(itens.length-pulos.size||1)*100+"%";
}
for(const m of["lan","cro"])$(m).onclick=()=>{modo=m;for(const x of["lan","cro"])$(x).setAttribute("aria-pressed",x===m);desenhar()};
$("uni").onchange=e=>{uni=e.target.value;desenhar()};
$("pend").onclick=()=>{pend=!pend;$("pend").setAttribute("aria-pressed",pend);desenhar()};

// Busca os pôsteres na Wikipédia (precisa de internet)
async function buscarCapas(){
  for(let n=0;n<itens.length;n+=50){
    const titulos=itens.slice(n,n+50).map(i=>i.w);
    const url="https://en.wikipedia.org/w/api.php?"+new URLSearchParams({action:"query",format:"json",origin:"*",redirects:1,prop:"pageimages",piprop:"thumbnail",pithumbsize:400,pilicense:"any",pilimit:50,titles:titulos.join("|")});
    try{
      const q=(await(await fetch(url)).json()).query;
      const troca=Object.fromEntries([...(q.normalized||[]),...(q.redirects||[])].map(r=>[r.from,r.to]));
      const img=Object.fromEntries(Object.values(q.pages).map(p=>[p.title,p.thumbnail?.source]));
      for(const t of titulos){let x=t;x=troca[x]||x;x=troca[x]||x;if(img[x])capas[t]=img[x]}
      desenhar();
    }catch(e){console.warn("Pôsteres indisponíveis",e)}
  }
}
desenhar();buscarCapas();