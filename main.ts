import F from"node:fs";
const A={e:"#DIV/0!"},B={e:"#VALUE!"},C={e:"#REF!"},D={e:"#NAME?"},E={e:"#N/A"},H={e:"#NUM!"},J={e:"#CIRC!"},X=v=>v?.e,N=x=>isFinite(x)?x:H,K=v=>+v===v?0:typeof v=="string"?1:2,R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+))\s*(%?)\s*$/;
function T(v){if(K(v)==0)return v;if(v==null)return 0;if(X(v))throw v;if(K(v)==2)return+v;let m=R.exec(v);return m?+m[1]/(m[2]?100:1):T(B)}
function S(v){if(K(v)==1)return v;if(v==null)return"";if(X(v))throw v;if(K(v)==2)return v?"TRUE":"FALSE";return""+ +v.toPrecision(15)}
function O(v){if(typeof v=="boolean")return v;if(X(v))throw v;if(v==null)return!1;if(K(v)==0)return v!=0;return(v=v.toUpperCase())=="TRUE"?!0:v=="FALSE"?!1:O(B)}
const NZ=(v,t)=>v==null?(K(t)==0?0:K(t)==1?"":!1):v;
function Q(a,b){a=NZ(a,b);b=NZ(b,a);let r=K(a),s=K(b);if(r!=s)return r<s?-1:1;if(r==1){let x=a.toLowerCase(),y=b.toLowerCase();return(x>y)-(x<y)}return(a>b)-(a<b)}
const Y=(a,b)=>a!=null&&b!=null&&!X(a)&&!X(b)&&K(a)==K(b);
const EP=-2209161600000;
const P=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z][1-9]\d?\d?(?::[A-Z][1-9]\d?\d?)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let U,I,M,CI,FL,RA;
function tk(s){let t=[],m;for(P.lastIndex=0;m=P.exec(s);){let i=m.slice(1).findIndex(x=>x)+1;t.push([i,m[i]])}return t}
const oc=v=>U[I]&&U[I][0]==5&&U[I][1]==v,ex=v=>{if(!oc(v))throw 0;I++},cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function pr(){let t=U[I++];if(!t)throw 0;if(t[0]<3)return[0,t[0]==1?+t[1]:t[1].slice(1,-1).replaceAll('""','"')];if(t[0]==3){let p=t[1].split(":"),a=cc(p[0]),b=cc(p[1]||p[0]),n=p[1]?[2,a[0],a[1],b[0],b[1]]:[1,a[0],a[1]];RA.push(n);return n}if(t[0]==4){let w=t[1].toUpperCase();if(oc("(")){I++;let a=[e2(1)];while(oc(",")){I++;a.push(e2(1))}ex(")");return[7,w,a]}if(w=="TRUE"||w=="FALSE")return[0,w=="TRUE"];return[3]}if(t[0]==5&&t[1]=="("){let e=e2(1);ex(")");return e}throw 0}
function un(){if(oc("-")||oc("+")){let o=U[I++][1],a=un();return o=="-"?[6,"-",a]:a}return pr()}
function e2(m){let a=un();while(oc("%")){I++;a=[6,"%",a]}while(U[I]&&U[I][0]==5){let o=U[I][1],l=+"111233445"["<=>&+-*/^".indexOf(o[0])];if(!l||l<m)break;I++;a=[6,o,a,e2(l+1)]}return a}
function pf(s){U=tk(s.replaceAll("$",""));I=0;RA=[];let t=e2(1);if(U[I])throw 0;return t}
function CV(c,r){let k=r*32+c,x=M[k];if(!x)return null;if(!x.f)return x.v;if(CI[k])return J;if(x.v===void 0){try{x.v=EV(x.a)??0}catch(e){x.v=e}}return x.v}
const RC=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
function CL(q){let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(CV(c,r));return o}
function NM(a){let o=[];for(let x of a){let q=RC(x);if(q)for(let v of CL(q)){if(X(v))throw v;if(K(v)==0)o.push(v)}else o.push(T(EV(x)))}return o}
function LK(v,l,t){let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!Y(x,v))continue;let o=Q(x,v);if(o==0&&!t)return k;if(t){if(t*o>0)break;f=k}}return f}
const WN=a=>T(EV(a))|0,CT=(a,l,h)=>a.length>=l&&a.length<=h;
function SD(a,l){if(!CT(a,1,2))return B;let t=S(EV(a[0])),n=a.length==2?WN(a[1]):1;if(n<0)return B;return l?t.slice(0,n):n?t.slice(-n):""}
function PT(a,k){if(!CT(a,1,1))return B;let n=T(EV(a[0]))|0;if(n<61||n>2958465)return H;let d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function VA(a){let v=EV(a[0]);if(X(v))throw v;if(v==null)throw E;let q=RC(a[1]);if(!q)throw B;return[v,q]}
const SM=(a,k)=>{let x=NM(a),s=0,m=x[0]||0;for(let v of x){s+=v;if(k==2&&v<m)m=v;if(k==3&&v>m)m=v}return k==0?N(s):k==1?x.length?N(s/x.length):A:m};
const G={
SUM:a=>SM(a,0),AVERAGE:a=>SM(a,1),MIN:a=>SM(a,2),MAX:a=>SM(a,3),
COUNT(a){let n=0;for(let x of a){let q=RC(x);if(q){for(let v of CL(q))if(K(v)==0)n++}else{try{let v=EV(x);if(K(v)==0)n++;else if(typeof v=="boolean"||K(v)==1&&!X(T(v)))n++}catch(e){}}}return n},
IF(a){if(!CT(a,2,3))return B;let c=O(EV(a[0]));return c?EV(a[1]):a.length==3?EV(a[2]):!1},
VLOOKUP(a){if(!CT(a,3,4))return B;let z=VA(a),v=z[0],q=z[1],c=WN(a[2]),p=a.length==4?O(EV(a[3])):!0;if(c<1)return B;if(c>q[3]-q[1]+1)return C;let k=LK(v,CL([2,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E:CV(q[1]+c-1,q[2]+k)},
INDEX(a){if(!CT(a,2,3))return B;let q=RC(a[0]);if(!q)return B;let r=WN(a[1]),c=1;if(a.length==3)c=WN(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return B;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return C;return CV(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(!CT(a,2,3))return B;let z=VA(a),t=1;if(a.length==3)t=Math.sign(WN(a[2]));let q=z[1];if(q[2]!=q[4]&&q[1]!=q[3])return E;let k=LK(z[0],CL(q),t);return k<0?E:k+1},
CONCAT(a){let s="";for(let x of a){let q=RC(x);for(let v of q?CL(q):[EV(x)])s+=S(v)}return s},
LEFT:a=>SD(a,!0),RIGHT:a=>SD(a,!1),
LEN(a){if(!CT(a,1,1))return B;return S(EV(a[0])).length},
DATE(a){if(!CT(a,3,3))return B;let p=a.map(WN);if(p[0]<1900||p[0]>9999)return H;let s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s<61||s>2958465?H:s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function EV(n){switch(n[0]){case 0:return n[1];case 1:return CV(n[1],n[2]);case 2:throw B;case 3:throw D;case 6:{if(n.length<4){let x=T(EV(n[2]));return n[1]=="-"?-x||0:x/100}return BI(n[1],EV(n[2]),EV(n[3]))}case 7:{let f=G[n[1]];return f?f(n[2]):D}}}
function BI(o,a,b){if(o=="&")return S(a)+S(b);if(o[0]>"/"&&o[0]<"^"){if(X(a))throw a;if(X(b))throw b;let c=Q(a,b);return eval("c"+(o=="="? "==":o=="<>"?"!=":o)+"0")}let x=T(a),y=T(b);if(o=="/")return y==0?A:N(x/y);if(o=="^"){if(x==0&&y==0)return H;if(x==0&&y<0)return A;let p=x**y;return p!=p?H:N(p)}return N(eval(x+o+"("+y+")"))}
function CO(s){if(s[0]=="'")return s.slice(1);if(s=="TRUE"||s=="FALSE")return s=="TRUE";if(s&&+s==s)return+s;return s}
function FV(v){if(X(v))return v.e;return K(v)==2?v?"TRUE":"FALSE":K(v)==1?JSON.stringify(v):v+""}
const{MAKEFUN_INPUT_DIR:ID="/input",MAKEFUN_OUTPUT_DIR:OD="/output"}=process.env;
function DP(g){let o=new Set();for(let t of g.s){if(t[0]==1){let y=M[t[2]*32+t[1]];if(y&&y.f)o.add(y)}else for(let y of FL)if(y.c>=t[1]&&y.c<=t[3]&&y.r>=t[2]&&y.r<=t[4])o.add(y)}return[...o]}
for(let id of F.readdirSync(ID).sort()){let tx=F.readFileSync(ID+"/"+id+"/workbook.txt","utf8");M={};let fo=[];
for(let ln of tx.split("\n").slice(0,-1)){let p=ln.split("\t"),a=cc(p[0]),ct=p[1],f=ct[0]=="=",cl={f,c:a[0],r:a[1],n:p[0]};if(f)cl.a=pf(ct.slice(1)),cl.s=RA;else cl.v=CO(ct);M[cl.r*32+cl.c]=cl;if(f)fo.push(cl)}
FL=fo;CI={};
for(let g of FL){let s=[],q=DP(g);while(q.length){let v=q.pop();if(v==g){CI[g.r*32+g.c]=1;break}if(s.includes(v))continue;s.push(v);q.push(...DP(v))}}
let d=OD+"/"+id;F.mkdirSync(d,{recursive:!0});F.writeFileSync(d+"/values.txt",fo.map(cl=>cl.n+"\t"+FV(CV(cl.c,cl.r))).join("\n")+"\n")}
