import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const F=i=>({e:'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[i]}),J=v=>typeof v?.e=='string';
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)(?![\w.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const q=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[];RX.lastIndex=0;while(RX.lastIndex<s.length){const m=RX.exec(s);if(!m)break;t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1)]:m[3]?[1,m[3].replaceAll('$','')]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]])}let i=0;const OP='=<><=>=|&|+-|*/|^'.split('|');const is=v=>t[i]?.[0]===3&&t[i][1]===v;const e=d=>{let a=d>4?(is('-')||is('+')?[6,t[i++][1],e(5)]:pri()):e(d+1);while(d>4?is('%'):t[i]?.[0]===3&&OP[d].includes(t[i][1])){const o=t[i++][1];a=d>4?[7,a]:[5,o,a,e(d+1)]}return a};function pri(){const x=t[i++];if(x[0]===0)return[0,x[1]];if(x[0]===1){const A=q(x[1]);if(is(':')){i++;const b=q(t[i++][1]);return[2,A[0],A[1],b[0],b[1]]}return[1,A[0],A[1]]}if(x[0]===2){if(is('(')){i++;const a=[];while(!is(')')){a.push(e(0));if(!is(','))break;i++}i++;return[4,x[1],a]}if(/^(TRUE|FALSE)$/.test(x[1]))return[0,x[1]==='TRUE'];return[3,x[1]]}if(x[1]==='('){const v=e(0);i++;return v}}return e(0)}
const M=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
function N(v){if(typeof v=='number')return v;if(v===null)return 0;if(J(v))return v;if(typeof v=='boolean')return v?1:0;const m=M.exec(v);return m?m[2]?+m[1]/100:+m[1]:F(1)}
function S(v){if(typeof v=='string')return v;if(v===null)return '';if(J(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15))}
function B(v){if(typeof v=='boolean')return v;if(J(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return/^(TRUE|FALSE)$/i.test(v)?/^TRUE$/i.test(v):F(1)}
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z0=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
function Y(a,b){a=Z0(a,b);b=Z0(b,a);const r=K(a),d=r-K(b);if(d)return d<0?-1:1;if(r===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:+(p>q)}return a<b?-1:+(a>b)}
const H=x=>isFinite(x)?x:F(5),W=v=>J(v)?v:Math.trunc(v);
const E=Date.UTC(1899,11,30)/864e5;
function R(n,A){const k=n[0];if(k<3){if(k)A.push(n);return}const c=k===4?n[2]:k===5?[n[2],n[3]]:k===6?[n[2]]:k===7?[n[1]]:[];for(const x of c)R(x,A)}
const kc=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function w(text){
const m=new Map();
for(const ln of text.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),[c,r]=q(rf),f=ct[0]==='=';const x={rf,c,r,f,ast:f?P(ct.slice(1)):null,v:f?undefined:kc(ct)};m.set(r*32+c,x)}
const y=[...m.values()].filter(x=>x.f);
for(const x of y){const A=[];R(x.ast,A);const t=new Set();for(const n of A){if(n[0]===1){const v=m.get(n[2]*32+n[1]);if(v&&v.f)t.add(v)}else for(const z of y)if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])t.add(z)}x.dp=t}
const o=new Set();
for(const x of y){const s=new Set(x.dp);for(const z of s)for(const v of z.dp)s.add(v);if(s.has(x))o.add(x)}
function V(c,r){const x=m.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(o.has(x))return F(6);if(x.v===undefined)x.v=X(x.ast)??0;return x.v}
function g(q){const[,c1,r1,c2,r2]=q,a=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)a.push(V(c,r));return a}
function n(a){const o=[];for(const x of a){const q=Q(x),v=q?0:N(X(x));if(J(v))return v;for(const z of q?g(q):[v]){if(J(z))return z;if(typeof z=='number')o.push(z)}}return o}
function l(v,L,t){let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||J(x)||K(x)!==K(v))continue;const c=Y(x,v);if(t===0){if(!c)return k}else if(t*c<=0)f=k;else break}return f}
const Q=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const Z=a=>W(N(X(a)));
function s(a,l){const t=S(X(a[0]));if(J(t))return t;const n=a.length===2?Z(a[1]):1;if(J(n))return n;if(n<0)return F(1);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function p(a,k){let n=N(X(a[0]));if(J(n))return n;if((n=Math.floor(n))<61||n>2958465)return F(5);return+new Date((n+E)*864e5).toISOString().split(/[-T]/)[k]}
const v2=f=>a=>(x=>J(x)?x:f(x))(n(a)),j=(f,a,b)=>x=>x.length<a||x.length>b?F(1):f(x);
const h={
SUM:v2(x=>H(x.reduce((a,b)=>a+b,0))),
AVERAGE:v2(x=>x.length?H(x.reduce((a,b)=>a+b,0)/x.length):F(0)),
MIN:v2(x=>x.length?x.reduce((a,b)=>a<b?a:b):0),
MAX:v2(x=>x.length?x.reduce((a,b)=>a>b?a:b):0),
COUNT:a=>{let k=0;for(const x of a){const q=Q(x);for(const v of q?g(q):[X(x)])if(typeof v=='number')k++;else if(!q&&typeof v!='object'&&!J(N(v)))k++}return k},
IF:j(a=>{const c=B(X(a[0]));if(J(c))return c;return c?X(a[1]):a.length===3?X(a[2]):false},2,3),
VLOOKUP:j(a=>{const v=X(a[0]);if(J(v))return v;if(v===null)return F(4);const q=Q(a[1]);if(!q)return F(1);const c=Z(a[2]);if(J(c))return c;const p=a.length<4||B(X(a[3]));if(J(p))return p;if(c<1||c>q[3]-q[1]+1)return F(c<1?1:2);const k=l(v,g([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?F(4):V(q[1]+c-1,q[2]+k)},3,4),
INDEX:j(a=>{const q=Q(a[0]);if(!q)return F(1);let r=Z(a[1]),c=a.length===3?Z(a[2]):1;if(J(r))return r;if(J(c))return c;if(a.length<3&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F(r<1||c<1?1:2);return V(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:j(a=>{const v=X(a[0]);if(J(v))return v;if(v===null)return F(4);const q=Q(a[1]);if(!q)return F(1);let t=a.length===3?Z(a[2]):1;if(J(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return F(4);const k=l(v,g(q),t);return k<0?F(4):k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?g(q):[X(x)]){const t=S(v);if(J(t))return t;s+=t}}return s},
LEFT:j(a=>s(a,1),1,2),RIGHT:j(a=>s(a,0),1,2),
LEN:j(a=>{const t=S(X(a[0]));return J(t)?t:t.length},1,1),
DATE:j(a=>{const q=a.map(Z),z=q.find(J);if(z)return z;const y=q[0],m=q[1],d=q[2];if(y<1900||y>9999)return F(5);const s=Date.UTC(y,m-1,1)/864e5+d-1-E;return s<61||s>2958465?F(5):s},3,3),
YEAR:j(a=>p(a,0),1,1),MONTH:j(a=>p(a,1),1,1),DAY:j(a=>p(a,2),1,1)};
const D=[n=>n[1],n=>V(n[1],n[2]),n=>F(1),n=>F(3)];
function X(n){const k=n[0];
if(k<4)return D[k](n);
if(k===6||k===7){const x=N(X(n[8-k]));return k===6?n[1]==='+'?X(n[2]):J(x)?x:-x:J(x)?x:x/100}
if(k===4)return(h[n[1]]||(()=>F(3)))(n[2]);
const a=X(n[2]),b=X(n[3]),o=n[1];
if(o==='&'){const s=S(a),t=S(b);return J(s)?s:J(t)?t:s+t}
if('+-*/^'.includes(o)){const x=N(a);if(J(x))return x;const y=N(b);if(J(y))return y;if(o==='+')return H(x+y);if(o==='-')return H(x-y);if(o==='*')return H(x*y);if(o==='/')return y===0?F(0):H(x/y);const z=Math.pow(x,y);return x===0?y===0?F(5):y<0?F(0):H(z):z!==z?F(5):H(z)}
if(J(a))return a;if(J(b))return b;const c=Y(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const t=v=>J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return y.map(x=>x.rf+'\t'+t(V(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
