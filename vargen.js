/* Nye tall hver gang: regneoppgavene i Villmarken (flervalg) får ferske tall,
   fasit, feller og forklaring regnet ut på nytt hver gang de dukker opp.
   Spørsmålet beholder samme id, så mestring og «Mine feil» virker som før. */
(()=>{const P=window.PMB;if(!P||!P.FV||!P.MCQ)return;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],rnd=(x,s)=>Math.round(x/s)*s;
/* tallformat: engelsk i alternativene (1 143.5), norsk i forklaringen (1 143,5) */
const fe=(x,d=0)=>{const v=+x.toFixed(d);let s=Math.abs(v).toFixed(d);let[i,f]=s.split('.');i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return(v<0?'−':'')+i+(f?'.'+f:'')};
const fn=(x,d=0)=>fe(x,d).replace('.',',');
const au=x=>Math.abs(x-Math.round(x))<1e-9?0:Math.abs(x*10-Math.round(x*10))<1e-9?1:2; // antall desimaler som trengs
const fa=x=>fe(x,au(x)),na=x=>fn(x,au(x));
const pc=(x,d)=>fe(x*100,d==null?au(x*100):d)+' %',pn=(x,d)=>fn(x*100,d==null?au(x*100):d)+' %';
const rn=x=>String(+x.toFixed(4)).replace('.',','); // rente som desimaltall, norsk
const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
/* lag fire ulike alternativer: riktig svar først, så feller, så nabotall ved behov */
function opts(ans,traps,fmt){const A=fmt(ans),L=[A];for(const t of traps){if(t==null||(typeof t==='number'&&!isFinite(t)))continue;const s=typeof t==='string'?t:fmt(t);if(!L.includes(s))L.push(s);if(L.length===4)break}
 const del=[.1,-.1,.2,-.2,.3,-.3,.15,-.15,.5,.4];for(let i=0;L.length<4&&i<del.length;i++){const v=typeof ans==='number'?(ans===0?(i%2?-1:1)*(i+1):ans*(1+del[i])):null;if(v==null)break;const s=fmt(v);if(!L.includes(s))L.push(s)}
 return L}
const af=(r,n)=>(1-(1+r)**-n)/r;
const RATES=[.04,.05,.06,.07,.08,.09,.1,.12];

/* ================= generatorer ================= */
const G={};
/* ---- kap. 4 ---- */
G.npvA=()=>{const n=ri(2,4),r=pk(RATES),CF=ri(2,12)*100,A=af(r,n),I=rnd(CF*A*(1+ri(-12,12)/100),50),v=CF*A-I;
 return{q:`Investment ${fe(I)} now. Cash flows of ${fe(CF)} at the end of each of years 1–${n}. Discount rate ${pc(r)}. NPV ≈ ?`,L:opts(v,[CF*n-I,CF*A*(1+r)-I,CF*n/(1+r)**n-I],x=>fe(x)),
 e:`Annuitetsfaktor ${n} år, ${pn(r)} = (1 − ${rn(1+r)}^−${n}) / ${rn(r)} = ${fn(A,3)}. NPV = ${fn(CF)} · ${fn(A,3)} − ${fn(I)} ≈ ${fn(v)}. Fella ${fn(CF*n-I)} er udiskontert: da har du glemt tidsverdien.`,
 en:`Annuity factor for ${n} years at ${pc(r)} is ${fe(A,3)}. NPV = ${fe(CF)} × ${fe(A,3)} − ${fe(I)} ≈ ${fe(v)}.`}};
G.npv2=()=>{const r=pk([.06,.08,.1,.12]),c1=ri(3,9)*10,c2=ri(3,9)*10,I=rnd((c1/(1+r)+c2/(1+r)**2)*(1+ri(-10,10)/100),10),v=-I+c1/(1+r)+c2/(1+r)**2;
 return{q:`Cash flows: −${fe(I)} now, +${c1} in year 1, +${c2} in year 2. Discount rate ${pc(r)}. NPV ≈ ?`,L:opts(v,[c1+c2-I,-I+(c1+c2)/(1+r),-I+c1/(1+r)+c2/(1+r)],x=>fe(x,1)),
 e:`NPV = −${fn(I)} + ${c1}/${rn(1+r)} + ${c2}/${rn(1+r)}² = −${fn(I)} + ${fn(c1/(1+r),1)} + ${fn(c2/(1+r)**2,1)} ≈ ${fn(v,1)}. Hvert år diskonteres med sitt eget antall år.`,
 en:`NPV = −${fe(I)} + ${c1}/${+(1+r).toFixed(2)} + ${c2}/${+(1+r).toFixed(2)}² ≈ ${fe(v,1)}. Each year is discounted by its own number of years.`}};
G.npvS=()=>{const n=3,r=pk([.06,.08,.1]),CF=ri(10,30)*10,S=ri(2,10)*25,A=af(r,n),I=rnd((CF*A+S/(1+r)**n)*(1+ri(-15,5)/100),50),v=CF*A+S/(1+r)**n-I;
 return{q:`Invest ${fe(I)}. Cash flow ${CF} per year for ${n} years, plus salvage value ${S} at the end of year ${n}. r = ${pc(r)}. NPV ≈ ?`,L:opts(v,[CF*A-I,CF*A+S-I,CF*n+S-I],x=>fe(x)),
 e:`Annuitet: ${CF} · ${fn(A,3)} = ${fn(CF*A,1)}. Restverdi: ${S}/${rn(1+r)}³ = ${fn(S/(1+r)**n,1)}. NPV = ${fn(CF*A,1)} + ${fn(S/(1+r)**n,1)} − ${fn(I)} ≈ ${fn(v)}. Restverdien må også diskonteres.`,
 en:`PV of the annuity ${fe(CF*A,1)} plus PV of the salvage value ${fe(S/(1+r)**n,1)} minus ${fe(I)} ≈ ${fe(v)}. The salvage value must be discounted too.`}};
G.pvA=()=>{const n=ri(3,10),r=pk(RATES),CF=ri(2,20)*100,A=af(r,n),v=CF*A;
 return{q:`PV of ${fe(CF)} received at the end of each year for ${n} years at ${pc(r)}?`,L:opts(v,[CF*n,CF/r,v*(1+r)],x=>fe(x)),
 e:`PV = ${fn(CF)} / ${rn(r)} · (1 − 1/${rn(1+r)}^${n}) = ${fn(CF)} · ${fn(A,3)} ≈ ${fn(v)}. ${fn(CF*n)} er udiskontert, ${fn(CF/r)} er evigvarende.`,
 en:`PV = CF/r × (1 − 1/(1+r)^T) = ${fe(CF)} × ${fe(A,3)} ≈ ${fe(v)}.`}};
G.pv1=()=>{const n=ri(2,10),r=pk(RATES),F=ri(2,20)*500,v=F/(1+r)**n;
 return{q:`Present value of ${fe(F)} received in ${n} years at ${pc(r)} ≈ ?`,L:opts(v,[F*(1-r*n),F/(1+r*n),F/(1+r)**(n-1)],x=>fe(x)),
 e:`PV = ${fn(F)} / ${rn(1+r)}^${n} = ${fn(F)} / ${fn((1+r)**n,4)} ≈ ${fn(v)}.`,en:`PV = ${fe(F)} / ${+(1+r).toFixed(2)}^${n} ≈ ${fe(v)}.`}};
G.perp=()=>{const r=pk([.04,.05,.06,.08,.1]),CF=ri(3,40)*10,v=CF/r;
 return{q:`A perpetuity pays ${CF} per year, first payment at the end of year 1. r = ${pc(r)}. Present value?`,L:opts(v,[v+CF,v/(1+r),CF*(1+r)/r/2],x=>fe(x)),
 e:`Evigvarende: PV = C / r = ${CF} / ${rn(r)} = ${fn(v)}. ${fn(v+CF)} ville vært riktig hvis første betaling kom i dag.`,en:`PV = C / r = ${CF} / ${r} = ${fe(v)}.`}};
G.gperp=()=>{let r,g;do{r=pk([.06,.07,.08,.09,.1,.12]);g=pk([.01,.02,.03,.04])}while(r-g<.03);const C=ri(2,20)*10,v=C/(r-g);
 return{q:`First cash flow ${C} at the end of year 1, then growing ${pc(g)} per year forever. r = ${pc(r)}. Present value?`,L:opts(v,[C*(1+g)/(r-g),C/r,C/(r+g)],x=>fe(x)),
 e:`Voksende evig rente: PV = C₁ / (r − g) = ${C} / (${rn(r)} − ${rn(g)}) = ${fn(v)}. Bruk første kontantstrøm, ikke ${C} · ${rn(1+g)}.`,en:`PV = C₁ / (r − g) = ${C} / ${+(r-g).toFixed(2)} = ${fe(v)}.`}};
G.gperpK=()=>{let r,g;do{r=pk([.06,.07,.08,.1]);g=pk([.01,.02,.03])}while(r-g<.03);const k=ri(2,5),C=ri(5,20)*10,PV=C/(r-g)/(1+r)**(k-1),I=rnd(PV*(1+ri(-25,5)/100),100),v=PV-I;
 return{q:`Investment ${fe(I)} now. First cash flow ${C} at the END of year ${k}, then growing ${pc(g)} per year forever. Discount rate ${pc(r)}. NPV ≈ ?`,L:opts(v,[C/(r-g)/(1+r)**k-I,C/(r-g)-I,C/(r-g)/(1+r)**(k-2)-I],x=>fe(x)),
 e:`C/(r − g) = ${C}/${rn(r-g)} = ${fn(C/(r-g),1)} er verdien ved t = ${k-1} (ett år før første betaling). Diskonter ${k-1} år: ${fn(C/(r-g),1)} / ${rn(1+r)}^${k-1} = ${fn(PV,1)}. NPV = ${fn(PV,1)} − ${fn(I)} ≈ ${fn(v)}.`,
 en:`C/(r − g) gives the value at t = ${k-1}, one year before the first payment. Discount ${k-1} years: ${fe(PV,1)}. NPV = ${fe(PV,1)} − ${fe(I)} ≈ ${fe(v)}.`}};
G.wacc=()=>{const wE=ri(3,8)/10,wD=1-wE,rE=pk([.08,.09,.1,.11,.12,.14,.15]),rD=pk([.03,.04,.05,.06,.07]),t=pk([.22,.25,.28,0]),v=wE*rE+wD*rD*(1-t);
 return{q:`Equity ${Math.round(wE*100)} %, debt ${Math.round(wD*100)} %. Cost of equity ${pc(rE)}, cost of debt ${pc(rD)}, tax rate ${pc(t)}. WACC ≈ ?`,L:opts(v,[wE*rE+wD*rD,(rE+rD)/2,wE*rE*(1-t)+wD*rD,wD*rE+wE*rD*(1-t)],x=>pc(x,1)),
 e:`WACC = ${fn(wE,1)} · ${pn(rE)} + ${fn(wD,1)} · ${pn(rD)} · (1 − ${rn(t)}) = ${pn(wE*rE,2)} + ${pn(wD*rD*(1-t),2)} ≈ ${pn(v,1)}.${t?` Fella ${pn(wE*rE+wD*rD,1)}: da har du glemt skatteskjoldet på gjelden.`:' Uten skatt er det ikke noe skatteskjold.'}`,
 en:`WACC = E/V × rE + D/V × rD × (1 − T) ≈ ${pc(v,1)}. Only the debt gets the tax shield.`}};
G.nom=()=>{const r=pk([.02,.025,.03,.035,.04,.05]),i=pk([.015,.02,.025,.03,.035,.04]),v=(1+r)*(1+i)-1;
 return{q:`Real discount rate ${pc(r)}, expected inflation ${pc(i)}. Nominal discount rate = ?`,L:opts(v,[r+i,(1+r)/(1+i)-1,r*i+r],x=>pc(x,2)),
 e:`(1 + nominell) = (1 + reell)(1 + inflasjon) = ${rn(1+r)} · ${rn(1+i)} = ${fn(1+v,5)}, altså ${pn(v,2)}. ${pn(r+i,2)} er bare tilnærmingen.`,en:`(1 + nominal) = (1 + real)(1 + inflation), so ${pc(v,2)}. ${pc(r+i,2)} is only the approximation.`}};
G.real=()=>{const n=pk([.06,.07,.08,.09,.1]),i=pk([.02,.025,.03,.035]),v=(1+n)/(1+i)-1;
 return{q:`Nominal discount rate ${pc(n)}, expected inflation ${pc(i)}. Real discount rate = ?`,L:opts(v,[n-i,n+i,(1+n)*(1+i)-1],x=>pc(x,2)),
 e:`Reell = (1 + nominell)/(1 + inflasjon) − 1 = ${rn(1+n)}/${rn(1+i)} − 1 ≈ ${pn(v,2)}. ${pn(n-i,2)} er bare tilnærmingen.`,en:`Real = (1 + nominal)/(1 + inflation) − 1 ≈ ${pc(v,2)}.`}};
G.loan=()=>{const P=ri(2,20)*10000,n=ri(3,8),r=pk([.03,.04,.05,.06,.07,.08]),A=af(r,n),v=P/A;
 return{q:`A loan of ${fe(P)} is repaid as an annuity over ${n} years at ${pc(r)}. Annual payment ≈ ?`,L:opts(v,[P/n,P/n*(1+r),P*(1+r*n)/n],x=>fe(x)),
 e:`Betaling = ${fn(P)} / annuitetsfaktor = ${fn(P)} / [(1 − ${rn(1+r)}^−${n}) / ${rn(r)}] = ${fn(P)} / ${fn(A,3)} ≈ ${fn(v)}.`,en:`Payment = ${fe(P)} / annuity factor ${fe(A,3)} ≈ ${fe(v)}.`}};
G.irr2=()=>{const P=pk([100,200,500,1000]),i=ri(4,15)/100,F=+(P*(1+i)**2).toFixed(2),tot=F/P-1;
 return{q:`Invest ${fe(P)} now and receive ${fa(F)} at the end of year 2 (nothing in year 1). IRR = ?`,L:opts(i,[tot,tot/2,i+.01],x=>pc(x,1)),
 e:`${fn(P)} = ${na(F)} / (1 + IRR)² gir (1 + IRR)² = ${fn(F/P,4)}, altså 1 + IRR = ${rn(1+i)} og IRR = ${pn(i,1)}. ${pn(tot,1)} er total avkastning over to år, ikke per år.`,en:`(1 + IRR)² = ${+(F/P).toFixed(4)}, so IRR = ${pc(i,1)}. ${pc(tot,1)} is the total return over two years.`}};
G.irrTwo=()=>{const i1=pk([5,10,15,20]),i2=i1+pk([5,10,15]),y1=1+i1/100,y2=1+i2/100,c1=+(100*(y1+y2)).toFixed(2),c2=+(100*y1*y2).toFixed(2);
 return{q:`Cash flows: −100 now, +${fa(c1)} in year 1, −${fa(c2)} in year 2. What are the IRRs?`,L:opts(`${i1} % and ${i2} %`,[`Only ${i1} %`,`Only ${i2} %`,'No IRR exists',`${i1+i2} % and ${i2-i1} %`],x=>x),
 e:`Sett y = 1 + IRR og gang med y²: −100y² + ${na(c1)}y − ${na(c2)} = 0. Røttene er y = ${rn(y1)} og y = ${rn(y2)}, altså ${i1} % og ${i2} %. Fortegnet skifter to ganger, så det blir to IRR-er. Da bør du bruke NPV.`,
 en:`With y = 1 + IRR: −100y² + ${fa(c1)}y − ${fa(c2)} = 0 gives y = ${y1} and y = ${y2}: ${i1} % and ${i2} %. Two sign changes, two IRRs.`}};
G.eac=()=>{const C=ri(2,20)*1000,n=ri(3,8),r=pk(RATES),A=af(r,n),v=C/A;
 return{q:`A machine costs ${fe(C)}, lasts ${n} years and has no salvage value. r = ${pc(r)}. Equivalent annual cost (EAC) ≈ ?`,L:opts(v,[C/n,C*r,v*(1+r)],x=>fe(x)),
 e:`Annuitetsfaktor ${n} år, ${pn(r)} = ${fn(A,4)}. EAC = ${fn(C)} / ${fn(A,4)} ≈ ${fn(v)}. ${fn(C/n)} er udiskontert.`,en:`EAC = cost / annuity factor = ${fe(C)} / ${fe(A,4)} ≈ ${fe(v)}.`}};
G.eac2=()=>{const r=pk([.06,.08,.1,.12]);let n1,n2,C1,C2,e1,e2;do{n1=ri(2,4);n2=n1+ri(1,2);C1=ri(4,12)*500;C2=rnd(C1*n2/n1*(ri(80,110)/100),500);e1=C1/af(r,n1);e2=C2/af(r,n2)}while(C2<=C1||Math.abs(e1-e2)<60);
 const best=e1<e2?'X':'Y',bv=Math.min(e1,e2),wv=Math.max(e1,e2),wo=best==='X'?'Y':'X';
 return{q:`Machine X costs ${fe(C1)} and lasts ${n1} years. Machine Y costs ${fe(C2)} and lasts ${n2} years. r = ${pc(r)}. Which is cheaper?`,
 L:opts(`${best}, EAA ≈ ${fe(bv)}`,[`${wo}, EAA ≈ ${fe(wv)}`,'X, lower price',`${C1/n1<C2/n2?'X':'Y'}, ${fe(Math.min(C1/n1,C2/n2))} per year`,`${best}, EAA ≈ ${fe(bv*1.1)}`],x=>x),
 e:`Ekvivalent årlig kostnad: X = ${fn(C1)} / ${fn(af(r,n1),3)} ≈ ${fn(e1)}. Y = ${fn(C2)} / ${fn(af(r,n2),3)} ≈ ${fn(e2)}. ${best} er billigst per år. Å dele på antall år uten å diskontere er feil.`,
 en:`EAA: X ≈ ${fe(e1)}, Y ≈ ${fe(e2)}. ${best} is cheaper per year.`}};
G.payback=()=>{const n=ri(3,5),cf=[];for(let i=0;i<n;i++)cf.push(ri(2,10)*50);const k=ri(2,n),cum=cf.slice(0,k-1).reduce((a,b)=>a+b,0),fr=ri(2,8)/10,I=cum+rnd(fr*cf[k-1],10),rem=I-cum,v=k-1+rem/cf[k-1],avg=cf.reduce((a,b)=>a+b)/n;
 return{q:`Invest ${fe(I)}. Cash flows ${cf.join(', ')} at the end of years 1–${n}. Payback period (not discounted)?`,L:opts(v,[k,k-1+rem/(cf[k-2]||cf[k]||cf[0]),I/avg],x=>fe(x,2)+' years'),
 e:`Etter år ${k-1}: ${fn(cum)} tilbake, ${fn(rem)} igjen. ${fn(rem)} / ${cf[k-1]} = ${fn(rem/cf[k-1],2)} av år ${k}. Payback = ${fn(v,2)} år. Del på kontantstrømmen i det året pengene kommer tilbake.`,
 en:`After year ${k-1}, ${fe(rem)} is left. ${fe(rem)} / ${cf[k-1]} = ${fe(rem/cf[k-1],2)} of year ${k}. Payback = ${fe(v,2)} years.`}};
G.dpay=()=>{const r=pk([.06,.08,.1,.12]),CF=ri(3,10)*100,I=rnd(CF*ri(15,35)/10,100);let cum=0,t=0,d;while(true){t++;d=CF/(1+r)**t;if(cum+d>=I)break;cum+=d;if(t>30)break}const v=t-1+(I-cum)/d,sp=I/CF;
 return{q:`Investment ${fe(I)}, then ${fe(CF)} per year. r = ${pc(r)}. Discounted payback period ≈ ?`,L:opts(v,[sp,t,t-1+(I-cum)/CF],x=>fe(x,2)+' years'),
 e:`Diskonter hvert år: ${Array.from({length:t},(_,j)=>fn(CF/(1+r)**(j+1),1)).join(', ')}. Etter år ${t-1} er ${fn(cum,1)} tilbake, ${fn(I-cum,1)} igjen. ${fn(I-cum,1)} / ${fn(d,1)} = ${fn((I-cum)/d,2)}. Diskontert payback ≈ ${fn(v,2)} år. ${fn(sp,2)} er vanlig payback uten diskontering.`,
 en:`Cumulate the discounted cash flows: after year ${t-1}, ${fe(I-cum,1)} is left, which is ${fe((I-cum)/d,2)} of year ${t}. Discounted payback ≈ ${fe(v,2)} years.`}};
G.tax=()=>{const E=ri(10,60)*10,D=ri(2,8)*10,t=pk([.22,.25,.28]),v=E-t*(E-D);
 return{q:`EBITDA ${E}, depreciation ${D}, tax rate ${pc(t)}. After-tax operating cash flow = ?`,L:opts(v,[E*(1-t),(E-D)*(1-t),E-t*D],x=>fa(+x.toFixed(1))),
 e:`Skatt = ${rn(t)} · (${E} − ${D}) = ${na(+(t*(E-D)).toFixed(1))}. Kontantstrøm = ${E} − ${na(+(t*(E-D)).toFixed(1))} = ${na(+v.toFixed(1))}. Avskrivning er ingen utbetaling, men gir skattefradrag.`,
 en:`Cash flow = EBITDA − tax × (EBITDA − depreciation) = ${E} − ${t} × ${E-D} = ${fa(+v.toFixed(1))}.`}};
G.pi=()=>{const I=ri(2,10)*100,PV=rnd(I*ri(70,170)/100,10),v=PV/I;
 return{q:`Investment ${fe(I)}. Present value of all future inflows ${fe(PV)}. Profitability index = ?`,L:opts(v,[(PV-I)/I,I/PV,v+.1],x=>fe(x,2)),
 e:`PI = PV av innbetalinger / investering = ${fn(PV)} / ${fn(I)} = ${fn(v,2)}. ${v>1?'Over 1, så NPV er positiv.':v<1?'Under 1, så NPV er negativ.':'Lik 1, så NPV er null.'}`,en:`PI = ${fe(PV)} / ${fe(I)} = ${fe(v,2)}.`}};
/* ---- kap. 6 ---- */
const cpifP=()=>{const TC=ri(2,20)*100,TF=rnd(TC*pk([.08,.1,.12]),2),s=pk([.2,.25,.3,.4]),mn=rnd(TF*pk([.4,.5]),1),mx=rnd(TF*pk([1.5,1.6]),1);return{TC,TF,s,mn,mx}};
const sh=s=>`${Math.round((1-s)*100)}/${Math.round(s*100)}`;
G.cpif=()=>{const{TC,TF,s,mn,mx}=cpifP(),sc=pk(['over','under','floor','cap']);let AC;
 const dMax=(mx-TF)/s,dMin=(TF-mn)/s;
 if(sc==='over')AC=TC+rnd(dMin*ri(2,8)/10,10);else if(sc==='under')AC=TC-rnd(dMax*ri(2,8)/10,10);else if(sc==='floor')AC=TC+rnd(dMin*ri(12,20)/10,10);else AC=TC-rnd(dMax*ri(12,20)/10,10);
 if(AC===TC)AC+=10;
 const raw=TF-s*(AC-TC),fee=Math.min(mx,Math.max(mn,raw)),askP=Math.random()<.5,v=askP?AC+fee:fee,cl=x=>Math.min(mx,Math.max(mn,x));
 const tr=askP?[AC+raw,AC+cl(TF-(1-s)*(AC-TC)),TC+TF,AC+TF]:[raw,cl(TF-(1-s)*(AC-TC)),cl(TF+s*(AC-TC)),TF];
 return{q:`CPIF: target cost ${fe(TC)}, target fee ${TF}, share ${sh(s)} (client/contractor), min fee ${mn}, max fee ${mx}. Actual cost ${fe(AC)}. ${askP?'Price paid by the client':'Fee'}?`,L:opts(v,tr,x=>fa(+x.toFixed(2))),
 e:`Honorar = ${TF} − ${rn(s)} · (${fn(AC)} − ${fn(TC)}) = ${na(+raw.toFixed(2))}${raw!==fee?`, men ${raw>mx?'taket':'gulvet'} er ${fee}`:`, innenfor ${mn}–${mx}`}.${askP?` Pris = ${fn(AC)} + ${na(fee)} = ${na(AC+fee)}.`:''} Entreprenøren tar ${Math.round(s*100)} % av avviket, kunden ${Math.round((1-s)*100)} %.`,
 en:`Fee = TF − s × (AC − TC) = ${fa(+raw.toFixed(2))}${raw!==fee?`, limited to ${fee}`:''}.${askP?` Price = AC + fee = ${fa(AC+fee)}.`:''}`}};
G.cpifLim=()=>{const{TC,TF,s,mn,mx}=cpifP(),min=Math.random()<.5,v=min?TC+(TF-mn)/s:TC-(mx-TF)/s,d=min?TF-mn:mx-TF,sg=min?1:-1;
 return{q:`CPIF: target cost ${fe(TC)}, target fee ${TF}, share ${sh(s)} (client/contractor), min fee ${mn}, max fee ${mx}. At what actual cost is the ${min?'minimum':'maximum'} fee reached?`,L:opts(v,[TC+sg*d/(1-s),TC+sg*d,TC+sg*(min?mn:mx)/s],x=>fa(+x.toFixed(2))),
 e:`${TF} − ${rn(s)} · (AC − ${fn(TC)}) = ${min?mn:mx} gir AC − ${fn(TC)} = ${min?'':'−'}${na(+(d/s).toFixed(2))}, altså AC = ${na(+v.toFixed(2))}. ${min?'Over dette får entreprenøren fast minimumshonorar.':'Under dette gir mer innsparing ikke høyere honorar.'}`,
 en:`Set the fee formula equal to the ${min?'minimum':'maximum'} fee: AC = TC ${min?'+':'−'} ${fa(d)}/${s} = ${fa(+v.toFixed(2))}.`}};
const fpiP=()=>{const TC=ri(2,30)*500,TF=rnd(TC*pk([.08,.1,.12,.15]),10),s=pk([.2,.25,.3,.4]),TP=TC+TF,top=TC+TF/s,PC=TP+Math.max(10,rnd((top-TP)*ri(3,8)/10,10)),PTA=TC+(PC-TP)/(1-s);return{TC,TF,s,PC,TP,PTA}};
G.pta=()=>{const{TC,TF,s,PC,TP,PTA}=fpiP();
 return{q:`FPI: target cost ${fe(TC)}, target fee ${fe(TF)}, ceiling price ${fe(PC)}, share ${sh(s)} (client/contractor). Point of total assumption (PTA)?`,L:opts(PTA,[TC+(PC-TP)/s,PC-TF,PC],x=>fe(x)),
 e:`PTA = (PC − målpris) / kundens andel + TC = (${fn(PC)} − ${fn(TP)}) / ${rn(1-s)} + ${fn(TC)} ≈ ${fn(PTA)}. Fella ${fn(TC+(PC-TP)/s)} deler på entreprenørens andel.`,
 en:`PTA = (PC − target price) / client share + TC = (${fe(PC)} − ${fe(TP)}) / ${1-s} + ${fe(TC)} ≈ ${fe(PTA)}.`}};
G.ptaFee=()=>{const{TC,TF,s,PC,TP,PTA}=fpiP(),v=PC-PTA;
 return{q:`FPI: target cost ${fe(TC)}, target fee ${fe(TF)}, share ${sh(s)} (client/contractor), ceiling ${fe(PC)}. Fee at the point of total assumption?`,L:opts(v,[TF,PC-TP,TF*s],x=>fe(x)),
 e:`PTA = (${fn(PC)} − ${fn(TP)}) / ${rn(1-s)} + ${fn(TC)} ≈ ${na(+PTA.toFixed(1))}. Honorar ved PTA = pristak − PTA = ${fn(PC)} − ${na(+PTA.toFixed(1))} ≈ ${fn(v)}.`,en:`Fee at PTA = PC − PTA = ${fe(PC)} − ${fe(PTA,1)} ≈ ${fe(v)}.`}};
G.fpi=()=>{const{TC,TF,s,PC,TP,PTA}=fpiP(),sc=pk(['under','mid','over']);let AC=sc==='under'?TC-rnd(TC*ri(2,8)/100,10):sc==='mid'?rnd(TC+(PTA-TC)*ri(2,8)/10,10):rnd(PTA+Math.max(20,(PTA-TC)*ri(2,6)/10),10);if(AC===TC)AC+=10;if(sc==='mid'&&AC>=PTA)AC=TC+10;
 const lin=TF-s*(AC-TC),fee=AC<=PTA?lin:PC-AC,askPr=Math.random()<.5,v=askPr?AC+fee:fee;
 const tr=askPr?[AC+lin,PC,AC+TF-(1-s)*(AC-TC),AC+TF]:[lin,TF,TF-(1-s)*(AC-TC),PC-TC];
 return{q:`FPI: target cost ${fe(TC)}, target fee ${fe(TF)}, ceiling price ${fe(PC)}, share ${sh(s)} (client/contractor). Actual cost ${fe(AC)}. ${askPr?'Price paid by the client':"The contractor's profit (fee)"}?`,L:opts(v,tr,x=>fa(+x.toFixed(1))),
 e:`PTA = (${fn(PC)} − ${fn(TP)}) / ${rn(1-s)} + ${fn(TC)} ≈ ${na(+PTA.toFixed(1))}. ${AC<=PTA?`${fn(AC)} er under PTA, så honorar = ${fn(TF)} − ${rn(s)} · (${fn(AC)} − ${fn(TC)}) = ${na(+lin.toFixed(1))}.${askPr?` Pris = ${fn(AC)} + ${na(+lin.toFixed(1))} = ${na(+(AC+lin).toFixed(1))}.`:''}`:`${fn(AC)} er over PTA, så prisen er låst på taket ${fn(PC)}. ${askPr?'':`Fortjeneste = ${fn(PC)} − ${fn(AC)} = ${fn(fee)}.`}`}`,
 en:`PTA ≈ ${fe(PTA,1)}. ${AC<=PTA?`Below PTA the normal sharing applies: fee = ${fa(+lin.toFixed(1))}.`:`Above PTA the price is locked at the ceiling ${fe(PC)}.`}${askPr?` Price = ${fa(+(AC+fee).toFixed(1))}.`:` Fee = ${fa(+fee.toFixed(1))}.`}`}};
G.cppc=()=>{const p=pk([.05,.08,.1,.12,.15]),C1=ri(4,20)*100,C2=C1+ri(1,8)*50,v=p*(C2-C1);
 return{q:`Cost plus percentage of cost, fee ${pc(p)}. Cost rises from ${fe(C1)} to ${fe(C2)}. By how much does the contractor's fee increase?`,L:opts(v,[0,C2-C1,p*C2],x=>fa(+x.toFixed(1))),
 e:`Honorar ${pn(p)} av ${fn(C1)} = ${na(p*C1)}, av ${fn(C2)} = ${na(p*C2)}. Økning ${na(+v.toFixed(1))}. Jo dyrere, jo mer tjener entreprenøren: dårlig insentiv.`,en:`The fee rises by ${pc(p)} × ${C2-C1} = ${fa(+v.toFixed(1))}. Higher cost means higher fee.`}};
/* ---- kap. 7 ---- */
G.isoI=()=>{let p1,I1,p2,v;do{p1=ri(1,5)/10;I1=ri(2,9)/10;p2=ri(2,9)/10;v=p1*I1/p2}while(p2===p1||v>1||Math.abs(v*100-Math.round(v*100))>1e-9);
 const f=x=>String(+x.toFixed(3));
 return{q:`Risk 1: probability ${p1}, impact ${I1}. Risk 2 has probability ${p2}. What impact gives the same risk exposure?`,L:opts(v,[I1*p2/p1,p1*I1,I1],f),
 e:`RE = ${rn(p1)} · ${rn(I1)} = ${rn(p1*I1)}. Samme RE: I = ${rn(p1*I1)} / ${rn(p2)} = ${rn(v)}.`,en:`RE = ${p1} × ${I1} = ${+(p1*I1).toFixed(3)}. Same RE: I = RE / ${p2} = ${f(v)}.`}};
G.mitig=()=>{const p1=pk([.1,.15,.2,.25,.3,.4]),L=ri(1,10)*100000,p2=+(p1*pk([.2,.25,.5])).toFixed(3),sav=(p1-p2)*L,C=rnd(sav*ri(60,140)/100,5000),net=sav-C;if(net===0)return G.mitig();
 const t=x=>net>0?`Yes, net expected gain of ${fe(x)}`:`No, net expected loss of ${fe(x)}`,o=x=>net>0?`No, net expected loss of ${fe(x)}`:`Yes, net expected gain of ${fe(x)}`;
 return{q:`Risk: ${pc(p1)} chance of a ${fe(L)} loss. Mitigation costs ${fe(C)} and cuts the probability to ${pc(p2)}. Should you mitigate?`,L:opts(t(Math.abs(net)),[o(Math.abs(net)),`Yes, net expected gain of ${fe(sav)}`,o(Math.abs(C-p2*L)),`No, net expected loss of ${fe(C)}`],x=>x),
 e:`Forventet tap før: ${rn(p1)} · ${fn(L)} = ${fn(p1*L)}. Etter: ${rn(p2)} · ${fn(L)} = ${fn(p2*L)}. Sparer ${fn(sav)}, tiltaket koster ${fn(C)}: netto ${net>0?'gevinst':'tap'} ${fn(Math.abs(net))}.`,
 en:`Expected loss falls by ${fe(sav)}. The measure costs ${fe(C)}, so the net is ${net>0?'a gain':'a loss'} of ${fe(Math.abs(net))}.`}};
G.cut=()=>{let p,I;do{p=ri(2,9)/10;I=ri(2,9)/10}while(p===I);const a=+(p*(I-.1)).toFixed(3),b=+((p-.1)*I).toFixed(3),ci=a<b;
 const L=opts(ci?`Cut impact: RE becomes ${a}`:`Cut probability: RE becomes ${b}`,[ci?`Cut probability: RE becomes ${b}`:`Cut impact: RE becomes ${a}`,ci?`Cut impact: RE becomes ${b}`:`Cut probability: RE becomes ${a}`,ci?`Cut probability: RE becomes ${a}`:`Cut impact: RE becomes ${b}`],x=>x);
 return{q:`p = ${p} and I = ${I}. It costs the same to cut p by 0.1 or I by 0.1. Which gives the larger drop in risk exposure?`,L,
 e:`Kutt I: ${rn(p)} · ${rn(I-.1)} = ${rn(a)}. Kutt p: ${rn(p-.1)} · ${rn(I)} = ${rn(b)}. Kutt den variabelen som ganges med det største tallet: ${ci?'p er størst, så kutt I':'I er størst, så kutt p'}.`,
 en:`Cutting I gives ${a}, cutting p gives ${b}. Cut the variable that is multiplied by the larger number.`}};
G.netEV=()=>{const p=ri(1,6)/10,L=ri(1,10)*50000,q=ri(1,8)/10,Gn=ri(1,10)*25000,v=-p*L+q*Gn;
 return{q:`Threat: p = ${p}, loss ${fe(L)}. Opportunity: p = ${q}, gain ${fe(Gn)}. Net expected value of the two together?`,L:opts(v,[-p*L-q*Gn,-p*L,-L+Gn],x=>fe(x)),
 e:`Trussel: −${rn(p)} · ${fn(L)} = −${fn(p*L)}. Mulighet: ${rn(q)} · ${fn(Gn)} = ${fn(q*Gn)}. Sum ${fn(v)}. Muligheter teller positivt.`,en:`Threat −${fe(p*L)}, opportunity +${fe(q*Gn)}: net ${fe(v)}.`}};
G.insure=()=>{const p=pk([.05,.1,.15,.2,.25]),L=ri(1,10)*50000,EL=p*L;let Pr=rnd(EL*ri(60,140)/100,1000);if(Pr===EL)Pr+=2000;const ins=Pr<EL;
 const c=ins?`insure: expected loss ${fe(EL)} is above the premium`:`not insure: expected loss ${fe(EL)} is below the premium`;
 return{q:`Insurance costs ${fe(Pr)}. Without it there is a ${pc(p)} chance of a ${fe(L)} loss. A risk-neutral manager should`,L:opts(c,[ins?`not insure: expected loss ${fe(EL)} is below the premium`:`insure: expected loss ${fe(EL)} is above the premium`,`insure: ${fe(Pr)} is below ${fe(L)}`,'not insure: the loss is unlikely'],x=>x),
 e:`Forventet tap = ${rn(p)} · ${fn(L)} = ${fn(EL)}. Premien er ${fn(Pr)}. Risikonøytral: ${ins?'premien er lavere enn forventet tap, så forsikre':'premien er høyere enn forventet tap, så ikke forsikre'}. Begrunnelsen må være forventningsverdien.`,
 en:`Expected loss = ${fe(EL)}, premium ${fe(Pr)}. A risk-neutral manager compares these two.`}};
G.maxRE=()=>{let R;do{R=['A','B','C'].map(n=>{const p=ri(1,9)/10,I=ri(1,9)/10;return{n,p,I,re:+(p*I).toFixed(2)}})}while(new Set(R.map(x=>x.re)).size<3);const b=R.slice().sort((x,y)=>y.re-x.re)[0];
 return{q:`Risk A: p ${R[0].p}, I ${R[0].I}. Risk B: p ${R[1].p}, I ${R[1].I}. Risk C: p ${R[2].p}, I ${R[2].I}. Highest risk exposure?`,L:opts(`${b.n} (${b.re.toFixed(2)})`,R.filter(x=>x!==b).map(x=>`${x.n} (${x.re.toFixed(2)})`).concat(['All three are equal']),x=>x),
 e:`RE = p · I. ${R.map(x=>`${x.n} = ${fn(x.re,2)}`).join(', ')}. ${b.n} har høyest eksponering.`,en:`RE = p × I: ${R.map(x=>`${x.n} = ${x.re.toFixed(2)}`).join(', ')}.`}};
/* ---- kap. 9 ---- */
function cpm(acts){const m={};acts.forEach(a=>{const es=Math.max(0,...a.p.map(p=>m[p].ef));m[a.id]={...a,es,ef:es+a.d}});const dur=Math.max(...acts.map(a=>m[a.id].ef));
 acts.slice().reverse().forEach(a=>{const sc=acts.filter(b=>b.p.includes(a.id));const lf=sc.length?Math.min(...sc.map(b=>m[b.id].ls)):dur;m[a.id].lf=lf;m[a.id].ls=lf-a.d;m[a.id].fl=lf-m[a.id].ef});return{m,dur}}
const SHAPES=[[['A',[]],['B',['A']],['C',['A']],['D',['B','C']]],[['A',[]],['B',['A']],['C',['A']],['D',['C']],['E',['B','D']]],[['A',[]],['B',['A']],['C',['A']],['D',['B']],['E',['C']],['F',['D','E']]],[['A',[]],['B',[]],['C',['A']],['D',['A','B']],['E',['C','D']]]];
const desc=acts=>acts.map((a,i)=>`${a.id}(${a.d})${a.p.length?` after ${a.p.join(' and ')}`:i===0?' starts':' also starts'}`).join('. ');
G.net=()=>{let acts,x,nc;for(let k=0;k<50;k++){acts=pk(SHAPES).map(([id,p])=>({id,p,d:ri(2,9)}));x=cpm(acts);nc=acts.filter(a=>x.m[a.id].fl>0);if(nc.length)break}
 const kind=pk(['dur','float','delay']),a=pk(nc),fl=x.m[a.id].fl,crit=acts.filter(b=>x.m[b.id].fl===0).map(b=>b.id).join('–'),fw=acts.map(b=>`${b.id} ${x.m[b.id].es}–${x.m[b.id].ef}`).join(', ');
 if(kind==='dur'){const sum=acts.reduce((s,b)=>s+b.d,0);return{q:`${desc(acts)}. Project duration?`,L:opts(x.dur,[sum,x.dur-fl,x.dur+Math.max(1,fl)],x=>String(Math.round(x))),
  e:`Forlengs: ${fw}. Varighet ${x.dur}. Kritisk linje ${crit}. Velg alltid den forgjengeren som blir ferdig sist.`,en:`Forward pass: ${fw}. Duration ${x.dur}, critical path ${crit}.`}}
 if(kind==='float'){const succ=acts.filter(b=>b.p.includes(a.id));return{q:`${desc(acts)}. Total float of ${a.id}?`,L:opts(fl,[0,a.d,fl+1,fl+2,fl-1>0?fl-1:null],x=>String(Math.round(x))),
  e:`Forlengs: ${fw}. ${a.id} er ferdig tidligst ${x.m[a.id].ef}, men må være ferdig senest ${x.m[a.id].lf}${succ.length?` (seneste start for ${succ.map(b=>b.id).join('/')})`:''}. Slakk = ${x.m[a.id].lf} − ${x.m[a.id].ef} = ${fl}.`,
  en:`EF of ${a.id} is ${x.m[a.id].ef} and LF is ${x.m[a.id].lf}, so the float is ${fl}.`}}
 const d=fl+ri(1,3),nd=x.dur+d-fl;return{q:`${desc(acts)}. ${a.id} is delayed by ${d}. New project duration?`,L:opts(nd,[x.dur+d,x.dur,x.dur+fl],x=>String(Math.round(x))),
  e:`Forlengs: ${fw}. ${a.id} har ${fl} i slakk. Forsinkelsen er ${d}, så slakken tar ${fl} og prosjektet blir ${d} − ${fl} = ${d-fl} senere: ${nd}.`,en:`${a.id} has ${fl} float. A delay of ${d} uses the float and adds ${d-fl}: ${nd}.`}};
G.lagSS=()=>{const dA=ri(3,8),L=ri(1,dA-1),dB=ri(2,6),dC=ri(2,5),dD=ri(1,4),cE=L+dB+dC,v=Math.max(dA,cE)+dD;
 return{q:`A(${dA}). B(${dB}) starts ${L} after A starts (start-to-start, lag ${L}). C(${dC}) after B. D(${dD}) after A and C. Project duration?`,L:opts(v,[Math.max(dA,dA+L+dB+dC)+dD,Math.max(dA,dB+dC)+dD,dA+dB+dC+dD],x=>String(Math.round(x))),
 e:`A 0–${dA}. B ${L}–${L+dB}. C ${L+dB}–${cE}. D starter ${Math.max(dA,cE)} (venter på ${cE>=dA?'C':'A'}), slutter ${v}. Start-til-start: B venter på at A STARTER, ikke på at A blir ferdig.`,
 en:`B starts ${L} after A starts. C ends at ${cE}, D starts at ${Math.max(dA,cE)} and ends at ${v}.`}};
G.lagFS=()=>{const dA=ri(2,6),L=ri(1,4),dB=ri(2,6),dC=ri(2,8),dD=ri(1,4),v=dA+Math.max(L+dB,dC)+dD;
 return{q:`A(${dA}) starts. B(${dB}) after A with a finish-to-start lag of ${L}. C(${dC}) after A. D(${dD}) after B and C. Duration?`,L:opts(v,[dA+Math.max(dB,dC)+dD,dA+L+Math.max(dB,dC)+dD,dA+L+dB+dC+dD],x=>String(Math.round(x))),
 e:`A 0–${dA}. B starter ${dA} + ${L} = ${dA+L}, slutter ${dA+L+dB}. C ${dA}–${dA+dC}. D starter ${dA+Math.max(L+dB,dC)}, slutter ${v}. Etterslepet gjelder bare B.`,en:`B starts at ${dA+L} because of the lag. D starts when both B and C are finished, at ${dA+Math.max(L+dB,dC)}, and ends at ${v}.`}};
const pert3=()=>{let a,m,b;do{a=ri(1,10);m=a+ri(1,6);b=m+ri(2,14)}while((a+4*m+b)%6);return{a,m,b,te:(a+4*m+b)/6,sd:(b-a)/6}};
G.pert=()=>{const{a,m,b,te}=pert3();return{q:`Optimistic ${a}, most likely ${m}, pessimistic ${b} days. PERT expected duration?`,L:opts(te,[(a+m+b)/3,m,(a+2*m+b)/4],x=>fe(+x.toFixed(2),au(+x.toFixed(2)))),
 e:`(${a} + 4 · ${m} + ${b}) / 6 = ${a+4*m+b} / 6 = ${na(te)}. Den mest sannsynlige verdien teller fire ganger.`,en:`(a + 4m + b)/6 = ${a+4*m+b}/6 = ${fa(te)}.`}};
G.pertSD=()=>{let o;do{o=pert3()}while((o.b-o.a)%6||o.b-o.a<12);const{a,m,b,te,sd}=o;
 return{q:`PERT estimates (a, m, b) = (${a}, ${m}, ${b}). Expected time and standard deviation?`,L:opts(`${fa(te)} and ${fa(sd)}`,[`${fa(te)} and ${fa(sd*sd)}`,`${fa(+((a+m+b)/3).toFixed(2))} and ${fa(sd)}`,`${m} and ${fa(sd)}`,`${fa(te+1)} and ${fa(sd)}`],x=>x),
 e:`tₑ = (${a} + ${4*m} + ${b}) / 6 = ${na(te)}. σ = (b − a) / 6 = ${b-a} / 6 = ${na(sd)}. ${na(sd*sd)} er variansen, ikke standardavviket.`,en:`tₑ = ${fa(te)}, σ = (b − a)/6 = ${fa(sd)}.`}};
G.prob=()=>{const mu=ri(20,80),sd=ri(2,8),z=pk([-2,-1,0,1,2]),T=mu+z*sd,P={'-2':'2 %','-1':'16 %','0':'50 %','1':'84 %','2':'98 %'},c=P[z];
 return{q:`The critical path has expected duration ${mu} days and standard deviation ${sd} days. Probability of finishing within ${T} days ≈ ?`,L:opts(c,shuf(['2 %','16 %','50 %','68 %','84 %','98 %'].filter(x=>x!==c)),x=>x),
 e:`z = (${T} − ${mu}) / ${sd} = ${fe(z)}. P(Z ≤ ${fe(z)}) ≈ ${c}. Husk: z = 0 gir 50 %, z = 1 gir 84 %, z = 2 gir 98 %.`,en:`z = (${T} − ${mu}) / ${sd} = ${fe(z)}, so P ≈ ${c}.`}};
G.pathSD=()=>{const x1=pert3(),x2=pert3(),v=Math.sqrt(x1.sd**2+x2.sd**2);
 return{q:`A path has two activities with PERT estimates (a, m, b) = (${x1.a}, ${x1.m}, ${x1.b}) and (${x2.a}, ${x2.m}, ${x2.b}). Standard deviation of the path ≈ ?`,L:opts(v,[x1.sd+x2.sd,x1.sd**2+x2.sd**2,(x1.sd+x2.sd)/2],x=>fe(x,2)),
 e:`σ₁ = ${x1.b-x1.a}/6 = ${fn(x1.sd,3)}, σ₂ = ${x2.b-x2.a}/6 = ${fn(x2.sd,3)}. σ² = ${fn(x1.sd**2,3)} + ${fn(x2.sd**2,3)} = ${fn(x1.sd**2+x2.sd**2,3)}. σ = √${fn(x1.sd**2+x2.sd**2,3)} ≈ ${fn(v,2)}. Legg sammen variansene, ikke standardavvikene.`,
 en:`Add the variances, then take the square root: √(${fe(x1.sd**2,3)} + ${fe(x2.sd**2,3)}) ≈ ${fe(v,2)}.`}};
G.slope=()=>{const Tn=ri(4,12),Tc=Tn-ri(1,Math.min(4,Tn-2)),Cn=ri(2,20)*500,k=ri(1,8)*(pk([50,100,250])),Cc=Cn+k*(Tn-Tc),v=k,u=pk(['day','week']);
 return{q:`Normal: ${Tn} ${u}s at cost ${fe(Cn)}. Crash: ${Tc} ${u}s at cost ${fe(Cc)}. Crash cost slope per ${u} = ?`,L:opts(v,[Cc-Cn,Cc/Tc,(Cc-Cn)/Tn],x=>fe(x,au(x)>1?1:au(x))),
 e:`(${fn(Cc)} − ${fn(Cn)}) / (${Tn} − ${Tc}) = ${fn(Cc-Cn)} / ${Tn-Tc} = ${fn(v)} per ${u==='day'?'dag':'uke'}.`,en:`Slope = Δcost / Δtime = ${fe(Cc-Cn)} / ${Tn-Tc} = ${fe(v)} per ${u}.`}};
G.crash=()=>{for(let t=0;t<200;t++){const dA=ri(3,7),dB=ri(3,7),dC=ri(3,7),dD=ri(3,7),L1=dA+dB,L2=dC+dD;if(L1<=L2||L1-L2>3)continue;const k=ri(1,3),T=L1-k;if(T<L1-4)continue;
  const un=pk([1,100]),[cA,cB,cC,cD]=shuf([1,2,3,4,5,6]).slice(0,4).map(x=>x*un);let best=1e9,b1=1e9;
  for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){if(L1-a-b>T)continue;const p1=a*cA+b*cB;b1=Math.min(b1,p1);for(let cc=0;cc<=2;cc++)for(let d=0;d<=2;d++){if(L2-cc-d>T)continue;best=Math.min(best,p1+cc*cC+d*cD)}}
  if(best>=1e9||best===b1)continue;
  return{q:`Two parallel paths: A(${dA})–B(${dB}) = ${L1} weeks and C(${dC})–D(${dD}) = ${L2} weeks. Crash cost per week: A ${cA}, B ${cB}, C ${cC}, D ${cD} (each can be cut at most 2 weeks). Cheapest way to cut the project to ${T} weeks costs`,L:opts(best,[b1,best+Math.min(cA,cB),best-Math.min(cC,cD)],x=>fe(x)),
  e:`A–B må ned ${k} uke${k>1?'r':''}: billigst ${b1}. Når A–B kommer ned til ${L2} uker, blir C–D også kritisk og må kuttes ${L2>T?L2-T:0} uke${L2-T===1?'':'r'}. Billigste kombinasjon totalt: ${best}. Kutt alltid den billigste kritiske aktiviteten, og kutt begge veiene når de er like lange.`,
  en:`Path A–B must lose ${k} week(s) (cheapest ${b1}). C–D must also get down to ${T} weeks. Cheapest total: ${best}.`}}
 return G.slope()};
/* ---- kap. 10 ---- */
const evP=()=>{let BAC,S,Pv,A;do{BAC=ri(5,40)*100;S=rnd(BAC*ri(30,70)/100,10);Pv=rnd(S*ri(70,125)/100,10);A=rnd(Pv*ri(78,130)/100,10)}while(Pv>=BAC||A===Pv||Pv===S);return{BAC,S,P:Pv,A,CPI:Pv/A,SPI:Pv/S}};
G.evStat=()=>{const{S,P,A}=evP(),st=(P<S?'Behind schedule':'Ahead of schedule')+(P<A?' and over budget':' and under budget');
 const all=['Behind schedule and over budget','Behind schedule and under budget','Ahead of schedule and over budget','Ahead of schedule and under budget'];
 return{q:`BCWS ${fe(S)}, BCWP ${fe(P)}, ACWP ${fe(A)}. Which is true?`,L:opts(st,shuf(all.filter(x=>x!==st)),x=>x),
 e:`SPI = BCWP/BCWS = ${fn(P)}/${fn(S)} = ${fn(P/S,2)} (${P<S?'bak':'foran'} skjema). CPI = BCWP/ACWP = ${fn(P)}/${fn(A)} = ${fn(P/A,2)} (${P<A?'over':'under'} budsjett).`,en:`SPI = ${fe(P/S,2)}, CPI = ${fe(P/A,2)}. Below 1 is bad.`}};
G.eacS=()=>{const{BAC,P,A,S,CPI}=evP(),v=BAC/CPI;
 return{q:`BCWS ${fe(S)}, BCWP ${fe(P)}, ACWP ${fe(A)}, BAC ${fe(BAC)}. Systematic deviation. EAC ≈ ?`,L:opts(v,[A+BAC-P,BAC*CPI,BAC*S/P],x=>fe(x)),
 e:`CPI = ${fn(P)}/${fn(A)} = ${fn(CPI,3)}. Vedvarende avvik: EAC = BAC/CPI = ${fn(BAC)}/${fn(CPI,3)} ≈ ${fn(v)}.`,en:`CPI = ${fe(CPI,3)}. Systematic: EAC = BAC/CPI ≈ ${fe(v)}.`}};
G.eacO=()=>{const{BAC,P,A,CPI}=evP(),v=A+BAC-P;
 return{q:`BAC ${fe(BAC)}, BCWP ${fe(P)}, ACWP ${fe(A)}. The deviation was a one-off. EAC = ?`,L:opts(v,[BAC/CPI,BAC,A+BAC],x=>fe(x)),
 e:`Engangsavvik: EAC = ACWP + (BAC − BCWP) = ${fn(A)} + ${fn(BAC-P)} = ${fn(v)}. ${fn(BAC/CPI)} er formelen for vedvarende avvik (BAC/CPI).`,en:`One-off: EAC = ACWP + (BAC − BCWP) = ${fe(v)}.`}};
G.vac=()=>{const{BAC,P,A,CPI}=evP(),E=BAC/CPI,v=BAC-E;
 return{q:`BAC ${fe(BAC)}, BCWP ${fe(P)}, ACWP ${fe(A)}, and the deviation is systematic. Variance at completion (VAC) = ?`,L:opts(v,[P-A,BAC-(A+BAC-P),-v],x=>fe(x)),
 e:`CPI = ${fn(P)}/${fn(A)} = ${fn(CPI,3)}. EAC = ${fn(BAC)}/${fn(CPI,3)} ≈ ${fn(E)}. VAC = BAC − EAC = ${fn(BAC)} − ${fn(E)} ≈ ${fn(v)}.`,en:`EAC = BAC/CPI ≈ ${fe(E)}, VAC = BAC − EAC ≈ ${fe(v)}.`}};
G.dur=()=>{const T=ri(8,40),spi=pk([.75,.8,.85,.9,1.1,1.25]),v=T/spi;
 return{q:`Planned duration ${T} weeks. SPI stays at ${spi} for the whole project. Forecast duration ≈ ?`,L:opts(v,[T*spi,T,T+(1-spi)*T*2],x=>fe(x,1)+' weeks'),
 e:`Varighet ≈ planlagt varighet / SPI = ${T}/${rn(spi)} ≈ ${fn(v,1)} uker.`,en:`Duration ≈ planned / SPI = ${T}/${spi} ≈ ${fe(v,1)} weeks.`}};
G.cvsv=()=>{let B,d,p,A;do{B=ri(4,30)*20;d=ri(2,8)*10;p=ri(2,9)*10;A=rnd(B*d/100*ri(80,130)/100,5)}while(d===p||A===B*d/100);const P=B*d/100,S=B*p/100,cv=P-A,sv=P-S,f=x=>(x>0?'':'')+fe(x);
 return{q:`An activity has budget ${B}. It is ${d} % complete but was planned to be ${p} % complete. Actual cost ${A}. CV and SV?`,L:opts(`CV ${f(cv)}, SV ${f(sv)}`,[`CV ${f(-cv)}, SV ${f(-sv)}`,`CV ${f(sv)}, SV ${f(cv)}`,`CV ${f(cv)}, SV ${f(-sv)}`,`CV ${f(-cv)}, SV ${f(sv)}`],x=>x),
 e:`BCWP = ${d} % · ${B} = ${fn(P)}. BCWS = ${p} % · ${B} = ${fn(S)}. ACWP = ${A}. CV = ${fn(P)} − ${A} = ${fn(cv)}. SV = ${fn(P)} − ${fn(S)} = ${fn(sv)}.`,en:`BCWP = ${fe(P)}, BCWS = ${fe(S)}. CV = BCWP − ACWP = ${fe(cv)}, SV = BCWP − BCWS = ${fe(sv)}.`}};
G.cpiPct=()=>{const BAC=ri(3,20)*100,pct=ri(2,8)/10,P=BAC*pct,A=rnd(P*ri(70,130)/100,10),v=P/A;if(A===P)return G.cpiPct();
 return{q:`BAC ${fe(BAC)}. The work is ${Math.round(pct*100)} % complete. ACWP ${fe(A)}. CPI = ?`,L:opts(v,[A/P,pct,P/BAC*A/BAC],x=>fe(x,2)),
 e:`BCWP = ${rn(pct)} · ${fn(BAC)} = ${fn(P)}. CPI = BCWP/ACWP = ${fn(P)}/${fn(A)} ≈ ${fn(v,2)}.`,en:`BCWP = ${fe(P)}. CPI = BCWP/ACWP ≈ ${fe(v,2)}.`}};
G.cpi=()=>{const{S,P,A}=evP(),v=P/A;return{q:`WBS element: BCWS ${fe(S)}, BCWP ${fe(P)}, ACWP ${fe(A)}. CPI?`,L:opts(v,[A/P,P/S,S/A],x=>fe(x,2)),e:`CPI = BCWP/ACWP = ${fn(P)}/${fn(A)} ≈ ${fn(v,2)}.`,en:`CPI = BCWP/ACWP ≈ ${fe(v,2)}.`}};
G.spi=()=>{const{S,P,A}=evP(),v=P/S;return{q:`WBS element: BCWS ${fe(S)}, BCWP ${fe(P)}, ACWP ${fe(A)}. SPI?`,L:opts(v,[S/P,P/A,A/S],x=>fe(x,2)),e:`SPI = BCWP/BCWS = ${fn(P)}/${fn(S)} ≈ ${fn(v,2)}.`,en:`SPI = BCWP/BCWS ≈ ${fe(v,2)}.`}};
G.both=()=>{const{BAC,S,P,A}=evP(),c=P/A,s=P/S,f=x=>fe(x,2);
 return{q:`BAC ${fe(BAC)}, BCWS ${fe(S)}, BCWP ${fe(P)}, ACWP ${fe(A)}. CPI and SPI?`,L:opts(`CPI ${f(c)}, SPI ${f(s)}`,[`CPI ${f(s)}, SPI ${f(c)}`,`CPI ${f(1/c)}, SPI ${f(1/s)}`,`CPI ${f(A/S)}, SPI ${f(s)}`,`CPI ${f(c)}, SPI ${f(S/A)}`],x=>x),
 e:`CPI = BCWP/ACWP = ${fn(P)}/${fn(A)} = ${fn(c,2)}. SPI = BCWP/BCWS = ${fn(P)}/${fn(S)} = ${fn(s,2)}. BCWP står alltid øverst.`,en:`CPI = BCWP/ACWP = ${f(c)}, SPI = BCWP/BCWS = ${f(s)}.`}};
G.etc=()=>{const{BAC,P,A,CPI}=evP(),E=BAC/CPI,v=E-A;
 return{q:`BAC ${fe(BAC)}, BCWP ${fe(P)}, ACWP ${fe(A)}, systematic deviation. Estimate to complete (ETC)?`,L:opts(v,[E,BAC-P,BAC-A],x=>fe(x)),
 e:`EAC = BAC/CPI = ${fn(BAC)}/${fn(CPI,3)} ≈ ${fn(E)}. ETC = EAC − ACWP = ${fn(E)} − ${fn(A)} ≈ ${fn(v)}. ${fn(E)} er EAC, ikke ETC.`,en:`ETC = EAC − ACWP = ${fe(E)} − ${fe(A)} ≈ ${fe(v)}.`}};
G.svcv=()=>{const{S,P,A}=evP(),sv=P-S,cv=P-A;
 return{q:`BCWS ${fe(S)}, BCWP ${fe(P)}, ACWP ${fe(A)}. Schedule variance and cost variance?`,L:opts(`SV ${fe(sv)}, CV ${fe(cv)}`,[`SV ${fe(cv)}, CV ${fe(sv)}`,`SV ${fe(-sv)}, CV ${fe(-cv)}`,`SV ${fe(S-A)}, CV ${fe(cv)}`,`SV ${fe(sv)}, CV ${fe(S-A)}`],x=>x),
 e:`SV = BCWP − BCWS = ${fn(P)} − ${fn(S)} = ${fn(sv)}. CV = BCWP − ACWP = ${fn(P)} − ${fn(A)} = ${fn(cv)}. Negativt betyr bak skjema eller over budsjett.`,en:`SV = BCWP − BCWS = ${fe(sv)}, CV = BCWP − ACWP = ${fe(cv)}.`}};

/* hvilke spørsmål får nye tall, og med hvilken generator */
const MAP={x11:'npv2',sx1:'npvA',h35:'npvS',x12:'pvA',h38:'pv1',x13:'perp',sx2:'perp',x14:'gperp',sx3:'gperp',h6:'gperpK',x15:'wacc',sx4:'wacc',h8:'wacc',m26:'wacc',sx5:'nom',h10:'real',sx6:'loan',h39:'loan',sx7:'irr2',h7:'irrTwo',h9:'eac',sx23:'eac2',x17:'payback',sx24:'payback',h12:'dpay',h36:'tax',h37:'pi',
 x23:'cpif',x24:'cpif',h15:'cpif',h41:'cpif',sx14:'cpif',z197:'cpif',sx15:'cpifLim',z198:'cpifLim',z199:'cpifLim',x25:'pta',sx12:'pta',z201:'pta',z174:'ptaFee',h16:'fpi',h42:'fpi',sx13:'fpi',z173:'fpi',z200:'fpi',h40:'cppc',
 x29:'isoI',h19:'mitig',h20:'cut',h43:'netEV',sx21:'insure',sx22:'maxRE',
 x38:'net',x39:'net',sx16:'net',sx17:'net',h25:'net',h26:'net',h45:'lagSS',sx18:'lagFS',x40:'pert',z252:'pert',z262:'pert',sx19:'pertSD',h28:'prob',h29:'pathSD',h44:'slope',m93:'slope',h27:'crash',sx20:'crash',
 x43:'evStat',z283:'evStat',x44:'eacS',h46:'eacS',x45:'eacO',sx10:'eacO',h30:'vac',h31:'dur',h34:'cvsv',h47:'cpiPct',z280:'cpi',z281:'spi',sx8:'both',sx9:'etc',sx11:'svcv'};
function make(base){const g=G[MAP[base.id]];if(!g)return null;for(let k=0;k<6;k++){const r=g();if(!r||!r.L||r.L.length!==4||new Set(r.L).size!==4)continue;
 const o=shuf(r.L);return{id:base.id,t:base.t,q:r.q,o,a:o.indexOf(r.L[0]),e:r.e,en:r.en,gen:1}}return null}

/* Villmarken: hver gang et regnespørsmål velges, får det nye tall.
   Etter en automatisk omlasting (ny versjon) beholdes samme variant, så svaret ditt ikke forsvinner. */
const FV=P.FV,T0=Date.now();let cur=FV.q,saved=null;try{const s0=JSON.parse(sessionStorage.getItem('pm-vq')||'null');if(s0&&s0.q&&Date.now()-s0.at<600000)saved=s0.q}catch(e){}
Object.defineProperty(FV,'q',{configurable:true,enumerable:true,get(){return cur},set(v){
 if(v&&!v.gen&&MAP[v.id]){let nv=null;
  if(saved&&saved.id===v.id&&Date.now()-T0<60000){nv=saved;saved=null}
  if(!nv){try{nv=make(v)}catch(e){console.warn('vargen',v.id,e)}}
  if(nv){v=nv;try{sessionStorage.setItem('pm-vq',JSON.stringify({at:Date.now(),q:v}))}catch(e){}}}
 cur=v}});
if(cur&&!cur.gen&&MAP[cur.id])FV.q=cur;
window.PMVAR={G,MAP,make}; // til testing
})();
