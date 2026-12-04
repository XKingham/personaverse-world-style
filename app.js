"use strict";(()=>{var g={quiz:{quizId:"world-style",version:"1.1.0",title:"你的生活气质更契合哪种世界风格",theme:"everyday-aesthetic",dimensions:["daily_tempo","visual_style","daily_ritual"],dimensionLabels:{daily_tempo:"生活节奏",visual_style:"审美偏好",daily_ritual:"日常仪式"},questions:[{id:"q01",prompt:"给居家周末选一种开场，你更喜欢？",options:[{id:"q01_o1",label:"早些开始，把想做的几件事顺手完成",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}},{id:"q01_o2",label:"挑一件看起来好看的物品，整理出喜欢的角落",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}},{id:"q01_o3",label:"为早餐和音乐安排一个舒服的小仪式",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:0}},{id:"q01_o4",label:"醒来后慢慢感受，再决定今天的节奏",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}}]},{id:"q02",prompt:"在陌生街区逛一间小店，你会？",options:[{id:"q02_o1",label:"留意材质、颜色和空间搭配",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:1}},{id:"q02_o2",label:"找个位置坐下来，认真享用一杯饮品",weights:{daily_tempo:0,visual_style:.5,daily_ritual:.5}},{id:"q02_o3",label:"不赶时间，慢慢看完再做决定",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q02_o4",label:"快速扫一遍，挑最感兴趣的体验",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}}]},{id:"q03",prompt:"你的旅行行李更像？",options:[{id:"q03_o1",label:"带上一样熟悉的小物，让旅途有固定仪式",weights:{daily_tempo:.5,visual_style:0,daily_ritual:.5}},{id:"q03_o2",label:"只带需要的东西，留出灵活空间",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q03_o3",label:"轻装高效，方便随时出发",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}},{id:"q03_o4",label:"几件搭配协调、喜欢摸起来质感好的物品",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:1}}]},{id:"q04",prompt:"一天结束前，什么最能让你放松？",options:[{id:"q04_o1",label:"暂停屏幕，让自己慢慢回到安静",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q04_o2",label:"把明天的重点安排好，安心收尾",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}},{id:"q04_o3",label:"点一盏灯，整理一个顺眼的小空间",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}},{id:"q04_o4",label:"泡茶、听歌或写几行日记",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:0}}]},{id:"q05",prompt:"餐桌上的小变化，你最容易注意？",options:[{id:"q05_o1",label:"上菜顺序和用餐节奏是否利落",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}},{id:"q05_o2",label:"餐具、灯光和颜色是否协调",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:1}},{id:"q05_o3",label:"大家是否坐得自在、聊得愉快",weights:{daily_tempo:0,visual_style:.5,daily_ritual:.5}},{id:"q05_o4",label:"食物本身和当下的味道",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}}]},{id:"q06",prompt:"你会怎样布置一张临时工作桌？",options:[{id:"q06_o1",label:"选择喜欢的纸品与配色，让空间有灵感",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:1}},{id:"q06_o2",label:"准备水杯、音乐或小零食，形成自己的节奏",weights:{daily_tempo:.5,visual_style:0,daily_ritual:.5}},{id:"q06_o3",label:"尽量保持简单，让注意力自然流动",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q06_o4",label:"只放需要的东西，便于快速开始",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}}]},{id:"q07",prompt:"下面哪种周日画面更吸引你？",options:[{id:"q07_o1",label:"按熟悉的步骤做一顿喜欢的饭",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:0}},{id:"q07_o2",label:"没有固定计划，走到哪算哪",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q07_o3",label:"办完几件小事后，余下时间都由自己安排",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}},{id:"q07_o4",label:"阳光落在书页、布料和植物上的舒适画面",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}}]},{id:"q08",prompt:"挑一份旅途纪念，你最想带走？",options:[{id:"q08_o1",label:"一本记录沿途见闻的小册子",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q08_o2",label:"方便日常使用的小物件",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}},{id:"q08_o3",label:"有独特质感、能融入空间的设计",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:1}},{id:"q08_o4",label:"能唤起旅行记忆的茶点或香气",weights:{daily_tempo:0,visual_style:.5,daily_ritual:.5}}]},{id:"q09",prompt:"你最喜欢哪种居住氛围？",options:[{id:"q09_o1",label:"动线清晰，做事不费劲",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}},{id:"q09_o2",label:"色彩与物件有自己的协调关系",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:1}},{id:"q09_o3",label:"每天都有一点熟悉的温柔程序",weights:{daily_tempo:.5,visual_style:0,daily_ritual:.5}},{id:"q09_o4",label:"简单自由，可以随时改变",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}}]},{id:"q10",prompt:"朋友来访时，你会怎样准备？",options:[{id:"q10_o1",label:"让空间看起来舒服、桌面布置好看",weights:{daily_tempo:.5,visual_style:1,daily_ritual:.5}},{id:"q10_o2",label:"准备一份小点心，让相聚有个开始",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:0}},{id:"q10_o3",label:"留意朋友的习惯，让大家都自在",weights:{daily_tempo:.5,visual_style:.5,daily_ritual:.5}},{id:"q10_o4",label:"先把安排和时间说清楚",weights:{daily_tempo:1,visual_style:.5,daily_ritual:.5}}]}],outcomes:[{id:"daily_tempo_high",label:"荷兰·顺路探索风",prototype:{daily_tempo:.85,visual_style:.5,daily_ritual:.5},freeSummary:`趣味风格映射：荷兰·顺路探索风。你喜欢把一天的重点排清楚，也愿意沿途发现新的小站点。对你来说，规划是给探索留出时间，而不是赶完清单。

这组灵感借用荷兰城市慢行路线的空间想象，讲的是出行与空间设计，不是荷兰人的统一生活方式。

国家/地区名称仅作娱乐象征；不概括当地居民、价值观或完整文化面貌，也不代表官方合作。`,posterTheme:"world-coral"},{id:"daily_tempo_low",label:"丹麦·舒适留白风",prototype:{daily_tempo:.35,visual_style:.5,daily_ritual:.5},freeSummary:`趣味风格映射：丹麦·舒适留白风。你容易被材质、色彩和空间之间的协调吸引，喜欢让常用物件也拥有自己的位置。

这里借用丹麦 hygge 概念中关于舒适氛围与日常感受的灵感，不把它当作所有丹麦人的统一生活方式。

国家/地区名称仅作娱乐象征；不代表当地居民性格、唯一文化面貌或官方合作。`,posterTheme:"world-violet"},{id:"visual_style_high",label:"日本·间与器物的日常风",prototype:{daily_tempo:.5,visual_style:.85,daily_ritual:.5},freeSummary:`趣味风格映射：日本·间与器物的日常风。你会用熟悉的小步骤为一天划出温柔边界，让器物、光线和停顿都参与生活。

灵感取自日本设计讨论中的“间”（ma）与空间留白意象；它只是审美线索，不概括日本人的日常生活或文化全貌。

国家/地区名称仅作娱乐象征；不代表当地居民性格、唯一文化面貌或官方合作。`,posterTheme:"world-mint"},{id:"visual_style_low",label:"葡萄牙·瓷砖与海岸光线风",prototype:{daily_tempo:.5,visual_style:.35,daily_ritual:.5},freeSummary:`趣味风格映射：葡萄牙·瓷砖与海岸光线风。你更喜欢保留空白，让颜色、纹理和当天的光线自然进入空间。

画面借用葡萄牙 azulejo 瓷砖的几何纹样与浅色墙面的视觉联想，只选取具体设计元素，不代表葡萄牙生活方式的全部。

国家/地区名称仅作娱乐象征；不概括当地居民、价值观或完整文化面貌，也不代表官方合作。`,posterTheme:"world-ink"},{id:"daily_ritual_high",label:"意大利·广场与日常场景风",prototype:{daily_tempo:.5,visual_style:.5,daily_ritual:.8},freeSummary:`趣味风格映射：意大利·广场与日常场景风。你欣赏不赶时间的生活质地，也愿意让一个固定的小仪式为普通日子定下节奏。

这里借用意大利历史城市广场作为公共空间设计的灵感，谈的是场所与日常场景，不推断当地居民如何生活。

国家/地区名称仅作娱乐象征；不代表唯一文化面貌、居民性格或官方合作。`,posterTheme:"world-citrus"},{id:"daily_ritual_low",label:"瑞典·自然材质与光影风",prototype:{daily_tempo:.5,visual_style:.5,daily_ritual:.3},freeSummary:`趣味风格映射：瑞典·自然材质与光影风。你很会留意一天里的颜色、声音和光线变化，喜欢把瞬间变成自己的记忆收藏。

这是一组以自然材质、窗边光线和季节变化为灵感的审美想象，不把它当成瑞典人的统一生活方式。

国家/地区名称仅作娱乐象征；不概括当地居民、价值观或完整文化面貌，也不代表官方合作。`,posterTheme:"world-indigo"}]},description:"匹配一种日常生活美学",edition:"免费在线版",resultArt:{daily_tempo_high:"./result-art/daily_tempo_high.webp?v=06abd8765d84b03e",daily_tempo_low:"./result-art/daily_tempo_low.webp?v=7edb06dbbcaf36a2",visual_style_high:"./result-art/visual_style_high.webp?v=7ac7017023a9e1bd",visual_style_low:"./result-art/visual_style_low.webp?v=d8cfe2a06f71757c",daily_ritual_high:"./result-art/daily_ritual_high.webp?v=6873a9ae23f49bfd",daily_ritual_low:"./result-art/daily_ritual_low.webp?v=7235e7a1a5619676"},directoryUrl:"https://xkingham.github.io/personaverse-hub/"};function z(e,t){return e<t?-1:e>t?1:0}function M(e,t,o){return e.reduce((r,s)=>{let n=t[s]-o[s];return r+n*n},0)}function x(e,t){let o=new Set(e.questions.map(i=>i.id)),s=Object.keys(t).filter(i=>!o.has(i));if(s.length)throw new Error(`Unknown question id: ${s.join(", ")}`);let n=e.questions.filter(i=>!(i.id in t));if(n.length)throw new Error(`Missing answers: ${n.map(i=>i.id).join(", ")}`);let l=Object.fromEntries(e.dimensions.map(i=>[i,0])),a={...l},u={...l};for(let i of e.questions){let p=new Set(i.options.map(c=>c.id)),y=i.options.find(c=>c.id===t[i.id]);if(!y||!p.has(t[i.id]))throw new Error(`Invalid option for question ${i.id}`);for(let c of e.dimensions){let _=i.options.map(h=>h.weights[c]);l[c]+=y.weights[c],a[c]+=Math.min(..._),u[c]+=Math.max(..._)}}return Object.fromEntries(e.dimensions.map(i=>{let p=u[i]-a[i];return[i,p===0?.5:Math.min(1,Math.max(0,(l[i]-a[i])/p))]}))}function k(e,t){if(!t.length)throw new Error("At least one outcome is required");let o=Object.keys(e);return t.map(r=>({outcome:r,distance:M(o,e,r.prototype)})).sort((r,s)=>r.distance-s.distance||z(r.outcome.id,s.outcome.id))[0].outcome}var v=e=>Math.round(e*100);function H(e,t){let o=Object.keys(e);return{overall:v(1-Math.sqrt(M(o,e,t)/o.length)),dimensions:o.map(r=>({id:r,answer:v(e[r]),reference:v(t[r]),similarity:v(1-Math.abs(e[r]-t[r]))}))}}function E(e){return e.trim().split(/\r?\n\s*\n/).map(t=>t.trim()).filter(Boolean)}var R={coral:"#edb09c",apricot:"#efc5a1",indigo:"#b6c3e5",ink:"#a6b3be",mint:"#bdd9c5",citrus:"#eed693",violet:"#d4c3e5",mist:"#cbd8dc",ocean:"#a7ccdb",rose:"#e6b8c2"};function q(e){return R[e.split("-").pop()??""]??R.coral}async function U(e,t,o,r=1){if(o)try{await o.decode()}catch{throw new Error("插画加载失败，请刷新页面后再生成海报。")}let s=document.createElement("canvas"),n=1080,l=1350;s.width=Math.round(n*r),s.height=Math.round(l*r);let a=s.getContext("2d");if(!a)throw new Error("此浏览器无法生成海报。");if(a.scale(s.width/n,s.height/l),a.fillStyle="#f5f1e8",a.fillRect(0,0,n,l),a.fillStyle="#202b3b",a.font="600 34px sans-serif",a.fillText("personaverse",88,112),a.font="30px sans-serif",a.fillText(e,88,212,904),a.fillStyle=q(t.posterTheme),o){let c=Math.max(904/o.naturalWidth,525/o.naturalHeight),_=904/c,h=525/c;a.drawImage(o,(o.naturalWidth-_)/2,(o.naturalHeight-h)/2,_,h,88,260,904,525),a.fillRect(88,785,904,16)}else a.beginPath(),a.arc(540,547,237,0,Math.PI*2),a.fill(),a.strokeStyle="#586473",a.lineWidth=3,a.beginPath(),a.ellipse(540,547,309,155,-.42,0,Math.PI*2),a.stroke(),a.fillStyle="#202b3b",a.textAlign="center",a.font="600 116px serif",a.fillText(Array.from(t.label)[0],540,583);a.fillStyle="#202b3b",a.textAlign="center",a.font="600 65px sans-serif",a.fillText(t.label,540,890,904),a.textAlign="left",a.font="32px sans-serif";let u=[],i="";for(let p of E(t.freeSummary)[0]??"")i&&a.measureText(i+p).width>895&&(u.push(i),i=""),i+=p;i&&u.push(i);for(let[p,y]of u.slice(0,5).entries()){let c=p===4&&u.length>5;a.fillText(c?y.slice(0,-1)+"…":y,88,991+p*50)}return a.font="24px sans-serif",a.fillText("仅供娱乐 · 每个人都有很多面",88,1262),s}async function P(e,t,o){let r=await U(e,t,o);return new Promise((s,n)=>{r.toBlob(l=>l?s(l):n(new Error("海报导出失败。")),"image/png")})}var C=`
  <section class="poster-preview" id="poster-preview" aria-labelledby="poster-title" hidden>
    <h2 id="poster-title" tabindex="-1">分享海报</h2>
    <p data-poster-status role="status"></p>
    <img data-poster-image alt="测评结果分享海报" width="1080" height="1350" hidden>
    <div class="poster-actions" data-poster-actions hidden>
      <a class="demo-primary" data-poster-download>下载 PNG</a>
      <button type="button" class="demo-secondary" data-poster-share hidden>分享图片</button>
      <a class="demo-secondary" data-poster-open target="_blank" rel="noopener noreferrer">打开原图</a>
    </div>
  </section>
`;function O(e,t,o,r,s){let n=e.querySelector("[data-poster]"),l=e.querySelector("#poster-preview"),a=l.querySelector("#poster-title"),u=l.querySelector("[data-poster-status]"),i=l.querySelector("[data-poster-image]"),p=l.querySelector("[data-poster-actions]"),y=l.querySelector("[data-poster-download]"),c=l.querySelector("[data-poster-open]"),_=l.querySelector("[data-poster-share]"),h;return n.addEventListener("click",async()=>{if(l.hidden=!1,n.setAttribute("aria-expanded","true"),a.focus(),!h){n.disabled=!0,u.textContent="正在生成海报…";try{let b=await P(o,r,s);if(!l.isConnected)return;if(h=URL.createObjectURL(b),i.src=h,i.hidden=!1,y.href=h,y.download=`personaverse-${t}.png`,c.href=h,p.hidden=!1,u.textContent="可下载 PNG，或长按图片保存。",typeof navigator.canShare=="function"&&typeof navigator.share=="function"){let L=[new File([b],y.download,{type:"image/png"})];navigator.canShare({files:L})&&(_.hidden=!1,_.addEventListener("click",async()=>{try{await navigator.share({files:L})}catch(T){T instanceof DOMException&&T.name==="AbortError"||(u.textContent="暂时无法分享，请下载 PNG 或长按图片保存。")}}))}}catch(b){u.textContent=h?"可下载 PNG，或长按图片保存。":b instanceof Error?b.message:"海报生成失败，请再试一次。"}finally{n.disabled=!1}}}),()=>{h&&URL.revokeObjectURL(h)}}var{quiz:f,description:W,edition:w,resultArt:A,directoryUrl:j}=g,m=(()=>{let e=document.querySelector("#app");if(!e)throw new Error("Demo root element is missing");return e})(),d=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),I=j?`<a class="demo-directory" href="${d(j)}">全部测评 <span aria-hidden="true">↗</span></a>`:"";function S(){let e=q(f.outcomes[0].posterTheme);m.innerHTML=`
    <header class="demo-header">
      <a class="demo-brand" href="./index.html" aria-label="测评首页"><span class="demo-mark" aria-hidden="true">P</span> PersonaVerse</a>
      <div class="demo-header-actions">${I}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-shell quiz-welcome">
      <div class="welcome-copy">
        <p class="welcome-details">${f.questions.length} 道单选题 · 约 2 分钟</p>
        <h1>${d(f.title)}</h1>
        <p class="welcome-description">${d(W)}。</p>
        <button type="button" class="demo-primary welcome-start" data-quiz="${d(f.quizId)}">开始测评 <span aria-hidden="true">→</span></button>
        <p class="welcome-details">无需注册 · 免费查看基础结果</p>
      </div>
      <div class="welcome-illustration" aria-hidden="true">
        <div class="welcome-ring"></div>
        <div class="welcome-core" style="background-color:${e}"></div>
      </div>
    </main>
    <footer class="demo-footer">结果仅供娱乐和自我观察。</footer>`,m.querySelector("[data-quiz]").addEventListener("click",()=>$(f))}function $(e,t=0,o={}){let r=e.questions[t];m.innerHTML=`
    <header class="demo-header"><button type="button" class="demo-back" data-home>← 返回测评首页</button><span class="demo-brand">personaverse</span><span class="demo-badge">${w}</span></header>
    <main class="demo-question"><div class="demo-step">${d(e.title)} <span>问题 ${t+1} / ${e.questions.length}</span></div><div class="demo-progress"><span style="width:${Math.round((t+1)/e.questions.length*100)}%"></span></div><div class="demo-eyebrow">QUESTION ${String(t+1).padStart(2,"0")}</div><h1>${d(r.prompt)}</h1><div class="demo-options">${r.options.map((s,n)=>`<button type="button" class="demo-option ${o[r.id]===s.id?"chosen":""}" data-option="${d(s.id)}" aria-pressed="${o[r.id]===s.id}"><span>${String.fromCharCode(65+n)}</span>${d(s.label)}</button>`).join("")}</div><p class="demo-error" role="alert" aria-live="polite"></p><div class="demo-controls"><button type="button" class="demo-secondary" data-prev ${t===0?"disabled":""}>← 上一题</button><button type="button" class="demo-primary" data-next>${t===e.questions.length-1?"查看我的结果":"下一题"} →</button></div><p class="demo-hint">没有标准答案。选那个最像此刻的你就好。</p></main><footer class="demo-footer">${w} · 答案只在当前页面内使用</footer>`,m.querySelectorAll("[data-option]").forEach(s=>s.addEventListener("click",()=>{o[r.id]=s.dataset.option,m.querySelectorAll("[data-option]").forEach(n=>{n.classList.remove("chosen"),n.setAttribute("aria-pressed","false")}),s.classList.add("chosen"),s.setAttribute("aria-pressed","true"),m.querySelector(".demo-error").textContent=""})),m.querySelector("[data-prev]")?.addEventListener("click",()=>{t>0&&$(e,t-1,o)}),m.querySelector("[data-next]")?.addEventListener("click",()=>{if(!o[r.id]){m.querySelector(".demo-error").textContent="先选一个答案，再继续吧。";return}if(t<e.questions.length-1){$(e,t+1,o);return}let s=x(e,o),n=k(s,e.outcomes);B(e,n,s)}),m.querySelector("[data-home]")?.addEventListener("click",S)}function V(e,t,o){return`<section class="match-details" aria-labelledby="match-title">
    <h2 id="match-title">各维度对照</h2>
    <p class="match-note">分数以 100 为满分。${o?"人物原型参考分由本站根据公开事迹设定。":"原型参考分由本站设定。"}</p>
    <table class="match-table" aria-label="作答与匹配原型的各维度分数">
      <thead><tr><th scope="col">维度</th><th scope="col">你的分数</th><th scope="col">原型分数</th><th scope="col">相似度</th></tr></thead>
      <tbody>${t.dimensions.map(({id:r,answer:s,reference:n,similarity:l})=>`<tr>
        <th scope="row">${d(e.dimensionLabels?.[r]??r)}${e.dimensionDescriptions?.[r]?`<small>${d(e.dimensionDescriptions[r])}</small>`:""}</th>
        <td>${s}</td><td>${n}</td><td>${l}%</td>
      </tr>`).join("")}</tbody>
    </table>
    <details class="match-method"><summary>相似度怎么算</summary>
      <p>维度相似度是满分减去该维度的绝对分差。整体相似度是满分减去所有维度分差的均方根，各维度等权。先计算再四舍五入，整体值以百分比显示。</p>
    </details>
  </section>`}function B(e,t,o){let r=q(t.posterTheme),s=Object.hasOwn(A,t.id)?A[t.id]:void 0,n=H(o,t.prototype),l=t.evidence;m.innerHTML=`
    <header class="demo-header">
      <button type="button" class="demo-back" data-home>← 返回测评首页</button>
      <div class="demo-header-actions">${I}<span class="demo-badge">${w}</span></div>
    </header>
    <main class="demo-result" style="--result-tone:${r}">
      <div class="demo-result-row">
        <div class="demo-result-heading">
          <p class="demo-result-kicker">${d(e.title)} · 测评结果</p>
          <h1 tabindex="-1">${d(t.label)}</h1>
          <p class="match-overview"><strong data-overall-match>${n.overall}%</strong><span>整体相似度</span></p>
        </div>
        ${s?`<figure class="demo-result-art" aria-hidden="true">
          <img data-result-art src="${d(s)}" width="768" height="512" alt="">
        </figure>`:""}
        <div class="demo-result-copy">
          <div class="demo-summary">${E(t.freeSummary).map(i=>`<p>${d(i)}</p>`).join("")}</div>
          ${l?`<p class="match-evidence">${d(l.note)} <a href="${d(l.url)}" target="_blank" rel="noopener noreferrer">${d(l.label)} ↗</a></p>`:""}
          <p class="demo-caveat">结果仅供娱乐和自我观察。</p>
          <button type="button" class="demo-primary" data-poster aria-controls="poster-preview" aria-expanded="false">保存或分享海报 ↓</button>
        </div>
      </div>
      ${C}
      ${V(e,n,!!l)}
      
    </main>
    <footer class="demo-footer">${w} · 不会上传你的答案 <span>© 2026 PersonaVerse</span></footer>`;let a=m.querySelector("[data-result-art]"),u=O(m,e.quizId,e.title,t,a);window.scrollTo(0,0),m.querySelector(".demo-result h1")?.focus({preventScroll:!0}),m.querySelector("[data-home]")?.addEventListener("click",()=>{u(),S()})}S();})();
