const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/reader.CG6LrLxK.js","_astro/preload-helper.BlTxHScW.js"])))=>i.map(i=>d[i]);
import{_ as u}from"./preload-helper.BlTxHScW.js";const $=/[國雲風龍蟬聲陸車門馬鳥魚東長見說時間無為來個這裡後過還進遠邊點電頭題顏願飛鄉親愛夢樓蘭劍書畫筆萬與齊龜歲殘燈燭淚濕滿灑塵緣憶懷驚嘆舊歸辭亂離難誰謝識讀聽寫語論談記賦嶽]/,m=/[国见说时无来这个后过还进远边点电头题颜愿飞乡亲爱梦楼兰剑书画笔万与齐龟岁残灯烛泪湿满洒尘缘忆怀惊叹旧归辞乱离难谁谢识读听写语论谈记]/;function t(n){return n.replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a])}let v=null;async function h(){return v||(v=(await u(()=>import("./full.DZVBVfpd.js"),[])).Converter({from:"t",to:"cn"})),v}function f(n,a){n.innerHTML=`<div class="empty-state"><strong>${t(a)}</strong>可能链接不完整，或该篇未收录。<div class="links"><a class="btn" href="/browse/">去浏览</a><a class="btn" href="/search/">去检索</a></div></div>`}async function g(){const n=document.getElementById("poemMount");if(!n)return;const a=new URLSearchParams(location.search),s=a.get("id"),r=Number(a.get("s"));if(!s||!Number.isInteger(r)||r<0){f(n,"缺少诗篇编号");return}try{const o=await fetch(`/data/v1/text/${String(r).padStart(4,"0")}.json`,{cache:"force-cache"});if(!o.ok)throw new Error(String(o.status));const e=(await o.json()).find(d=>d.i===s);if(!e){f(n,"没有找到这首诗");return}const c=await h(),i={t:c(e.t),a:c(e.a),p:e.p.map(c)};y(n,e,i);const{initReader:p}=await u(async()=>{const{initReader:d}=await import("./reader.CG6LrLxK.js");return{initReader:d}},__vite__mapDeps([0,1]));p(n),document.title=`${i.t} · ${i.a} · 中华古诗词`;const l=document.querySelector('meta[name="description"]');l&&l.setAttribute("content",`${e.d} · ${i.a}《${i.t}》：${i.p[0]||""}`)}catch{f(n,"诗篇载入失败")}}function y(n,a,s){const r=a.p.length>8,o=`${a.t}${a.a}${a.p.join("")}`,b=a.s?a.s==="trad"||a.s==="mixed":$.test(o),e=a.s?a.s==="simp"||a.s==="mixed":m.test(o),c=a.f??(b?"simp":e?"trad":""),i=c==="simp"?"简体":"繁体",p=`/poem/?id=${encodeURIComponent(a.i)}&s=${new URLSearchParams(location.search).get("s")}`;n.innerHTML=`
  <div class="breadcrumb" style="padding-top:26px"><a href="/">首页</a> <span>/</span> <a href="/browse/">浏览</a> <span>/</span> ${t(a.g)} <span>/</span> <span data-script-text="title" data-original="${t(a.t)}">${t(s.t)}</span></div>
  <section class="poem-head">
    <h1 data-script-text="title" data-original="${t(a.t)}">${t(s.t)}</h1>
    <div class="by">${t(a.d)} · <span data-script-text="author" data-original="${t(a.a)}">${t(s.a)}</span><span>·</span>${t(a.g)}</div>
    <div class="toolbar">
      <button class="btn" data-action="pinyin" aria-pressed="false">拼音</button>
      <button class="btn" data-action="metre" aria-pressed="false" disabled title="该篇来自全量库，暂无平仄数据">平仄</button>
      <button class="btn" data-action="script" data-first-target="${c}" data-can-simp="${b}" data-can-trad="${e}" aria-pressed="false"${c?"":' hidden disabled title="本篇简繁同形"'}>${i}</button>
      <button class="btn" data-action="vertical">竖排</button>
      <span class="sep"></span>
      <button class="btn" data-action="speech">▶ 朗读</button>
      <button class="btn" data-action="fav" data-fav-id="${t(a.i)}" data-fav-title="${t(s.t)}" data-fav-author="${t(s.a)}" data-fav-dynasty="${t(a.d)}" data-fav-genre="${t(a.g)}" data-fav-first="${t(s.p[0]||"")}" data-fav-href="${t(p)}"><span data-fav-star>☆</span> 收藏</button>
      <span class="sep"></span>
      <button class="btn primary" data-action="recite">开始背诵</button>
    </div>
  </section>
  <section class="poem-body">
    <div class="poem-lines ${r?"long":""}" data-poem-lines>
      ${s.p.map((l,d)=>`<span class="verse" data-action="reveal" data-hint="${t(l.slice(0,1))}" data-original="${t(a.p[d]||"")}" data-line="${d}">${t(l)}</span>`).join("")}
    </div>
  </section>
  <div class="recite-tip">背诵模式 · 点击任意一句显示答案</div>
  <div class="pinyin-hint">拼音按上下文取音。</div>
  <div class="recite-panel">
    <div class="row"><span>默写练习</span><span>标点可省略，按字比对</span></div>
    <textarea class="input" placeholder="在这里默写，标点可省略……" data-recite-input></textarea>
    <div style="display:flex; gap:10px; align-items:center; margin-top:10px; flex-wrap:wrap">
      <button class="btn primary" data-action="check" style="font-size:12px">比对</button>
      <button class="btn" data-action="hint" style="font-size:12px">首字提示</button>
      <span style="font-size:11px;color:var(--ink-3)">错字标红，结果只保存在本机</span>
    </div>
    <div class="feedback" data-feedback></div>
  </div>
  <section class="poem-extra" id="notes">
    <div class="tabs"><span class="tab active">注释</span></div>
    <div class="tab-panel active">
      <div class="empty-state" style="padding:28px 0"><strong>该篇来自全量库，暂无校订注释</strong>精讲注释按首批 600 首逐步补充。<div class="links"><a class="btn" href="/about/#report">提交纠错</a></div></div>
      <div class="famous"><span class="lab">摘句</span>${t(s.p[0]||"")}</div>
    </div>
  </section>
  <div class="mobile-bar">
    <button class="mb primary" data-action="recite"><b>诵</b><span>背诵</span></button>
    <button class="mb" data-action="speech"><b>听</b><span>朗读</span></button>
    <button class="mb" data-action="fav" data-fav-id="${t(a.i)}" data-fav-title="${t(s.t)}" data-fav-author="${t(s.a)}" data-fav-dynasty="${t(a.d)}" data-fav-genre="${t(a.g)}" data-fav-first="${t(s.p[0]||"")}" data-fav-href="${t(p)}"><b data-fav-star>☆</b><span>收藏</span></button>
  </div>`}g();
