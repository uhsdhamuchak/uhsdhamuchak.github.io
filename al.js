/* Assets & Liabilities: fill, preview, PDF. Everything stays on this phone; nothing is sent anywhere. */
window.AL=(()=>{
const {E,STAFF,say,give,leave,tick}=window.APP;
const KEY='uhs_al',NP=3,PW=595.303,PH=841.89,DW=2066,DH=2923;
const WHO=[['s','Self (स्वयं)'],['p','Spouse (पत्नी/पति)'],['d1','Dependant 1 (आश्रित-1)'],['d2','Dependant 2 (आश्रित-2)'],['d3','Dependant 3 (आश्रित-3)']];
const MOV=['Cash (नकद राशि)','Deposits in Banks, Financial Institutions & NBFCs (बैंक जमा)','Bonds, Debentures & Shares (बांड, शेयर)','NSS, Postal Savings, LIC Policies etc. (डाकघर, LIC)','Motor Vehicles (वाहन, मॉडल व मूल्य)','Jewellery (आभूषण, वजन व मूल्य)','Other assets / claims (अन्य चल संपत्ति)'];
const IMM=['Agricultural Land (कृषि भूमि)','Non-Agricultural Land (गैर-कृषि भूमि)','Buildings, commercial & residential (भवन)','Houses / Apartments (मकान / फ्लैट)','Others, interest in property (अन्य अचल संपत्ति)'];
const LIA=['(a)(i) Loans from Banks (बैंक ऋण)','(ii) Loans from financial institutions (वित्तीय संस्थान ऋण)','(iii)(a) Govt dues: accommodation (सरकारी आवास)','(b) Govt dues: water (जल)','(c) Govt dues: electricity (बिजली)','(d) Govt dues: telephones (टेलीफोन)','(e) Govt dues: transport (परिवहन)','(f) Other dues (अन्य बकाया)','(b)(i) Income Tax (आयकर, AY व PAN)','(ii) Wealth Tax','(iii) Sales Tax','(iv) Property Tax (संपत्ति कर)'];
const MY=[296,364,433,501,570,638,706,775],MX=[217,298,378,431,485,565];
const IY=[97,193,290,405,501,545],IX=[215,298,380,436,491,574];
const L2=[640,680,720,762,791,820],L3=[62,100,142,181,236,277,316,354];
const CY=[395,426,457,489,520,558,577];
let v={},dlg,ready,imgs=[],timer=0,made=false;
const nowY=()=>{const t=new Date();return t.getMonth()>=3?t.getFullYear():t.getFullYear()-1};
const g=k=>(v[k]||'').trim();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch(_){}};
const dmy=s=>/^\d{4}-\d\d-\d\d$/.test(s)?s.split('-').reverse().join('/'):s;
const defaults=()=>({yr:String(nowY()),rel:'son',sv:'Education',dp:'Education',pl:'Dhamuchak'});

/* ---- drawing ---- */
const font=(x,z,b)=>x.font=`${b?700:400} ${z}px LF,Arial,sans-serif`;
const wrap=(x,t,w)=>{const out=[];for(const par of t.split('\n')){let line='';for(const word of par.split(/\s+/)){const q=line?line+' '+word:word;if(x.measureText(q).width<=w){line=q;continue}if(line)out.push(line);line='';for(const ch of word){if(x.measureText(line+ch).width>w&&line){out.push(line);line=''}line+=ch}}out.push(line)}return out};
const box=(x,t,x0,y0,x1,y1,o={})=>{if(!t)return;const pad=o.pad??3,w=x1-x0-pad*2,h=y1-y0-2;let z=o.z||9.5,L;for(;;){font(x,z,o.b);L=wrap(x,t,w);if(L.length*z*1.22<=h||z<=4)break;z-=.4}
  let y=y0+1+(o.top?0:(h-L.length*z*1.22)/2)+z*.93;x.textAlign=o.al||'center';const px=o.al==='left'?x0+pad:(x0+x1)/2;for(const s of L){x.fillText(s,px,y);y+=z*1.22}};
const wipe=(x,x0,y0,x1,y1)=>{x.fillStyle='#fff';x.fillRect(x0,y0,x1-x0,y1-y0);x.fillStyle='#000'};
const para=x=>{ // the opening sentence, typed again with the filled words underlined
  wipe(x,26,134,572,200);const parts=[['I,'],[g('nm'),150],[`, ${g('rel')==='son'?'son':g('rel')==='daughter'?'daughter':g('rel')==='wife'?'wife':'son/daughter/wife'} of`],[g('fn'),140],[', aged'],[g('ag'),34],['years, belonging to'],[g('sv'),90],['service and presently working as'],[g('ds'),170],['give herein below the details of the assets (immovable, movable, bank balance, etc.) of myself, my spouse and dependants*:']];
  const words=[];for(const [t,min] of parts){if(min===undefined)t.split(' ').forEach(s=>words.push({s}));else words.push({s:t,min,u:1})}
  const L=31,R=565,z=10.5,lh=14.5;let px=L,y=150;x.textAlign='left';
  for(const q of words){font(x,z,q.u);let w=q.u?Math.max(q.min,x.measureText(q.s).width+10):x.measureText(q.s).width;const glue=/^,/.test(q.s)&&!q.u;if(!glue&&px>L)px+=3;if(px+w>R&&px>L){px=L;y+=lh}
    if(q.u){x.fillRect(px,y+2.5,w,.6);x.textAlign='center';x.fillText(q.s,px+w/2,y,w);x.textAlign='left'}else x.fillText(q.s,px,y);px+=w}};
const depHead=(x,y0,y1,X)=>{const H=['Spouse Name(s)','Dependant-1 Name','Dependant-2 Name','Dependant-3 Etc. Name'],K=['p_n','d1_n','d2_n','d3_n'];K.forEach((k,i)=>{if(!g(k))return;const a=X[i+1],b=X[i+2];wipe(x,a+1,y0+1,b-1,y1-1);const m=y0+(y1-y0)*.55;box(x,H[i],a,y0+1,b,m,{z:7.5,b:1,pad:2});box(x,g(k),a,m,b,y1-1,{z:8.5,pad:2})})};
const asOn=(x,a,y0,b,y1)=>{wipe(x,a+1,y0+1,b-1,y1-1);box(x,'Amount outstanding as on '+(dmy(g('on'))||`31/12/${g('yr')}`),a,y0,b,y1,{z:9,b:1})};
const sign=(x,label,val,px,y)=>{if(!val)return;font(x,10.5);x.textAlign='left';const a=px+x.measureText(label+' ').width+2;x.save();font(x,10.5,1);const w=x.measureText(val).width;wipe(x,a,y-10,Math.min(563,a+w+2),y+2.2);x.fillText(val,a,y,563-a);x.restore()};
const PAGE=[
x=>{if(g('yr')){wipe(x,430,75,570,93);box(x,'Year '+g('yr'),440,75,565,93,{z:10.5,b:1})}para(x);depHead(x,266,296,MX);
  MOV.forEach((_,i)=>WHO.forEach(([w],j)=>box(x,g(`m${i}_${w}`),MX[j],MY[i],MX[j+1],MY[i+1])))},
x=>{depHead(x,66,97,IX);IMM.forEach((_,i)=>WHO.forEach(([w],j)=>box(x,g(`i${i}_${w}`),IX[j],IY[i],IX[j+1],IY[i+1])));asOn(x,436,598,574,640);
  for(let i=0;i<5;i++){box(x,g(`l${i}_n`),270,L2[i],436,L2[i+1]);box(x,g(`l${i}_a`),436,L2[i],574,L2[i+1])}},
x=>{asOn(x,436,20,574,62);for(let i=5;i<12;i++){box(x,g(`l${i}_n`),270,L3[i-5],436,L3[i-4]);box(x,g(`l${i}_a`),436,L3[i-5],574,L3[i-4])}
  [g('pr'),g('gn'),dmy(g('dob')),g('cl'),g('cd'),g('hd')].forEach((t,i)=>box(x,t,215,CY[i],380,CY[i+1],{z:10.5}));
  sign(x,'Name of Employee',g('nm'),271,702);sign(x,'Designation',g('ds'),271,733);sign(x,'Department',g('dp'),271,764);sign(x,'Place',g('pl'),22,733);sign(x,'Date',dmy(g('dt')),22,764)}];
const load=i=>imgs[i]||(imgs[i]=new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=()=>{imgs[i]=null;no()};m.src=`al/p${i+1}.webp`}));
const paint=async(c,i)=>{const m=await load(i),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height);x.scale(c.width/PW,c.height/PH);x.fillStyle='#000';x.textBaseline='alphabetic';PAGE[i](x)};
const fontsOK=()=>Promise.all([400,700].map(w=>document.fonts.load(`${w} 12px LF`,'कअ1A'))).catch(()=>{});
const show=()=>{clearTimeout(timer);timer=setTimeout(async()=>{try{await fontsOK();const C=dlg.querySelectorAll('canvas');for(let i=0;i<NP;i++)await paint(C[i],i)}catch(_){say('Preview did not load. Check internet and open again.')}},180)};

/* ---- PDF, 3 A4 pages ---- */
const makePDF=async()=>{await fontsOK();const te=new TextEncoder(),out=[],at=[];let len=0;const add=q=>{q=typeof q==='string'?te.encode(q):q;out.push(q);len+=q.length},obj=(i,...q)=>{at[i]=len;add(i+' 0 obj\n');q.forEach(add);add('\nendobj\n')};
  add('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Kids[${[0,1,2].map(i=>3+i*3+' 0 R').join(' ')}]/Count 3>>`);
  const c=E('canvas',{width:DW,height:DH});
  for(let i=0;i<NP;i++){await paint(c,i);let img,dict;
    if(window.CompressionStream){const px=c.getContext('2d').getImageData(0,0,DW,DH).data,gr=new Uint8Array(DW*DH);for(let k=0;k<gr.length;k++)gr[k]=px[k*4];img=new Uint8Array(await new Response(new Blob([gr]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());dict='/ColorSpace/DeviceGray/Filter/FlateDecode'}
    else{img=new Uint8Array(await (await new Promise(r=>c.toBlob(r,'image/jpeg',.93))).arrayBuffer());dict='/ColorSpace/DeviceRGB/Filter/DCTDecode'}
    const p=3+i*3,cs='q 595.303 0 0 841.89 0 0 cm /I Do Q';
    obj(p,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.303 841.89]/Resources<</XObject<</I ${p+2} 0 R>>>>/Contents ${p+1} 0 R>>`);obj(p+1,`<</Length ${cs.length}>>\nstream\n${cs}\nendstream`);obj(p+2,`<</Type/XObject/Subtype/Image/Width ${DW}/Height ${DH}/BitsPerComponent 8${dict}/Length ${img.length}>>\nstream\n`,img,'\nendstream')}
  const n=3+NP*3,xr=len;add(`xref\n0 ${n}\n0000000000 65535 f \n`+Array.from({length:n-1},(_,i)=>String(at[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(out,{type:'application/pdf'})};

/* ---- form ---- */
const fill=()=>{for(const e of dlg.querySelectorAll('[data-k]'))e.value=v[e.dataset.k]||''};
const set=(k,t)=>{if(t)v[k]=t;else delete v[k]};
const field=(k,label,o={})=>{const e=o.opts?E('select',{},...o.opts.map(([a,b])=>new Option(b,a))):E(o.area?'textarea':'input',o.area?{rows:2}:{type:o.type||'text',autocomplete:'off'});e.dataset.k=k;e.id='al-'+k;if(o.ph)e.placeholder=o.ph;if(o.num)e.inputMode='numeric';
  e.addEventListener('input',()=>{set(k,e.value);save();show()});return E('div',{className:'fb'+(o.w?' w2':'')},E('label',{className:'fl',htmlFor:e.id,textContent:label}),e)};
const nil=keys=>{for(const k of keys)if(!g(k))v[k]='NIL';fill();save();show()};
const nilBtn=(text,keys)=>E('button',{type:'button',className:'nil',textContent:text,onclick:()=>nil(keys)});
const group=(title,keys,...kids)=>E('details',{className:'ag'},E('summary',{textContent:title}),E('div',{className:'ff'},...(keys?[nilBtn('इस मद में NIL भरें',keys)]:[]),...kids));
const head=(title,keys)=>E('div',{className:'ah w2'},E('b',{textContent:title}),...(keys?[nilBtn('सभी खाली में NIL भरें',keys)]:[]));
const assetKeys=(p,i)=>WHO.map(([w])=>`${p}${i}_${w}`);
const build=()=>{
  const staff=E('select',{id:'al-staff'},new Option('Select Name (चुनें या नीचे लिखें)',''),...STAFF.map(t=>new Option(t[0],t[0])));
  staff.onchange=()=>{const t=STAFF.find(q=>q[0]===staff.value);if(!t)return;v.nm=t[0];v.ds=/TRE/.test(t[1])?'Teacher':t[1];v.gn=t[2]==='f'?'F':'M';v.rel=t[2]==='f'?'daughter':'son';fill();save();show()};
  const sec=(p,L,ph)=>L.map((t,i)=>group(`${i+1}. ${t}`,assetKeys(p,i),...WHO.map(([w,l])=>field(`${p}${i}_${w}`,l,{area:1,ph,w:w==='s'}))));
  const form=E('div',{className:'ff al-f'},
    head('1. व्यक्तिगत विवरण (Personal Details)'),
    E('div',{className:'fb w2'},E('label',{className:'fl',htmlFor:'al-staff',textContent:'Teacher'}),staff),
    field('yr','Year (वर्ष)',{num:1}),field('ag','Age (आयु)',{num:1,ph:'34'}),field('nm','Full Name (पूरा नाम)',{w:1}),
    field('rel','Relation',{opts:[['son','Son of'],['daughter','Daughter of'],['wife','Wife of']]}),field('fn','Father / Husband Name'),
    field('sv','Service (सेवा)'),field('ds','Designation (पदनाम)'),
    head('2. आश्रितों के नाम (Dependant Names)'),
    field('p_n','Spouse Name (पत्नी/पति)',{w:1}),field('d1_n','Dependant 1 Name'),field('d2_n','Dependant 2 Name'),field('d3_n','Dependant 3 Name',{w:1}),
    head('A. चल संपत्ति (Movable Assets)',MOV.flatMap((_,i)=>assetKeys('m',i))),...sec('m',MOV,'विवरण या NIL'),
    head('B. अचल संपत्ति (Immovable Assets)',IMM.flatMap((_,i)=>assetKeys('i',i))),...sec('i',IMM,'स्थान, खाता/खेसरा, क्षेत्रफल, मूल्य या NIL'),
    head('ऋण एवं बकाया (Liabilities)',LIA.flatMap((_,i)=>[`l${i}_n`,`l${i}_a`])),field('on','Amount outstanding as on (तिथि)',{type:'date',w:1}),
    ...LIA.map((t,i)=>group(t,[`l${i}_n`,`l${i}_a`],field(`l${i}_n`,'Name & address of Bank / Institution / Dept.',{area:1,w:1}),field(`l${i}_a`,'Amount outstanding',{w:1,ph:'राशि या NIL'}))),
    head('C. सेवा एवं पहचान विवरण (Personal Detail)'),
    field('pr','GPF / CPF / PRAN No.',{w:1}),field('gn','Gender',{opts:[['',''],['M','Male (M)'],['F','Female (F)']]}),field('dob','Date of Birth',{type:'date'}),
    field('cl','Class / Group (A/B/C)'),field('cd','Cadre'),field('hd','Home District (गृह जिला)',{w:1}),
    head('घोषणा (Declaration)'),field('pl','Place (स्थान)'),field('dt','Date (तिथि)',{type:'date'}),field('dp','Department',{w:1}));
  const pv=E('div',{className:'al-p'},...[1,2,3].map(i=>{const c=E('canvas',{width:1190,height:1684});c.setAttribute('role','img');c.setAttribute('aria-label','Preview page '+i);return c}));
  const tab=(t,k)=>E('button',{type:'button',textContent:t,onclick:()=>view(k)});
  const tabs=E('div',{className:'al-t'},tab('फ़ॉर्म भरें','f'),tab('लाइव प्रीव्यू (3 पेज)','p'));
  const busy=(b,fn)=>async()=>{if(b.getAttribute('aria-busy'))return;b.setAttribute('aria-busy','true');try{await fn()}catch(e){if(e&&e.name!=='AbortError')say('PDF not made. Please try again.')}b.removeAttribute('aria-busy')};
  const fname=()=>`Assets_Liabilities_${g('yr')}${g('nm')?'_'+g('nm').replace(/\s+/g,'_'):''}.pdf`;
  const dl=E('button',{type:'button',className:'dl p',textContent:'Download PDF'});dl.onclick=busy(dl,async()=>give(fname(),await makePDF()));
  const sh=E('button',{type:'button',className:'dl s',textContent:'Share'});sh.onclick=busy(sh,async()=>{const f=new File([await makePDF()],fname(),{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f]});else say('इस फ़ोन में Share नहीं चलता। Download PDF दबाइए।')});
  const rs=E('button',{type:'button',className:'dl r',textContent:'Reset',onclick:()=>{if(!confirm('भरा हुआ सब कुछ मिट जाएगा। मिटाएँ?'))return;v=defaults();try{localStorage.removeItem(KEY)}catch(_){}fill();staff.value='';show()}});
  const tm=E('span',{className:'tm'});tm.setAttribute('role','timer');
  dlg=E('dialog',{id:'al'},E('div',{className:'dh'},tm,E('b',{textContent:'Assets & Liabilities'}),E('button',{type:'button',textContent:'Close',onclick:()=>leave()})),
    E('div',{className:'wb'},tabs,E('p',{className:'al-n',textContent:'भरा हुआ अपने-आप इसी फ़ोन में सेव रहता है, कहीं भेजा नहीं जाता। दूसरे के फ़ोन पर भरें तो बाद में Reset दबाइए। हर पेज पर हस्ताक्षर करें।'}),E('div',{className:'wg'},form,pv)),
    E('div',{className:'df'},rs,sh,dl));
  dlg.addEventListener('cancel',e=>{e.preventDefault();leave()});
  document.head.append(E('style',{textContent:`#al{width:min(1180px,100vw)}#al .df{grid-template-columns:1fr 1fr 2fr}.dl.s{background:#1d4fd8;color:#fff}.dl.r{background:#5b6482;color:#fff}
#al .fb{--k:#28345f}#al .wg{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#al .ff{align-content:start}
.ah{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:8px;padding:8px 10px;background:#5a1fa8;color:#fff;border-radius:3px}
.nil{min-height:36px;padding:6px 12px;border:1px solid #28345f;border-radius:3px;background:#ffd24a;color:#1b1440;font-weight:600;cursor:pointer}.ag .nil{grid-column:1/-1}
.ag{grid-column:1/-1;border:2px solid #28345f;border-radius:3px;background:var(--card)}.ag summary{padding:11px 10px;font-weight:600;font-size:14px;cursor:pointer}.ag[open] summary{background:#28345f;color:#fff}.ag .ff{padding:8px}
.al-p canvas{display:block;width:100%;height:auto;margin-bottom:12px;background:#fff;box-shadow:0 4px 18px #0a123033}
.al-t{display:none;grid-template-columns:1fr 1fr;gap:8px;position:sticky;top:-10px;z-index:2;padding:8px 0;background:inherit}.al-t button{min-height:42px;border:2px solid #28345f;border-radius:3px;background:var(--card);color:var(--ink);font-weight:600;cursor:pointer}.al-t button[aria-pressed=true]{background:#28345f;color:#fff}
.al-n{margin:0 0 10px;font-size:13px;text-align:center}
@media(max-width:760px){#al .wg{grid-template-columns:minmax(0,1fr)}.al-t{display:grid}#al[data-view=f] .al-p,#al[data-view=p] .al-f{display:none}}`}));
  document.body.append(dlg);view('f')};
const view=k=>{dlg.dataset.view=k;[...dlg.querySelectorAll('.al-t button')].forEach((b,i)=>b.setAttribute('aria-pressed',(i===0)===(k==='f')));if(k==='p')dlg.querySelector('.wb').scrollTop=0};
return{open(){if(!ready){v=defaults();try{Object.assign(v,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}build();fill();ready=true}if(!dlg.open)dlg.showModal();tick();show()},close(){if(dlg&&dlg.open)dlg.close()}}})();
