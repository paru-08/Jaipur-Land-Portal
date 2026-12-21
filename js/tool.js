const $=id=>document.getElementById(id);
// ---------- geodesy ----------
const D=Math.PI/180;
function ll2utm(lon,lat){const a=6378137,f=1/298.257223563,k0=.9996,e2=f*(2-f),ep=e2/(1-e2);
const p=lat*D,A=(lon-75)*D*Math.cos(p),N=a/Math.sqrt(1-e2*Math.sin(p)**2),T=Math.tan(p)**2,C=ep*Math.cos(p)**2;
const M=a*((1-e2/4-3*e2*e2/64-5*e2**3/256)*p-(3*e2/8+3*e2*e2/32+45*e2**3/1024)*Math.sin(2*p)+(15*e2*e2/256+45*e2**3/1024)*Math.sin(4*p)-(35*e2**3/3072)*Math.sin(6*p));
return[k0*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120)+5e5,k0*(M+N*Math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720))]}
const B=[75.80,26.90],[bx,by]=ll2utm(B[0],B[1]);
function utm2ll(x,y){let lo=B[0]+(x-bx)/(111320*Math.cos(B[1]*D)),la=B[1]+(y-by)/110574;
for(let i=0;i<4;i++){const[px,py]=ll2utm(lo,la);lo+=(x-px)/(111320*Math.cos(la*D));la+=(y-py)/110574}return[lo,la]}
// ---------- sample data (local metres relative to base point) ----------
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,nz=s=>(rnd()-.5)*s;
const OFF=[6.5,-4.2];
const names=["Ramesh Kumar Sharma","Mohammad Irfan","Sunita Devi","Anil Meena","Priya Agarwal","Rajendra Singh Shekhawat","Kavita Joshi","Suresh Chand Gupta","Fatima Begum","Vikram Rathore","Geeta Kanwar","Mahesh Saini","Pooja Verma","Harish Jangid","Nirmala Bhati","Deepak Khandelwal","Shanti Devi","Arvind Pareek","Lalita Choudhary","Imran Khan"];
const pname=["Sharma Ramesh Kumar","Mohd. Irfan","Sunita Devi","Anil Meena","Priya Aggarwal","Rajendra S. Shekhawat","Kavita Joshi","Suresh Chand Gupta","Fatima Begam","Vikram Rathor","Geeta Kanwar","Mahesh Saini","Pooja Verma","Harish Jangir","Nirmala Bhati","Deepak Khandelwal","Shanti Devi","Arvind Pareek","Lalita Choudhry","Imran Khan"];
const pad=n=>"P-"+String(n).padStart(3,"0");
const P=[];
for(let i=0;i<20;i++){const c=i%5,r=Math.floor(i/5),x=c*42,y=r*32;const tr=[[x,y],[x+40,y],[x+40,y+30],[x,y+30]];
const n=nz(.6),m=nz(.6);
P.push({id:pad(i+1),i,true:tr,leg:tr.map(p=>[p[0]+OFF[0]+n,p[1]+OFF[1]+m]),owner:pname[i],plot:i==13?"P-031":pad(i+1),
 hasB:i!=3&&i!=9})}
const RoR=[];
for(let i=0;i<20;i++){if(i==11||i==16)continue;RoR.push({rid:"RoR-"+(1000+i),plot:pad(i+1),owner:names[i],area:(i==5||i==12)?1500:1200})}
const BLD=P.filter(p=>p.hasB).map(p=>{const t=p.true,ring=[[t[0][0]+3,t[0][1]+3],[t[1][0]-3,t[1][1]+3],[t[2][0]-3,t[2][1]-3],[t[3][0]+3,t[3][1]-3]];
 return{pid:p.id,ll:ring.map(q=>utm2ll(bx+q[0],by+q[1])),loc:null}});
const CP=[0,4,10,15,19,7,12,17].map(i=>({pid:P[i].id,i,g:[P[i].true[0][0]+nz(.06),P[i].true[0][1]+nz(.06)]}));
// ---------- state ----------
const S={step:0,std:false,d:[0,0],thr:.75,sel:null,v:{p:1,b:1,g:1},vis:{}};
const area=r=>{let a=0;for(let i=0;i<r.length;i++){const[p,q]=[r[i],r[(i+1)%r.length]];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a)/2};
const pip=(pt,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){if((r[i][1]>pt[1])!=(r[j][1]>pt[1])&&pt[0]<(r[j][0]-r[i][0])*(pt[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c}return c};
const disp=p=>p.leg.map(q=>[q[0]+S.d[0],q[1]+S.d[1]]);
function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);for(let j=1;j<=n;j++)d[0][j]=j;
for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[m][n]}
const sim=(a,b)=>1-lev(a,b)/Math.max(a.length,b.length,1);
const tok=s=>s.toLowerCase().replace(/[.,]/g,"").split(/\s+/).sort().join(" ");
function linkAll(){return P.map(p=>{let best=null,bs=0;RoR.forEach(r=>{const s=.6*sim(tok(p.owner),tok(r.owner))+.4*sim(p.plot,r.plot);if(s>bs){bs=s;best=r}});
 const ga=area(p.true),af=best&&Math.abs(ga-best.area)/best.area>.1;
 return{p,r:best,s:bs,ok:bs>=S.thr,af:af&&bs>=S.thr}})}
function metrics(){const L=linkAll();const res=CP.map(c=>{const v=P[c.i].leg[0];return[c.g[0]-v[0]-S.d[0],c.g[1]-v[1]-S.d[1]]});
 const rmse=Math.sqrt(res.reduce((a,r)=>a+r[0]*r[0]+r[1]*r[1],0)/res.length);
 let ins=0,tot=0;if(S.std)BLD.forEach(b=>{const p=P.find(q=>q.id==b.pid),r=disp(p);b.loc.forEach(v=>{tot++;if(pip(v,r))ins++})});
 const mt=L.filter(x=>x.ok).length,af=L.filter(x=>x.af).length;
 return{res,rmse,ins:tot?ins/tot*100:0,mt,af,L}}
function score(m){const a=S.std?20:0,b=S.std?40*(.5*m.ins/100+.5*Math.max(0,1-m.rmse/3)):0,c=35*(m.mt-m.af*.5)/20;return Math.round(a+b+c+(m.af==0?5:5*(1-m.af/Math.max(m.mt,1))))}
// ---------- map ----------
const cv=document.getElementById("cv");let T={};
const col=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function draw(){const dpr=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;const g=cv.getContext("2d");g.scale(dpr,dpr);
const sc=Math.min(W/235,H/150),ox=(W-235*sc)/2,oy=(H-150*sc)/2;T={sc,tx:x=>(x+15)*sc+ox,ty:y=>H-((y+15)*sc+oy),ix:X=>(X-ox)/sc-15,iy:Y=>(H-Y-oy)/sc-15};
const m=metrics(),fg=col("--fg"),ac=col("--ac"),bad=col("--bad"),wn=col("--warn"),bl=col("--bl");g.clearRect(0,0,W,H);
const path=r=>{g.beginPath();r.forEach((q,i)=>i?g.lineTo(T.tx(q[0]),T.ty(q[1])):g.moveTo(T.tx(q[0]),T.ty(q[1])));g.closePath()};
if(S.v.p)m.L.forEach(x=>{const r=disp(x.p);path(r);g.globalAlpha=.25;g.fillStyle=S.step==3?(x.ok?(x.af?wn:ac):bad):S.step==2&&S.std?fg:fg;g.globalAlpha=S.step==3?.35:.08;g.fill();g.globalAlpha=1;g.lineWidth=S.sel==x.p.id?3:1.3;g.strokeStyle=S.sel==x.p.id?bl:fg;g.stroke();
 g.fillStyle=fg;g.font="10px system-ui";g.fillText(x.p.id,T.tx(r[0][0])+3,T.ty(r[0][1])-3)});
if(S.v.b&&S.std)BLD.forEach(b=>{path(b.loc);g.globalAlpha=.55;g.fillStyle=bl;g.fill();g.globalAlpha=1;g.strokeStyle=bl;g.lineWidth=1;g.stroke()});
if(S.v.g)CP.forEach((c,k)=>{const v=P[c.i].leg[0],vx=v[0]+S.d[0],vy=v[1]+S.d[1];
 if(S.step==2||S.step==1){g.strokeStyle=bad;g.lineWidth=1.5;g.beginPath();g.moveTo(T.tx(vx),T.ty(vy));g.lineTo(T.tx(c.g[0]),T.ty(c.g[1]));g.stroke()}
 g.fillStyle=bad;g.beginPath();g.arc(T.tx(c.g[0]),T.ty(c.g[1]),5,0,7);g.fill();g.strokeStyle="#fff";g.lineWidth=1.5;g.stroke()});
if(!S.std&&S.v.b){g.fillStyle=col("--card");g.globalAlpha=.9;g.fillRect(8,8,Math.min(W-16,300),42);g.globalAlpha=1;g.fillStyle=wn;g.font="12px system-ui";g.fillText("⚠ Buildings EPSG:4326 (degrees) mein hain –",16,26);g.fillText("Step 2 mein standardize karne par map par aayenge",16,42)}
document.getElementById("hint").textContent=S.sel?info(S.sel):"Map par kisi parcel par click karke uski details dekho."}
function info(id){const x=metrics().L.find(l=>l.p.id==id);return`${id}: owner "${x.p.owner}" | area ${area(x.p.true).toFixed(0)} m² | best RoR match: ${x.r.rid} (${x.r.owner}) score ${(x.s*100).toFixed(0)}%${x.ok?"":" – below threshold"}`}
cv.onclick=e=>{const b=cv.getBoundingClientRect(),pt=[T.ix(e.clientX-b.left),T.iy(e.clientY-b.top)];const h=P.find(p=>pip(pt,disp(p)));S.sel=h?h.id:null;render()};
// ---------- panels ----------
const names2=["1 · Data","2 · Standardize","3 · Align","4 · Link","5 · Report"];
const go=n=>{S.step=n;render()};
function panel(){const m=metrics();let h="";
if(S.step==0)h=`<h3>1. Input datasets</h3><p>4 alag sources, 4 alag format/CRS. Ye sab ek saath map par fit nahi hote.</p>
<div class="tw"><table><tr><th>Layer</th><th>Source</th><th>CRS</th><th>Records</th></tr>
<tr><td>Parcels</td><td>Legacy cadastre</td><td>Local UTM 43N</td><td>${P.length}</td></tr>
<tr><td>Buildings (ORI)</td><td>Drone survey</td><td><span class="pill wn">EPSG:4326</span></td><td>${BLD.length}</td></tr>
<tr><td>GNSS control</td><td>Field GNSS</td><td>UTM 43N</td><td>${CP.length}</td></tr>
<tr><td>RoR table</td><td>Revenue dept.</td><td>non-spatial</td><td>${RoR.length}</td></tr></table></div>
<div class="box">Problems: buildings alag CRS mein, parcels map par ~7 m khiske hue (red lines dekho), aur 2 parcels ka RoR record missing hai.</div>
<button class="btn" onclick="go(1)">Next: Standardize →</button>`;
if(S.step==1)h=`<h3>2. CRS standardization</h3><p>Sab layers ko ek common reference <b>EPSG:32643 (UTM 43N)</b> mein laate hain.</p>
<button class="btn" onclick="doStd()" ${S.std?"disabled":""}>${S.std?"✔ Reprojected":"Reproject buildings to EPSG:32643"}</button>
${S.std?`<div class="box">${BLD.length} buildings × 4 vertices: lon/lat → UTM metres. Ab buildings map par dikh rahe hain (blue). Sample vertex: ${BLD[0].ll[0].map(v=>v.toFixed(6)).join(", ")}° → ${(BLD[0].loc[0][0]+bx).toFixed(1)} E, ${(BLD[0].loc[0][1]+by).toFixed(1)} N</div><button class="btn" onclick="go(2)">Next: Align →</button>`:`<div class="box">Abhi buildings degrees mein hain, isliye map par nahi aa rahe.</div>`}`;
if(S.step==2)h=`<h3>3. Alignment with GNSS control points</h3><p>Red dots = accurate GNSS. Red lines = parcel corner ka error.</p>
${S.std?"":`<div class="box">Pehle Step 2 mein standardize karo, tabhi buildings se alignment check hoga.</div>`}
<div class="kp"><div><b>${m.rmse.toFixed(2)} m</b>RMSE</div><div><b>${S.std?m.ins.toFixed(0)+"%":"–"}</b>building vertices inside parcel</div><div><b>${S.d.map(v=>v.toFixed(1)).join(", ")}</b>shift (dx, dy) m</div></div>
<button class="btn" onclick="auto()">Auto-correct from GNSS</button><button class="btn s" onclick="S.d=[0,0];render()">Reset</button>
<p>Manual shift X: ${S.d[0].toFixed(1)} m</p><input type="range" min="-10" max="10" step=".1" value="${S.d[0]}" oninput="S.d[0]=+this.value;draw()" onchange="render()">
<p>Manual shift Y: ${S.d[1].toFixed(1)} m</p><input type="range" min="-10" max="10" step=".1" value="${S.d[1]}" oninput="S.d[1]=+this.value;draw()" onchange="render()">
<div class="tw"><table><tr><th>Control pt</th><th>Parcel</th><th>Residual (m)</th></tr>${CP.map((c,k)=>`<tr><td>GCP-${k+1}</td><td>${c.pid}</td><td>${Math.hypot(...m.res[k]).toFixed(2)}</td></tr>`).join("")}</table></div>
<button class="btn" onclick="go(3)">Next: Link records →</button>`;
if(S.step==3)h=`<h3>4. Spatial ↔ non-spatial linking</h3><p>Owner name (token-sorted fuzzy match) + plot number se parcel ko RoR record se jodte hain.</p>
<p>Confidence threshold: <b>${(S.thr*100).toFixed(0)}%</b></p><input type="range" min=".4" max=".98" step=".01" value="${S.thr}" oninput="S.thr=+this.value;draw()" onchange="render()">
<div class="kp"><div><b>${m.mt}/20</b>linked</div><div><b>${20-m.mt}</b>unmatched</div><div><b>${m.af}</b>area mismatch</div></div>
<div class="tw"><table><tr><th>Parcel</th><th>Owner (cadastre)</th><th>RoR record</th><th>Score</th><th>Status</th></tr>
${m.L.map(x=>`<tr class="cl ${S.sel==x.p.id?"sel":""}" onclick="S.sel='${x.p.id}';render()"><td>${x.p.id}</td><td>${x.p.owner}</td><td>${x.ok?x.r.rid:"–"}</td><td>${(x.s*100).toFixed(0)}%</td><td><span class="pill ${!x.ok?"bd":x.af?"wn":"ok"}">${!x.ok?"No match":x.af?"Area mismatch":"Linked"}</span></td></tr>`).join("")}</table></div>
<button class="btn" onclick="go(4)">Next: Report →</button>`;
if(S.step==4){const sc=score(m);h=`<h3>5. Quality report</h3>
<div class="kp"><div><b>${sc}/100</b>overall quality</div><div><b>${m.rmse.toFixed(2)} m</b>GNSS RMSE</div><div><b>${m.mt}/20</b>parcels linked</div></div>
<div class="box">${S.std?"✔":"✘"} CRS standardized<br>${m.rmse<.3?"✔":"✘"} Aligned to GNSS (target &lt; 0.30 m)<br>${S.std&&m.ins>=99?"✔":"✘"} Buildings fully inside parcels (${S.std?m.ins.toFixed(0)+"%":"n/a"})<br>${m.mt>=18?"✔":"✘"} ≥ 18 parcels linked<br>${m.af?"⚠":"✔"} ${m.af} area conflicts → human review queue<br>${20-m.mt?"⚠":"✔"} ${20-m.mt} parcels without RoR record → field verification</div>
<p>${sc<90?"Score kam hai – pichhle steps mein jaakar alignment/threshold sudharo aur dekho score kaise badhta hai.":"Data publish karne layak hai."}</p>
<button class="btn" onclick="exp()">Show harmonized GeoJSON</button><button class="btn s" onclick="S.d=[0,0];S.std=false;S.thr=.75;S.sel=null;go(0)">Start over</button>
<div id="out"></div>`}
return h}
function doStd(){BLD.forEach(b=>b.loc=b.ll.map(v=>{const q=ll2utm(v[0],v[1]);return[q[0]-bx,q[1]-by]}));S.std=true;render()}
function auto(){S.d=[CP.reduce((a,c)=>a+c.g[0]-P[c.i].leg[0][0],0)/CP.length,CP.reduce((a,c)=>a+c.g[1]-P[c.i].leg[0][1],0)/CP.length];render()}
function exp(){const L=linkAll(),fc={type:"FeatureCollection",crs:"EPSG:32643",features:L.map(x=>({type:"Feature",properties:{parcel:x.p.id,owner:x.ok?x.r.owner:null,ror:x.ok?x.r.rid:null,confidence:+x.s.toFixed(2),area_m2:+area(x.p.true).toFixed(0)},geometry:{type:"Polygon",coordinates:[disp(x.p).concat([disp(x.p)[0]]).map(q=>[+(q[0]+bx).toFixed(2),+(q[1]+by).toFixed(2)])]}}))};
const t=JSON.stringify(fc,null,1);document.getElementById("out").innerHTML=`<p>Copy karke .geojson file mein save karo (QGIS mein khul jayegi):</p><textarea id="ta" readonly></textarea>`;const ta=document.getElementById("ta");ta.value=t;ta.select();try{navigator.clipboard.writeText(t)}catch(e){}}
function render(keep){document.getElementById("steps").innerHTML=names2.map((n,i)=>`<button class="${i==S.step?"on":""} ${i<S.step?"done":""}" onclick="go(${i})">${n}</button>`).join("");
if(!keep||!document.querySelector("#panel input[type=range]"))document.getElementById("panel").innerHTML=panel();else{const f=document.activeElement;if(f&&f.type=="range"){const i=[...document.querySelectorAll("#panel input[type=range]")].indexOf(f);document.getElementById("panel").innerHTML=panel();const n=document.querySelectorAll("#panel input[type=range]")[i];if(n)n.focus()}}draw()}
addEventListener("resize",()=>{if(!$("vOff").hidden)draw();if(!$("vCit").hidden&&SES)citDraw()});
