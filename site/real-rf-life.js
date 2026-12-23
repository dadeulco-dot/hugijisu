/* 실제로 분석한 제품 11042종 — 개발 결과 제품숫자 JSON(새 방식 · probHalf) 그대로 · 맥 make_real_analyzed.py 로 모음(마지막 계산 2026-12-24)
   제품마다 day(계산한 날) · tpl(분류 틀) · 초기 불량(k defect)에 defect:true. 육아 제품은 육아 목록(real-beauty.js)을 받은 뒤 붙음. safety 칸은 개발 safety apply 뒤에 생김 */
((D)=>{const R=window.RF||(window.RF={day:D.day,calc:D.calc,p:{}}),T=D.T,W=D.W,K=['m','g','b','mm','mg','mb'];for(const id in D.p){const y=D.p[id],[cs,es]=T[y.t],no=y._no||[];
if(!no.includes('cats'))y.cats=cs.map((s,i)=>{const n=y.c[i],o={k:s[0],name:s[1]};K.forEach((k,j)=>o[k]=n[j]);o.pts=s[4].map((q,j)=>[q[0],q[1],...n[6+j]]);if(s[2])o.defect=true;if(s[3])o.time=true;return o});
if(!no.includes('exp'))y.exp=es.map((s,i)=>{const n=y.e[i];return {name:s[0],m:n[0],pts:s[1].map((q,j)=>[q[0],q[1],n[1+j]])}});
if(y.w)y.exclWhy=y.w.map(([i,n])=>[W[i],n]);delete y.t;delete y.c;delete y.e;delete y.w;delete y._no;R.p[id]=y}if(D.day>R.day)R.day=D.day})({"day":"2026-12-24","calc":"new","T":[],"W":[],"p":{}});window.RFP_life=1;
