"use strict";

// 모든 데이터는 로컬 script로 읽습니다. fetch, 서버, 외부 라이브러리가 필요하지 않습니다.
(() => {
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt = (n, digits = 1) => n == null ? "정보 없음" : Number(n).toLocaleString("ko-KR", {maximumFractionDigits: digits});
  const valueText = (n, unit = "", digits = 1) => n == null ? "정보 없음" : `${fmt(n, digits)}${unit}`;
  const norm = (s) => String(s ?? "").toLowerCase().replace(/\s/g, "");
  const STORAGE = "daehak-eodigano-v1";
  let storageAvailable = true;
  function readSaved() {
    try { const raw = JSON.parse(localStorage.getItem(STORAGE) || "{}"); return raw && typeof raw === "object" ? raw : {}; }
    catch { storageAvailable = false; return {}; }
  }
  const saved = readSaved();
  const REGIONS = ["서울","부산","대구","인천","전남광주","대전","울산","세종","경기","강원","충북","충남","전북","경북","경남","제주"];
  const FIELDS = [
    ["computer","💻 컴퓨터·AI",["컴퓨터","소프트웨어","데이터","인공지능","AI","정보보안","정보통신","사이버","IT융합"]],
    ["machine","🤖 기계·전자",["기계","전자","전기","로봇","반도체","메카트로닉스","자동차","모빌리티","제어"]],
    ["architecture","🏗️ 건축·환경",["건축","환경","토목","도시","조경","건설","공간","에너지"]],
    ["ocean","🌊 해양·물류",["해양","물류","항만","해운","조선","항해","수산","선박","유통","무역"]],
    ["health","🩺 의료·건강",["간호","의학","의예","약학","약과학","치의","한의","치위생","치기공","보건","치료","재활","임상","방사선","응급","건강","의료","안경"]],
    ["education","🧑‍🏫 교육",["교육","사범","유아","아동보육","초등","특수교육"]],
    ["business","💰 경영·경제",["경영","경제","회계","금융","세무","통상","무역","유통","비즈니스","보험"]],
    ["design","🎨 디자인·미술",["디자인","미술","조형","회화","공예","패션","만화","애니메이션","시각","웹툰"]],
    ["media","🎬 미디어·방송",["미디어","방송","영상","영화","언론","광고","콘텐츠","커뮤니케이션","사진"]],
    ["language","🌏 외국어·국제",["영어","영문","중국","중어","일본","일어","독어","독일","불어","프랑스","스페인","러시아","아랍","외국어","통번역","국제","글로벌"]],
    ["life","🧬 생명·식품",["생명","바이오","식품","영양","생물","동물","축산","원예","농업","식물","조리"]],
    ["social","⚖️ 사회·행정·법",["사회","행정","법학","법무","경찰","정치","복지","심리","상담","공공","소방","군사"]],
    ["sports","⚽ 체육·스포츠",["체육","스포츠","운동","태권도","레저","골프","무도"]],
    ["science","🔬 수학·과학",["수학","통계","물리","화학","천문","지구","과학","자연","신소재","재료"]],
    ["humanities","📚 인문·역사",["인문","역사","사학","철학","국어","국문","문예","문학","고고","문화유산","종교","신학"]],
    ["music","🎵 음악·공연",["음악","공연","성악","기악","작곡","피아노","연극","무용","뮤지컬","실용음악","연기"]]
  ];
  const SUBJECTS = {
    "국어":["국어","국문","문학","문예","언론","미디어"],
    "수학":["수학","통계","데이터","컴퓨터","인공지능","경제","금융","AI"],
    "영어":["영어","영문","국제","글로벌","통번역","항공","무역"],
    "사회":["사회","행정","정치","경제","경영","법학","복지","심리"],
    "역사":["역사","사학","고고","문화유산","인문"],
    "물리":["물리","기계","전자","전기","반도체","항공","로봇","에너지"],
    "화학":["화학","신소재","재료","약학","식품","환경","에너지"],
    "생명과학":["생명","생물","바이오","간호","의학","의예","식품","동물","보건"],
    "지구과학":["지구","지질","해양","천문","대기","환경","자원"],
    "정보":["컴퓨터","소프트웨어","데이터","인공지능","AI","정보","사이버"],
    "미술":["미술","디자인","회화","조형","공예","건축","웹툰","애니메이션"],
    "음악":["음악","성악","기악","피아노","작곡","공연","뮤지컬"],
    "체육":["체육","스포츠","운동","태권도","재활","레저"]
  };
  const EXPERIENCES = [
    [["코딩","프로그래밍","개발","해커톤","앱","알고리즘","컴퓨터"],["컴퓨터","소프트웨어","정보","데이터","인공지능","AI"],"코딩·개발"],
    [["봉사","멘토링","돌봄","요양"],["사회복지","복지","간호","교육","상담","보건"],"봉사·돌봄"],
    [["학생회","토론","모의유엔","정치","리더십"],["행정","정치","법학","사회","경영","국제"],"학생회·토론"],
    [["영상","편집","방송","유튜브","사진","영화"],["영상","방송","미디어","영화","광고","사진","콘텐츠"],"영상·방송"],
    [["로봇","메이커","기계","전자","아두이노","발명"],["기계","전자","전기","로봇","메카트로닉스","반도체"],"로봇·제작"],
    [["실험","과학탐구","화학","연구"],["화학","생명","과학","바이오","물리","신소재"],"과학·실험"],
    [["생명","생물","의료","간호","건강"],["생명","바이오","간호","의학","보건","치료"],"생명·건강"],
    [["그림","디자인","미술","웹툰","일러스트"],["미술","디자인","만화","웹툰","애니메이션","조형"],"미술·디자인"],
    [["밴드","합창","악기","음악","댄스","연극","공연"],["음악","공연","연극","무용","뮤지컬","연기"],"음악·공연"],
    [["운동","축구","야구","체육","스포츠","태권도"],["체육","스포츠","운동","레저","태권도"],"체육·운동"],
    [["창업","경제","경영","마케팅","판매","투자"],["경영","경제","회계","금융","비즈니스","유통","광고"],"경제·창업"],
    [["영어","외국어","번역","국제","여행"],["영어","외국어","통번역","국제","글로벌","관광"],"외국어·국제"],
    [["환경","기후","생태","분리수거","해양"],["환경","생태","해양","에너지","지구","조경"],"환경·생태"],
    [["독서","글쓰기","역사","문학","철학"],["국문","문학","문예","역사","사학","철학","인문"],"독서·인문"],
    [["요리","조리","제과","제빵","식품"],["식품","조리","영양","외식","제과","제빵"],"요리·식품"],
    [["건축","설계","도시"],["건축","토목","도시","건설","공간"],"건축·설계"]
  ];
  const validArray = (a, allowed) => Array.isArray(a) ? [...new Set(a.filter(x => allowed.includes(x)))] : [];
  const validChoice = (v, choices, fallback) => choices.includes(v) ? v : fallback;
  const stringValue = (v, max = 300) => typeof v === "string" ? v.slice(0,max) : "";
  const previous = saved.inputs || {};
  let inputs = {
    grade: stringValue(previous.grade,10) || "3.5",
    system: validChoice(previous.system,["5","9"],"9"),
    regions: validArray(previous.regions,REGIONS),
    fields: validArray(previous.fields,FIELDS.map(x => x[0])),
    subjects: validArray(previous.subjects,Object.keys(SUBJECTS)),
    experience: stringValue(previous.experience),
    establishment: validChoice(previous.establishment,["all","public","private"],"all"),
    query: stringValue(previous.query,100),
    sort: validChoice(previous.sort,["fit","grade","competition","capacity"],"fit")
  };
  let universityScope = null;
  const rows = ADMISSIONS.map((row, id) => ({...row, id}));
  const rowById = new Map(rows.map(r => [r.id,r]));
  const favoriteRows = new Set(Array.isArray(saved.favoriteRows) ? saved.favoriteRows.filter(id => Number.isInteger(id) && rowById.has(id)) : []);
  const schoolMap = new Map();
  for (const row of rows) {
    if (!schoolMap.has(row.대학명)) schoolMap.set(row.대학명,{name:row.대학명,region:row.지역,establishment:row.설립,departments:new Set(),info:UNIV_INFO[row.대학명] || {}});
    schoolMap.get(row.대학명).departments.add(row.모집단위);
  }
  const schools = [...schoolMap.values()];
  const favoriteSchools = new Set(Array.isArray(saved.favoriteSchools) ? saved.favoriteSchools.filter(n => schoolMap.has(n)) : []);
  let compareIds = [];
  const explore = {query:"",regions:["부산"],establishment:"all",sort:"competition",onlyFavorites:false};
  const PAGE_SIZE = 10;
  let limits = {safe:PAGE_SIZE,match:PAGE_SIZE,reach:PAGE_SIZE};
  let activeTab = "recommend";
  let toastTimer;
  function toast(text) {
    $("#toast").textContent = text; $("#toast").classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $("#toast").classList.remove("show"),2500);
  }
  function persist() {
    try { localStorage.setItem(STORAGE,JSON.stringify({inputs,favoriteRows:[...favoriteRows],favoriteSchools:[...favoriteSchools]})); }
    catch { if (storageAvailable) toast("브라우저 저장을 사용할 수 없어 이번 화면에서만 유지돼요."); storageAvailable=false; }
  }
  function chipMarkup(value,label,selected) { return `<button type="button" class="chip" data-value="${esc(value)}" aria-pressed="${selected}">${esc(label)}</button>`; }
  function renderChips() {
    $("#rec-regions").innerHTML = REGIONS.map(r => chipMarkup(r,r === "전남광주" ? "전남·광주" : r,inputs.regions.includes(r))).join("");
    $("#field-chips").innerHTML = FIELDS.map(([key,label]) => chipMarkup(key,label,inputs.fields.includes(key))).join("");
    $("#subject-chips").innerHTML = Object.keys(SUBJECTS).map(s => chipMarkup(s,s,inputs.subjects.includes(s))).join("");
    $("#explore-regions").innerHTML = REGIONS.map(r => chipMarkup(r,r === "전남광주" ? "전남·광주" : r,explore.regions.includes(r))).join("");
  }
  function syncInputs() {
    $("#grade").value = inputs.grade; $("#grade").max = inputs.system;
    $("#grade-system").value = inputs.system;
    $("#experience").value = inputs.experience;
    $("#rec-establishment").value = inputs.establishment;
    $("#department-query").value = inputs.query;
    $("#rec-sort").value = inputs.sort;
  }
  function readInputs() {
    Object.assign(inputs,{grade:$("#grade").value,system:$("#grade-system").value,experience:$("#experience").value,establishment:$("#rec-establishment").value,query:$("#department-query").value,sort:$("#rec-sort").value});
    persist();
  }
  function switchTab(tab, focus = false) {
    activeTab = tab;
    for (const button of document.querySelectorAll(".tabs [data-tab]")) {
      const selected = button.dataset.tab === tab;
      button.setAttribute("aria-selected",String(selected)); button.tabIndex = selected ? 0 : -1;
      $("#panel-" + button.dataset.tab).hidden = !selected;
      if(selected && focus) button.focus();
    }
    if(tab === "favorites") renderFavorites();
    if(tab === "explore") renderExplore();
  }
  function interpolate(x,xs,ys) {
    if(x <= xs[0]) return ys[0];
    if(x >= xs[xs.length-1]) return ys[ys.length-1];
    const hi = xs.findIndex(v => v >= x), lo = hi-1;
    return ys[lo] + (x-xs[lo])/(xs[hi]-xs[lo])*(ys[hi]-ys[lo]);
  }
  function gradeToNine(grade) {
    const percentile = interpolate(grade,[1,2,3,4,5],[5,22,50,78,95]);
    return interpolate(percentile,[2,7.5,17,31.5,50,68.5,83,92.5,98],[1,2,3,4,5,6,7,8,9]);
  }
  function matchesEstablishment(value, filter) { return filter === "all" || (filter === "private" ? value === "사립" : ["국립","공립","국립대법인","특별법국립"].includes(value)); }
  const containsAny = (text,words) => words.some(word => text.includes(norm(word)));
  function scoringRules() {
    const rules=[];
    for(const [key,label,words] of FIELDS) if(inputs.fields.includes(key)) rules.push({words,points:3,label:`관심 ${label.replace(/^\S+\s/,"")} +3`});
    for(const subject of inputs.subjects) rules.push({words:SUBJECTS[subject],points:2,label:`과목 ${subject} +2`});
    const experience = norm(inputs.experience);
    for(const [triggers,words,label] of EXPERIENCES) if(containsAny(experience,triggers)) rules.push({words,points:1.5,label:`경험 ${label} +1.5`});
    return rules;
  }
  function computeRecommendations() {
    const entered = Number(inputs.grade);
    if(!inputs.grade || !Number.isFinite(entered) || entered < 1 || entered > Number(inputs.system)) return {invalid:true};
    const grade = inputs.system === "5" ? gradeToNine(entered) : entered;
    const hasInterests = inputs.fields.length > 0 || inputs.subjects.length > 0 || inputs.experience.trim().length > 0;
    const rules = scoringRules();
    const groups = {safe:[],match:[],reach:[]};
    const fitCache = new Map();
    for (const row of rows) {
      if(universityScope && row.대학명 !== universityScope) continue;
      if(inputs.regions.length && !inputs.regions.includes(row.지역)) continue;
      if(!matchesEstablishment(row.설립,inputs.establishment)) continue;
      if(inputs.query && !norm(row.모집단위).includes(norm(inputs.query))) continue;
      if(!Number.isFinite(row.컷70)) continue;
      const difference = grade-row.컷70;
      let group = difference <= -0.5 + 1e-9 ? "safe" : difference <= 0.5 + 1e-9 ? "match" : difference <= 1 + 1e-9 ? "reach" : null;
      if(!group) continue;
      let fit = fitCache.get(row.모집단위);
      if(!fit) {
        const name=norm(row.모집단위), matched=rules.filter(rule => containsAny(name,rule.words));
        const score = Math.min(6.5,matched.reduce((sum,rule) => sum+rule.points,0));
        fit = {percent:Math.round(score/6.5*100),reasons:matched.map(rule => rule.label)};
        fitCache.set(row.모집단위,fit);
      }
      if(hasInterests && fit.percent === 0) continue;
      groups[group].push({row,fit,difference});
    }
    const fallback = (a,b) => Math.abs(a.difference)-Math.abs(b.difference) || a.row.대학명.localeCompare(b.row.대학명,"ko") || a.row.id-b.row.id;
    const compare = inputs.sort === "grade" ? fallback : inputs.sort === "competition" ? (a,b) => (a.row.경쟁률 ?? Infinity)-(b.row.경쟁률 ?? Infinity) || fallback(a,b) : inputs.sort === "capacity" ? (a,b) => (b.row.모집인원 ?? -Infinity)-(a.row.모집인원 ?? -Infinity) || fallback(a,b) : (a,b) => b.fit.percent-a.fit.percent || fallback(a,b);
    Object.values(groups).forEach(group => group.sort(compare));
    return {grade,groups,hasInterests};
  }
  function starRowButton(id) {
    const active=favoriteRows.has(id), row=rowById.get(id);
    return `<button type="button" class="star-button" data-star-row="${id}" aria-pressed="${active}" aria-label="${esc(row.대학명+' '+row.모집단위)} 관심 학과 ${active?'해제':'저장'}" title="관심 학과 ${active?'해제':'저장'}">${active?'★':'☆'}</button>`;
  }
  function admissionCard(item,{favorite=false}={}) {
    const {row,fit} = item;
    return `<article class="admission-card" data-row-id="${row.id}">${starRowButton(row.id)}<p class="school-name">${esc(row.대학명)}</p><h4>${esc(row.모집단위)}</h4><p class="admission-type">${esc(row.전형명)}</p><div class="tags"><span class="tag">${esc(row.지역)}</span><span class="tag">${esc(row.설립)}</span><span class="tag">${esc(row.계열)}</span>${!favorite && inputs.system==='5'?'<span class="tag converted">환산 비교</span>':''}</div><div class="card-stats"><div><span>70% 컷</span><strong class="cut">${valueText(row.컷70,'등급',2)}</strong></div><div><span>경쟁률</span><strong>${valueText(row.경쟁률,':1',2)}</strong></div><div><span>모집인원</span><strong>${valueText(row.모집인원,'명',0)}</strong></div></div>${fit?`<div class="fit-label"><span>나와의 어울림</span><strong>${fit.percent}%</strong></div><div class="bar-track" role="meter" aria-label="어울림" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${fit.percent}"><span style="width:${fit.percent}%"></span></div><p class="fit-reasons">${fit.reasons.length?esc(fit.reasons.join(' · ')):'관심 분야·과목·경험을 입력하면 어울림을 계산해요.'}</p>`:''}</article>`;
  }
  function empty(title,description,icon="⌕") { return `<div class="empty-state"><span class="empty-icon">${icon}</span><strong>${esc(title)}</strong><p>${esc(description)}</p></div>`; }
  function renderRecommendations(reset = true) {
    if(reset) limits={safe:PAGE_SIZE,match:PAGE_SIZE,reach:PAGE_SIZE};
    const result=computeRecommendations(), root=$("#recommend-results");
    const warning='<div class="notice">⚠️ 합격 가능/불가능이 아니라 2026학년도 70% 컷과 비교한 참고치예요. 환산등급은 대학마다 계산 방식이 달라요.</div>';
    const scope=universityScope?`<div class="university-scope"><span>${esc(universityScope)} 학과만 보고 있어요</span><button type="button" class="text-button" id="clear-scope">✕ 전체 대학 보기</button></div>`:'';
    if(result.invalid) { root.innerHTML=warning+scope+empty("내신 등급을 확인해 주세요",`선택한 ${inputs.system}등급제의 1.0~${inputs.system}.0 사이 숫자를 입력해 주세요.`); return; }
    const all=Object.values(result.groups).flat();
    const topMap=new Map();
    for(const item of all) {
      if(!topMap.has(item.row.모집단위)) topMap.set(item.row.모집단위,{name:item.row.모집단위,percent:item.fit.percent,universities:new Set()});
      topMap.get(item.row.모집단위).universities.add(item.row.대학명);
    }
    const top=[...topMap.values()].sort((a,b) => b.percent-a.percent || b.universities.size-a.universities.size || a.name.localeCompare(b.name,"ko")).slice(0,5);
    const topHTML=top.length?`<div class="top-five"><h3>🎯 나와 어울리는 학과 TOP 5</h3><div class="chips">${top.map(t=>`<button type="button" class="chip" data-top-department="${esc(t.name)}">${esc(t.name)} <strong>${t.percent}%</strong><small>${t.universities.size}곳</small></button>`).join('')}</div></div>`:'';
    const conversion=inputs.system==='5'?`<div class="notice conversion-notice">내 5등급제 ${fmt(Number(inputs.grade),2)}등급을 9등급제 ${fmt(result.grade,2)}등급으로 바꿔 비교했어요. 대략적인 환산이라 참고만 해요.</div>`:'';
    const headings={safe:['안정','여유 있게 살펴봐요','●'],match:['적정','내 등급과 비슷해요','●'],reach:['도전','한 걸음 더 도전해요','●']};
    const columns=Object.entries(result.groups).map(([key,items])=>`<section class="recommend-column ${key}"><div class="column-heading"><h3>${headings[key][2]} ${headings[key][0]} <span>${fmt(items.length,0)}건</span></h3><small>${headings[key][1]}</small></div>${items.slice(0,limits[key]).map(item=>admissionCard(item)).join('') || '<div class="empty-state column-empty">조건에 맞는 학과가 없어요.</div>'}${items.length>limits[key]?`<button type="button" class="more-button" data-more="${key}">더 보기 +10 <span>(${limits[key]}/${items.length})</span></button>`:''}</section>`).join('');
    root.innerHTML=warning+conversion+scope+`<div class="results-toolbar"><h3>나를 위한 학과 리포트 <span class="blue">${fmt(all.length,0)}</span></h3><span>대학·전형·모집단위별 결과예요</span></div>`+topHTML+(all.length?`<div class="recommend-columns">${columns}</div>`:empty("조건에 맞는 학과를 찾지 못했어요","지역·분야·학과 검색을 넓혀 보세요. 경험은 코딩, 봉사, 영상 등 구체적인 활동으로 적어주세요."));
  }
  function isFavoriteSchool(name) { return favoriteSchools.has(name) || [...favoriteRows].some(id => rowById.get(id).대학명 === name); }
  const METRICS = [
    {key:'신입생경쟁률',label:'신입생 경쟁률',max:20,color:'#4776e8',unit:':1',digits:1},
    {key:'취업률',label:'취업률',max:100,color:'#35a68e',unit:'%',digits:1},
    {key:'등록금',label:'연 평균 등록금',max:1000,color:'#9b80d5',unit:'만원',digits:1},
    {key:'장학금',label:'1인 연간 장학금',max:800,color:'#eba64b',unit:'만원',digits:1},
    {key:'기숙사',label:'기숙사 수용률',max:100,color:'#52a6c5',unit:'%',digits:1}
  ];
  function metricMarkup(info,m) {
    const n=info[m.key] ?? null;
    return `<div class="university-metric"><div class="metric-label"><span>${m.label}</span><strong class="${n==null?'missing':''}">${valueText(n,m.unit,m.digits)}</strong></div>${n==null?'':`<div class="bar-track" role="meter" aria-label="${m.label}, 막대 기준 ${m.max}${m.unit}" aria-valuemin="0" aria-valuemax="${m.max}" aria-valuenow="${Math.min(m.max,Math.max(0,n))}" aria-valuetext="${esc(valueText(n,m.unit,m.digits))}"><span style="width:${Math.min(100,Math.max(0,n/m.max*100))}%;background:${m.color}"></span></div>`}</div>`;
  }
  function universityCard(school) {
    const {name,region,establishment,departments,info}=school, starred=favoriteSchools.has(name);
    return `<article class="university-card"><div class="university-title"><h3>${esc(name)}</h3><button type="button" class="star-button" data-star-school="${esc(name)}" aria-pressed="${starred}" aria-label="${esc(name)} 관심 대학 ${starred?'해제':'저장'}">${starred?'★':'☆'}</button></div><div class="tags"><span class="tag">${esc(region)}</span><span class="tag">${esc(establishment)}</span><span class="tag">재학생 ${valueText(info.재학생,'명',0)}</span><span class="tag">모집단위 ${departments.size}개</span></div>${METRICS.map(m=>metricMarkup(info,m)).join('')}<button type="button" class="recommend-university" data-recommend-school="${esc(name)}">🎯 이 대학 학과 추천 <span>↗</span></button></article>`;
  }
  function renderExplore() {
    const filtered=schools.filter(s=>(!explore.query || norm(s.name).includes(norm(explore.query))) && (!explore.regions.length || explore.regions.includes(s.region)) && matchesEstablishment(s.establishment,explore.establishment) && (!explore.onlyFavorites || isFavoriteSchool(s.name)));
    const mapping={competition:['신입생경쟁률',-1],employment:['취업률',-1],tuition:['등록금',1],scholarship:['장학금',-1],dormitory:['기숙사',-1]};
    filtered.sort((a,b)=>{
      if(explore.sort==='name') return a.name.localeCompare(b.name,'ko');
      const [key,direction]=mapping[explore.sort], av=a.info[key],bv=b.info[key];
      if(av==null && bv==null) return a.name.localeCompare(b.name,'ko');
      if(av==null) return 1; if(bv==null) return -1;
      return (av-bv)*direction || a.name.localeCompare(b.name,'ko');
    });
    $('#university-total').textContent=`🎓 ${filtered.length}개 대학`;
    $('#university-grid').innerHTML=filtered.length?filtered.map(universityCard).join(''):empty('조건에 맞는 대학이 없어요','지역 선택이나 대학 이름 검색을 바꿔 보세요.');
  }
  function updateFavoriteCount() { $('#favorite-count').textContent=favoriteRows.size+favoriteSchools.size; }
  function refreshStars() {
    document.querySelectorAll('[data-star-row]').forEach(button=>{
      const id=Number(button.dataset.starRow),row=rowById.get(id),on=favoriteRows.has(id);
      button.setAttribute('aria-pressed',String(on));button.textContent=on?'★':'☆';
      button.setAttribute('aria-label',`${row.대학명} ${row.모집단위} 관심 학과 ${on?'해제':'저장'}`);
      button.title=`관심 학과 ${on?'해제':'저장'}`;
    });
    document.querySelectorAll('[data-star-school]').forEach(button=>{
      const name=button.dataset.starSchool,on=favoriteSchools.has(name);
      button.setAttribute('aria-pressed',String(on));button.textContent=on?'★':'☆';
      button.setAttribute('aria-label',`${name} 관심 대학 ${on?'해제':'저장'}`);
    });
    updateFavoriteCount();
  }
  function comparisonMarkup() {
    const selected=compareIds.map(id=>rowById.get(id));
    if(!selected.length) return `<div class="comparison-panel">${empty('학과를 골라 비교해 보세요','위의 체크 상자에서 최대 3곳을 선택할 수 있어요.','↗')}</div>`;
    const criteria=[
      ['모집인원',r=>r.모집인원,'명',0,null],['경쟁률',r=>r.경쟁률,':1',2,'min'],['50% 컷',r=>r.컷50,'등급',2,null],['70% 컷',r=>r.컷70,'등급',2,null],
      ['취업률',r=>UNIV_INFO[r.대학명]?.취업률,'%',1,'max'],['연 등록금',r=>UNIV_INFO[r.대학명]?.등록금,'만원',1,'min'],['1인 장학금',r=>UNIV_INFO[r.대학명]?.장학금,'만원',1,'max'],['기숙사 수용률',r=>UNIV_INFO[r.대학명]?.기숙사,'%',1,'max']
    ];
    return `<div class="comparison-panel"><h3>나란히 놓고, 더 꼼꼼하게</h3><p>👑 선택한 학과 사이의 유리한 값에 표시해요. 같은 값은 모두 표시하며, 정보 없는 값은 비교에서 제외해요.<br>취업률·학비·장학금·기숙사는 해당 대학·캠퍼스 전체 지표입니다.</p><p class="table-hint">↔ 표를 좌우로 밀어서 모든 학과를 비교해 보세요.</p><div class="table-scroll" tabindex="0" role="region" aria-label="관심 학과 비교표, 좌우 스크롤 가능"><table><caption class="sr-only">관심 학과 ${selected.length}곳 비교</caption><thead><tr><th scope="col">비교 항목</th>${selected.map(r=>`<th scope="col">${esc(r.대학명)}<small>${esc(r.모집단위)}<br>${esc(r.전형명)}</small></th>`).join('')}</tr></thead><tbody>${criteria.map(([label,getter,unit,digits,better])=>{
      const values=selected.map(r=>getter(r)??null),valid=values.filter(n=>n!=null),best=valid.length?(better==='min'?Math.min(...valid):Math.max(...valid)):null;
      return `<tr><th scope="row">${label}</th>${values.map(v=>{const win=selected.length>1&&better&&v!=null&&v===best;return `<td class="${win?'winner':''}">${valueText(v,unit,digits)}${win?' 👑':''}</td>`;}).join('')}</tr>`;
    }).join('')}</tbody></table></div></div>`;
  }
  function renderFavorites() {
    compareIds=compareIds.filter(id=>favoriteRows.has(id));
    const savedSchools=[...favoriteSchools];
    const schoolHTML=savedSchools.length?`<div class="saved-universities"><h3>⭐ 관심 대학 ${savedSchools.length}곳</h3><div class="saved-school-list">${savedSchools.map(name=>`<div class="saved-university"><button type="button" class="text-button" data-recommend-school="${esc(name)}">${esc(name)} ↗</button><button type="button" data-remove-school="${esc(name)}" aria-label="${esc(name)} 관심 해제">✕</button></div>`).join('')}</div><p class="fit-reasons">대학 이름을 누르면 해당 대학의 학과를 추천받을 수 있어요. 비교하려는 학과에 별표를 눌러 담아주세요.</p></div>`:'';
    const favorites=[...favoriteRows].map(id=>rowById.get(id));
    $('#favorites-content').innerHTML=schoolHTML+(favorites.length?`<div class="favorites-toolbar"><h3>관심 학과 ${favorites.length}곳</h3><span id="compare-count">비교 선택 ${compareIds.length} / 3</span></div><div class="favorites-grid">${favorites.map(row=>`<div class="favorite-wrap"><label class="checkbox-label"><input type="checkbox" data-compare="${row.id}" ${compareIds.includes(row.id)?'checked':''}> 비교에 담기</label>${admissionCard({row},{favorite:true})}</div>`).join('')}</div><div id="comparison-area">${comparisonMarkup()}</div>`:empty('나만의 대학 목록을 만들어 보세요','추천받기에서 학과의 ☆ 버튼을 누르면 여기에 모여요.','⭐'));
  }
  function openUniversity(name) {
    universityScope=name;
    // 대학 둘러보기에서 고른 대학이 기존 지역/검색 조건 때문에 사라지지 않도록 합니다.
    inputs.regions=[];inputs.establishment='all';inputs.query='';
    syncInputs();renderChips();persist();renderRecommendations();switchTab('recommend');
    $('#recommend-results').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function renderAudit() {
    const missing=[...DATA_AUDIT.미연결,...DATA_AUDIT.중복후보];
    $('#data-audit').innerHTML=`<p>입결 ${fmt(DATA_AUDIT.입결행수,0)}행 · 엑셀 ${DATA_AUDIT.엑셀행수}행 · 대학·캠퍼스 연결 ${DATA_AUDIT.연결완료}/${DATA_AUDIT.대학수}곳</p><p>연결 안 된 대학: ${missing.length?esc(missing.join(', ')):'없음'}</p><p>같은 학교명은 본교를 우선 연결하고, 제2·제3·제4캠퍼스는 같은 캠퍼스 행에 연결했어요. 고유한 이름이 있는 분교는 전체 이름이 같은 행에 연결했어요. 가야대학교는 가야대학교(김해) 본교에 연결했어요.</p><p>확인 방법: 원본 엑셀의 학교명(B열)·본분교명(C열)을 아래 연결표와 대조하세요. 재학생 K열, 신입생 경쟁률 L열, 취업률 N열, 장학금 T열, 등록금 U열, 기숙사 W열을 사용했어요. 등록금은 10으로, 장학금은 10,000으로 나눠 만원으로 표시해요.</p><details><summary>183개 대학·캠퍼스 연결표 펼치기</summary><div class="table-scroll"><table><thead><tr><th>입결 대학명</th><th>엑셀 학교명</th><th>본분교명</th><th>연결 방식</th></tr></thead><tbody>${DATA_AUDIT.연결내역.map(link=>`<tr><td>${esc(link.대학명)}</td><td>${esc(link.엑셀학교명)}</td><td>${esc(link.캠퍼스)}</td><td>${esc(link.연결방식)}</td></tr>`).join('')}</tbody></table></div></details><p>원본에 값이 다른 동일 대학·전형·모집단위 조합이 있어 임의로 합치지 않았어요. 컷 순서가 뒤집힌 값도 보존했으며, 계열은 원본 자동분류예요. 개별 원문은 <a href="https://www.adiga.kr/" target="_blank" rel="noopener noreferrer">어디가</a>와 <a href="https://www.academyinfo.go.kr/" target="_blank" rel="noopener noreferrer">대학알리미</a>에서 확인하세요.</p>`;
  }

  // 이벤트는 다시 그리는 카드에도 적용되도록 상위 요소에서 처리합니다.
  document.querySelector('.tabs').addEventListener('click',event=>{const button=event.target.closest('[data-tab]');if(button) switchTab(button.dataset.tab);});
  document.querySelector('.tabs').addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const names=['recommend','explore','favorites'];let index=names.indexOf(activeTab);
    index=event.key==='Home'?0:event.key==='End'?2:(index+(event.key==='ArrowRight'?1:2))%3;
    event.preventDefault();switchTab(names[index],true);
  });
  for(const [selector,key,target] of [['#rec-regions','regions',inputs],['#field-chips','fields',inputs],['#subject-chips','subjects',inputs],['#explore-regions','regions',explore]]) {
    $(selector).addEventListener('click',event=>{
      const button=event.target.closest('[data-value]');if(!button)return;
      const value=button.dataset.value,index=target[key].indexOf(value);
      if(index===-1)target[key].push(value);else target[key].splice(index,1);
      button.setAttribute('aria-pressed',String(target[key].includes(value)));
      if(target===inputs){persist();renderRecommendations();}else renderExplore();
    });
  }
  $('#recommend-form').addEventListener('submit',event=>{event.preventDefault();readInputs();renderRecommendations();$('#recommend-results').scrollIntoView({behavior:'smooth',block:'start'});});
  let inputTimer;
  $('#recommend-form').addEventListener('input',event=>{
    if(event.target.id==='grade-system')return;
    readInputs();clearTimeout(inputTimer);inputTimer=setTimeout(()=>renderRecommendations(),180);
  });
  $('#grade-system').addEventListener('change',()=>{
    readInputs();$('#grade').max=inputs.system;
    if(Number(inputs.grade)>Number(inputs.system)){inputs.grade=inputs.system;$('#grade').value=inputs.grade;persist();toast('선택한 등급제의 최대 등급으로 조정했어요.');}
    renderRecommendations();
  });
  for(const selector of ['#rec-establishment','#rec-sort']) $(selector).addEventListener('change',()=>{readInputs();renderRecommendations();});
  $('#university-query').addEventListener('input',()=>{explore.query=$('#university-query').value;renderExplore();});
  $('#explore-establishment').addEventListener('change',()=>{explore.establishment=$('#explore-establishment').value;renderExplore();});
  $('#explore-sort').addEventListener('change',()=>{explore.sort=$('#explore-sort').value;renderExplore();});
  $('#only-favorite-universities').addEventListener('change',()=>{explore.onlyFavorites=$('#only-favorite-universities').checked;renderExplore();});
  document.addEventListener('click',event=>{
    const star=event.target.closest('[data-star-row]');
    if(star){
      const id=Number(star.dataset.starRow);const removing=favoriteRows.has(id);
      if(removing){favoriteRows.delete(id);compareIds=compareIds.filter(i=>i!==id);}else favoriteRows.add(id);
      persist();refreshStars();if(activeTab==='favorites')renderFavorites();
      toast(removing?'관심 학과에서 해제했어요.':'관심 학과에 담았어요. ⭐ 탭에서 비교해 보세요.');return;
    }
    const schoolStar=event.target.closest('[data-star-school]');
    if(schoolStar){const name=schoolStar.dataset.starSchool;if(favoriteSchools.has(name))favoriteSchools.delete(name);else favoriteSchools.add(name);persist();refreshStars();if(explore.onlyFavorites)renderExplore();return;}
    const removeSchool=event.target.closest('[data-remove-school]');
    if(removeSchool){favoriteSchools.delete(removeSchool.dataset.removeSchool);persist();refreshStars();renderFavorites();return;}
    const recommendSchool=event.target.closest('[data-recommend-school]');
    if(recommendSchool){openUniversity(recommendSchool.dataset.recommendSchool);return;}
    if(event.target.closest('#clear-scope')){universityScope=null;renderRecommendations();return;}
    const more=event.target.closest('[data-more]');
    if(more){limits[more.dataset.more]+=PAGE_SIZE;renderRecommendations(false);return;}
    const top=event.target.closest('[data-top-department]');
    if(top){inputs.query=top.dataset.topDepartment;$('#department-query').value=inputs.query;persist();renderRecommendations();return;}
  });
  $('#favorites-content').addEventListener('change',event=>{
    if(!event.target.matches('[data-compare]'))return;
    const id=Number(event.target.dataset.compare);
    if(event.target.checked){if(compareIds.length>=3){event.target.checked=false;toast('비교할 학과는 최대 3곳까지 선택할 수 있어요.');return;}compareIds.push(id);}
    else compareIds=compareIds.filter(i=>i!==id);
    $('#comparison-area').innerHTML=comparisonMarkup();$('#compare-count').textContent=`비교 선택 ${compareIds.length} / 3`;
  });
  syncInputs();renderChips();renderRecommendations();renderExplore();renderFavorites();renderAudit();updateFavoriteCount();
  if(!storageAvailable)toast('이 브라우저에서는 저장 기능을 사용할 수 없어요. 현재 창에서 계속 이용할 수 있어요.');
})();
