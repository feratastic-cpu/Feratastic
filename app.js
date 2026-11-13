/* UI state, controls, autosave, dan orkestrasi siklus simulasi. */
(() => {
  'use strict';
  const C = window.GAME_CONFIG;
  const E = window.SimulationEngine;
  const R = window.CityRenderer;
  let state = E.loadState() || E.createState();
  let activeScreen = 'overview';
  let lastFrameAt = performance.now();
  let lastUiAt = 0;
  let lastCityAt = 0;
  let lastSaveAt = Date.now();
  let toastTimer = null;
  let renderedEventId = null;
  let cityLayer = 'district';
  let previousDate = -1;

  const $ = (id) => document.getElementById(id);
  const fmt = (value, digits=1) => Number(value || 0).toLocaleString('id-ID',{minimumFractionDigits:digits,maximumFractionDigits:digits});
  const fmtInt = (value) => Math.round(Number(value || 0)).toLocaleString('id-ID');
  const fmtT = (value, digits=1) => `Rp${fmt(Math.abs(value),digits)} T`;
  const signedT = (value, digits=1) => `${value < 0 ? '−' : '+'}${fmtT(value,digits)}`;
  const pct = (value, digits=1) => `${fmt(value,digits)}%`;
  const clamp = E.clamp;
  const escapeHTML = (str) => String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function dateLabel() {
    const iso = E.dateFromIndex(state.dayIndex);
    const date = new Date(`${iso}T12:00:00Z`);
    return new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date);
  }

  function dayLabel(day=state.dayIndex) { return `Hari ke-${fmtInt(day+1)}`; }

  function showToast(message) {
    const el=$('toast');
    el.textContent=message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>el.classList.remove('show'),2600);
  }

  function announce(message) {
    $('liveRegion').textContent='';
    window.setTimeout(()=>{$('liveRegion').textContent=message;},40);
  }

  function saveGame(quiet=false) {
    const ok=E.saveState(state);
    if(!quiet) showToast(ok?'Permainan berhasil disimpan di perangkat ini.':'Penyimpanan gagal. Periksa ruang penyimpanan browser.');
    lastSaveAt=Date.now();
    return ok;
  }

  function navigate(screen) {
    const valid=['overview','budget','policy','markets','rankings'];
    if(!valid.includes(screen)) return;
    activeScreen=screen;
    valid.forEach(name=>{
      const section=$(`screen-${name}`);
      section.classList.toggle('active',name===screen);
      section.hidden=name!==screen;
    });
    document.querySelectorAll('[data-screen]').forEach(btn=>{
      const active=btn.dataset.screen===screen;
      btn.classList.toggle('active',active);
      if(btn.classList.contains('nav-item')) btn.setAttribute('aria-current',active?'page':'false');
    });
    const names={overview:['IKHTISAR','Dashboard pemerintahan'],budget:['ANGGARAN','APBN dan alokasi belanja'],policy:['KEBIJAKAN','Kebijakan ekonomi dan moneter'],markets:['PASAR & BANK','Pasar, obligasi, dan perbankan'],rankings:['PERINGKAT','Peringkat dan daya saing negara']};
    $('sectionName').textContent=names[screen][0];
    $('topbarHeading').textContent=names[screen][1];
    if(screen==='overview') drawCharts();
    if(screen==='markets') { renderMarkets(); drawCharts(); }
    if(screen==='rankings') renderRankings();
    $('mainContent').focus({preventScroll:true});
  }

  function updateHeader() {
    $('gameDate').textContent=dateLabel();
    $('periodLabel').textContent=dayLabel();
    $('runStatus').textContent=state.gameOver?'SELESAI':(state.paused?'DIJEDA':'BERJALAN');
    const pause=$('pauseButton');
    pause.textContent=state.paused?'▶':'Ⅱ';
    pause.setAttribute('aria-label',state.paused?'Jalankan simulasi':'Jeda simulasi');
    pause.title=state.paused?'Jalankan simulasi':'Jeda simulasi';
    document.querySelectorAll('[data-speed]').forEach(btn=>{
      const selected=Number(btn.dataset.speed)===state.speed;
      btn.classList.toggle('selected',selected);
      btn.setAttribute('aria-pressed',String(selected));
    });
    $('mandateProgress').style.width=`${clamp(state.metrics.approval,0,100)}%`;
    $('mandateScore').textContent=fmt(state.metrics.approval,0);
  }

  function renderOverview() {
    const m=state.metrics;
    const f=E.calculateFiscal(state);
    $('metricGdp').textContent=fmtT(m.gdp,0);
    $('gdpTrend').textContent=`${m.growth>=0?'+':''}${pct(m.growth)} pertumbuhan`;
    $('gdpTrend').className=`trend ${m.growth>=0?'positive':'negative'}`;
    $('metricInflation').textContent=pct(m.inflation);
    $('inflationTrend').textContent=m.inflation<3.5?'Dalam koridor rendah':m.inflation<5?'Perlu dipantau':'Tekanan harga tinggi';
    $('inflationTrend').className=`trend ${m.inflation<4?'positive':m.inflation<6?'neutral':'negative'}`;
    $('inflationTrack').style.width=`${clamp(m.inflation/12*100,2,100)}%`;
    $('metricApproval').innerHTML=`${fmt(m.approval)}<span class="value-unit">/100</span>`;
    $('approvalTrend').textContent=m.approval>=65?'Kepercayaan kuat':m.approval>=40?'Mandat perlu dijaga':'Mandat dalam bahaya';
    $('approvalTrend').className=`trend ${m.approval>=60?'positive':m.approval>=35?'neutral':'negative'}`;
    $('approvalTrack').style.width=`${clamp(m.approval,0,100)}%`;
    $('metricCash').textContent=fmtT(m.cash);
    $('cashTrend').textContent=f.balance>=0?'Surplus tahunan':'Defisit tahunan';
    $('cashTrend').className=`trend ${f.balance>=0?'positive':'negative'}`;
    $('dailyBalance').textContent=`Arus bersih harian: ${signedT(f.balance/365,2)}`;
    $('fiscalBalance').textContent=signedT(f.balance);
    $('fiscalBalance').style.color=f.balance>=0?'#a9d09f':'#e0b97a';
    $('fiscalStatus').textContent=f.balance>=0?'SURPLUS':'DEFISIT';
    $('fiscalStatus').className=`status-pill ${f.balance>=0?'status-good':'status-warning'}`;
    $('fiscalRevenue').textContent=fmtT(f.revenue);
    $('fiscalExpenditure').textContent=fmtT(f.expenditure);
    $('fiscalDebtService').textContent=fmtT(f.debtService);
    $('taxRevenue').textContent=fmtT(f.tax);
    $('investmentRevenue').textContent=fmtT(f.investmentRevenue);
    $('otherRevenue').textContent=fmtT(f.other);
    $('balanceMeter').style.width=`${clamp(Math.abs(f.balance)/Math.max(f.revenue,1)*100,2,100)}%`;
    $('balanceMeter').style.background=f.balance>=0?'#8eb98d':'#d5a867';

    $('cityPopulation').textContent=`${fmt(m.population)} juta`;
    $('cityEmployment').textContent=pct(100-m.unemployment);
    $('cityInvestment').textContent=fmt(m.investment);
    $('cityDay').textContent=dayLabel();
    const hour=Math.floor(state.dayProgress*24)%24;
    const time=`${String(hour).padStart(2,'0')}:00`;
    $('cityTime').innerHTML=`<span aria-hidden="true">${hour>=6&&hour<18?'☼':'◐'}</span> ${time} · ${hour>=6&&hour<18?'AKTIVITAS SIANG':'KOTA MALAM'}`;

    $('unemploymentValue').textContent=pct(m.unemployment);
    $('debtValue').textContent=pct(m.debtNominal/Math.max(m.gdp,1)*100);
    $('povertyValue').textContent=pct(m.poverty);
    $('unemploymentMeter').style.width=`${clamp(m.unemployment/25*100,2,100)}%`;
    $('debtMeter').style.width=`${clamp(m.debtNominal/Math.max(m.gdp,1)*100/1.5*100,2,100)}%`;
    $('povertyMeter').style.width=`${clamp(m.poverty/35*100,2,100)}%`;
    $('purchasingPowerValue').textContent=fmt(m.purchasingPower);
    $('purchasingPowerMeter').style.width=`${clamp(m.purchasingPower/120*100,2,100)}%`;
    $('purchasingPowerMeter').style.background=m.purchasingPower<75?'#d58f83':'#8eb98d';
    const debtRatio=m.debtNominal/Math.max(m.gdp,1)*100;
    $('pressureNote').textContent=debtRatio>65?'Rasio utang meningkat. Perhatikan biaya bunga dan kredibilitas APBN.':m.inflation>6?'Tekanan harga sedang menggerus daya beli. Koordinasi moneter dan pasokan perlu diperkuat.':f.balance<0?'Defisit berjalan. Evaluasi sumber penerimaan dan efektivitas setiap belanja.':'Ruang fiskal relatif terjaga. Arahkan surplus untuk memperkuat produktivitas jangka panjang.';
    $('chartGdpValue').textContent=fmtT(m.gdp,0);
    $('chartGdpChange').textContent=`Pertumbuhan ${m.growth>=0?'+':''}${pct(m.growth)}`;
    $('marketValue').textContent=fmt(m.market);
    $('marketChange').textContent=`${m.market>=1080?'Di atas':'Di bawah'} indeks awal 1.080`;
    $('feedCount').textContent=`${state.log.length} laporan`;
    renderFeed();
    updateHeader();
    if(previousDate!==state.dayIndex) previousDate=state.dayIndex;
  }

  function renderFeed() {
    const feed=$('eventFeed');
    if(!state.log.length) { feed.innerHTML='<div class="empty-feed">Belum ada laporan.</div>';return; }
    const rows=state.log.slice(0,6).map(item=>{
      const cls=item.type==='alert'?'alert':'';
      const label=item.type==='alert'?'PERINGATAN':item.type==='decision'?'KEPUTUSAN':item.type==='system'?'SISTEM':'INFO';
      return `<div class="feed-item"><div class="feed-day">${dayLabel(item.day)}</div><div class="feed-content"><strong>${escapeHTML(item.text)}</strong><span>Catatan pemerintahan Arunika</span></div><span class="feed-tag ${cls}">${label}</span></div>`;
    }).join('');
    feed.innerHTML=rows;
  }

  function drawCharts() {
    const series=state.chartSeries||[];
    R.renderLineChart($('gdpChart'),series,'gdp',{color:'#a5c998'});
    R.renderLineChart($('marketChart'),series,'market',{color:'#d1b17d'});
    if($('reservesChart'))R.renderLineChart($('reservesChart'),series,'reserves',{color:'#9dc7bc'});
  }

  function buildBudgetInputs() {
    const host=$('budgetSliders');
    host.innerHTML=C.sectors.map(s=>{
      const value=state.budgets[s.id] ?? s.value;
      return `<div class="budget-control"><div class="budget-sector-name"><strong>${escapeHTML(s.name)}</strong><span>${escapeHTML(s.description)}</span></div><div class="budget-range-wrap"><input type="range" min="${s.min}" max="${s.max}" step="0.5" value="${value}" data-budget="${s.id}" aria-label="Anggaran ${escapeHTML(s.name)}"></div><output class="budget-number" id="budgetOut-${s.id}">Rp${fmt(value)} T</output></div>`;
    }).join('');
  }

  function renderBudget() {
    const f=E.calculateFiscal(state);
    const total=E.annualBudget(state);
    $('budgetRevenue').textContent=fmtT(f.revenue);
    $('budgetSpend').textContent=fmtT(f.expenditure);
    $('budgetSpendSub').textContent=`Alokasi ${fmtT(total)} + bunga ${fmtT(f.debtService)}`;
    $('budgetBalance').textContent=signedT(f.balance);
    $('budgetBalance').style.color=f.balance>=0?'#a9d09f':'#e0b97a';
    $('budgetRevenueSub').textContent=`Pajak ${fmtT(f.tax)} · Investasi ${fmtT(f.investmentRevenue)}`;
    $('budgetBalanceSub').textContent=f.balance>=0?'Surplus dapat memperkuat cadangan fiskal':'Defisit dibiayai melalui kas dan tambahan utang';
    $('budgetTotal').textContent=fmtT(total);
    $('budgetYear').textContent=E.dateFromIndex(state.dayIndex).slice(0,4);
    $('taxRateValue').textContent=`${fmt(state.policies.taxRate,state.policies.taxRate%1?1:0)}%`;
    $('taxRateSlider').value=state.policies.taxRate;
    $('taxEstimate').textContent=fmtT(f.tax);
    C.sectors.forEach(s=>{
      const out=$(`budgetOut-${s.id}`);if(out)out.textContent=fmtT(state.budgets[s.id]);
      const input=document.querySelector(`[data-budget="${s.id}"]`);if(input && document.activeElement!==input)input.value=state.budgets[s.id];
    });
  }

  function renderPolicy() {
    const p=state.policies,m=state.metrics;
    $('interestRateSlider').value=p.proposedInterestRate;
    $('interestRateValue').innerHTML=`${fmt(p.proposedInterestRate,p.proposedInterestRate%1?2:0)}<span>%</span>`;
    let label=p.proposedInterestRate<4.5?'AKOMODATIF':p.proposedInterestRate>8?'KETAT':'NETRAL';
    $('interestStatus').textContent=`AKTUAL ${fmt(p.interestRate,2)}% · USULAN ${label}`;
    $('reserveRequirementSlider').value=p.proposedReserveRequirement;
    $('reserveRequirementValue').textContent=`${fmt(p.proposedReserveRequirement)}%`;
    const pending=p.rateApplyDay!==null||p.reserveApplyDay!==null;
    $('monetaryProposalStatus').textContent=pending?`Usulan sedang diproses. Implementasi diperkirakan pada ${dayLabel(Math.max(p.rateApplyDay||0,p.reserveApplyDay||0))}. Suku bunga saat ini ${fmt(p.interestRate,2)}%; GWM saat ini ${fmt(p.reserveRequirement)}%.`:`Berlaku saat ini: suku bunga ${fmt(p.interestRate,2)}% · GWM ${fmt(p.reserveRequirement)}%. Perubahan usulan memerlukan jeda koordinasi tiga hari.`;
    $('submitMonetaryButton').disabled=pending || (Math.abs(p.proposedInterestRate-p.interestRate)<0.001 && Math.abs(p.proposedReserveRequirement-p.reserveRequirement)<0.001);
    $('submitMonetaryButton').textContent=pending?'Usulan sedang diproses':'Kirim usulan ke bank sentral →';
    $('taxReliefToggle').checked=!!p.taxRelief;
    $('greenIncentiveToggle').checked=!!p.greenIncentive;
    $('readoutInflation').textContent=m.inflation<3.5?'Rendah':m.inflation<6?'Sedang':'Tinggi';
    $('readoutMarket').textContent=m.market>1120?'Optimistis':m.market<1000?'Tertekan':'Berfluktuasi';
    $('readoutDebt').textContent=pct(m.debtNominal/Math.max(m.gdp,1)*100);
    $('readoutInvestment').textContent=fmt(m.investment);
    $('readoutExchange').textContent=`Rp${fmtInt(m.exchange)}/USD`;
    $('policyCallout').textContent=p.interestRate>8?'Suku bunga aktual tinggi dapat menahan inflasi, tetapi meningkatkan biaya pinjaman pemerintah dan sektor swasta.':p.interestRate<4.5?'Suku bunga aktual rendah mendukung kredit dan investasi, tetapi perlu diawasi jika tekanan harga meningkat.':'Suku bunga aktual berada di koridor menengah. Usulan baru belum berlaku sampai disetujui bank sentral.';
  }

  function renderMarkets() {
    const m=state.metrics, p=state.policies;
    const creditCapacity=m.bankDeposits*(1-p.reserveRequirement/100)*0.96;
    $('marketsFx').textContent=`Rp${fmtInt(m.exchange)}`;
    $('marketsReserves').textContent=fmtT(m.foreignReserves);
    $('marketsCurrentAccount').textContent=signedT(m.currentAccount);
    $('marketsCurrentAccount').classList.toggle('negative-text',m.currentAccount<0);
    $('marketsBondYield').textContent=pct(m.bondYield || 6.4,2);
    $('marketsExports').textContent=fmtT(m.exports);
    $('marketsImports').textContent=fmtT(m.imports);
    $('marketsCommodity').textContent=fmt(m.commodityPrice);
    $('marketsVolatility').textContent=`${fmt(m.marketVolatility)} / 8`;
    $('marketsDeposits').textContent=fmtT(m.bankDeposits,0);
    $('marketsCredit').textContent=fmtT(m.privateCredit,0);
    $('marketsNpl').textContent=pct(m.nplRate,2);
    $('marketsCreditCapacity').textContent=fmtT(creditCapacity,0);
    $('externalNote').textContent=m.currentAccount<0?'Neraca berjalan defisit. Ketergantungan impor dan pembayaran eksternal menekan kebutuhan devisa.':'Neraca berjalan surplus. Perhatikan komposisi ekspor agar tidak terlalu bergantung pada komoditas.';
    $('bankNote').textContent=m.nplRate>5?'Risiko kredit bermasalah meningkat. Bank dapat memperketat syarat pembiayaan dan mengurangi ekspansi kredit.':p.reserveRequirement>12?'GWM tinggi membatasi ruang penyaluran kredit, tetapi memperkuat bantalan likuiditas.':'Likuiditas relatif longgar. Pertumbuhan kredit tetap perlu dijaga agar tidak lebih cepat daripada kemampuan bayar debitur.';
    const pressure=[['foodPressure','foodPressureValue','foodPressureMeter'],['housingPressure','housingPressureValue','housingPressureMeter'],['inequality','inequalityValue','inequalityMeter'],['socialTension','socialTensionValue','socialTensionMeter']];
    pressure.forEach(([key,label,meter])=>{
      $(label).textContent=`${fmt(m[key])} / 100`;
      $(meter).style.width=`${clamp(m[key],0,100)}%`;
      $(meter).classList.toggle('danger-meter',m[key]>=65);
    });
    R.renderLineChart($('reservesChart'),state.chartSeries,'reserves',{color:'#9dc7bc'});
  }

  function flagMarkup(flag) { return `<span class="country-flag flag-${escapeHTML(flag)}" aria-hidden="true"></span>`; }

  function renderRankings() {
    const m=state.metrics;
    const countries=state.countries.map(c=>({...c})).sort((a,b)=>b.gdp-a.gdp);
    const ownRank=countries.findIndex(c=>c.player)+1;
    const own=countries.find(c=>c.player)||countries[0];
    $('rankGdp').textContent=`#${ownRank}`;
    $('rankGdpValue').textContent=fmtT(m.gdp,0);
    $('rankGrowth').textContent=`${m.growth>=0?'+':''}${pct(m.growth)} pertumbuhan`;
    $('countryCount').textContent=String(countries.length);
    $('competitiveness').textContent=fmt((m.education+m.health+m.environment+m.defense+m.culture+m.infrastructure+m.energy+m.agriculture+m.research)/9);
    $('gdpLeaderboard').innerHTML=countries.map((c,i)=>`<tr class="${c.player?'player-row':''}"><td class="rank-num">${String(i+1).padStart(2,'0')}</td><td><div class="country-cell">${flagMarkup(c.flag)}<span>${escapeHTML(c.name)}</span>${c.player?'<small class="player-tag">ANDA</small>':''}</div></td><td>${fmtT(c.gdp,0)}</td><td class="${c.growth>=0?'growth-up':'growth-down'}">${c.growth>=0?'+':''}${pct(c.growth)}</td><td>${fmt(c.population,1)} jt</td></tr>`).join('');

    const sectors=[['Pendidikan','education'],['Kesehatan','health'],['Lingkungan','environment'],['Pertahanan','defense'],['Kebudayaan','culture'],['Infrastruktur','infrastructure'],['Energi','energy'],['Pertanian','agriculture'],['Riset','research']];
    $('sectorRankings').innerHTML=sectors.map(([name,key])=>{
      const values=countries.map(c=>({name:c.name,score:Number(c[key]||0),player:!!c.player})).sort((a,b)=>b.score-a.score);
      const rank=values.findIndex(v=>v.player)+1;
      return `<div class="sector-rank-item"><span>${name}</span><strong>#${rank} · ${fmt(m[key])}</strong><small>${values[0].name} memimpin (${fmt(values[0].score)})</small></div>`;
    }).join('');
  }

  function renderEvent() {
    const event=state.activeEvent;
    const layer=$('eventLayer');
    if(!event) {
      layer.hidden=true;layer.classList.add('hidden');renderedEventId=null;return;
    }
    $('eventCategory').textContent=event.category;
    $('eventDeadline').textContent=`${Math.max(0,event.daysLeft)} HARI TERSISA`;
    $('eventSeverity').textContent=event.severity==='critical'?'KEPUTUSAN KRITIS':event.severity==='opportunity'?'PELUANG STRATEGIS':'KEPUTUSAN MENDESAK';
    $('eventTitle').textContent=event.title;
    $('eventDescription').textContent=event.description;
    if(renderedEventId!==event.id) {
      $('eventChoices').innerHTML=event.choices.map((choice,index)=>`<button class="event-choice" data-choice="${index}"><strong>${escapeHTML(choice.label)}</strong><span>${escapeHTML(choice.note)}</span></button>`).join('');
      renderedEventId=event.id;
      layer.hidden=false;layer.classList.remove('hidden');
      const first=layer.querySelector('[data-choice]');if(first)first.focus({preventScroll:true});
      announce(`Peristiwa baru: ${event.title}. Keputusan diperlukan dalam ${event.daysLeft} hari.`);
    } else {
      layer.hidden=false;layer.classList.remove('hidden');
    }
  }

  function renderGameOver() {
    if(!state.gameOver) { $('gameOverLayer').hidden=true;return; }
    $('gameOverReason').textContent=state.gameOverReason;
    $('gameOverStats').innerHTML=`<div><b>${dayLabel()}</b><span>Lama pemerintahan</span></div><div><b>${fmt(state.metrics.approval)}</b><span>Kepuasan akhir</span></div><div><b>${fmtT(state.metrics.gdp,0)}</b><span>PDB terakhir</span></div>`;
    $('gameOverLayer').hidden=false;
    $('gameOverLayer').classList.remove('hidden');
    $('restartButton').focus({preventScroll:true});
  }

  function renderAll() {
    updateHeader();
    renderOverview();
    renderBudget();
    renderPolicy();
    renderMarkets();
    if(activeScreen==='rankings')renderRankings();
    renderEvent();
    renderGameOver();
    drawCharts();
  }

  function togglePause(force) {
    if(!state.started||state.gameOver)return;
    state.paused=typeof force==='boolean'?force:!state.paused;
    state.lastWallClock=Date.now();
    renderAll();
    E.saveState(state);
    announce(state.paused?'Simulasi dijeda.':'Simulasi berjalan.');
  }

  function startGame() {
    state.started=true;state.paused=false;state.gameOver=false;
    E.pushLog(state,'Anda menerima mandat Presiden. Pemerintahan dimulai dan waktu simulasi berjalan.','system');
    $('startLayer').hidden=true;
    $('startLayer').classList.add('hidden');
    saveGame(true);renderAll();showToast('Mandat diterima. Pimpin Arunika dengan hati-hati.');
  }

  function chooseEvent(index) {
    const title=state.activeEvent?.title;
    if(E.resolveEvent(state,index)) {
      $('eventLayer').hidden=true;$('eventLayer').classList.add('hidden');renderedEventId=null;
      renderAll();saveGame(true);showToast('Keputusan kabinet diterapkan.');
      announce(`Keputusan untuk ${title} telah diterapkan.`);
    }
  }

  function resetGame() {
    try { localStorage.removeItem(C.saveKey); } catch(e) { /* abaikan */ }
    state=E.createState();renderedEventId=null;previousDate=-1;
    $('gameOverLayer').hidden=true;
    $('eventLayer').hidden=true;
    $('startLayer').hidden=false;$('startLayer').classList.remove('hidden');
    navigate('overview');renderAll();
  }

  function handleBudgetInput(event) {
    const input=event.target.closest('[data-budget]');if(!input)return;
    E.setBudget(state,input.dataset.budget,input.value);
    const output=$(`budgetOut-${input.dataset.budget}`);if(output)output.textContent=fmtT(input.value);
    const total=E.annualBudget(state);$('budgetTotal').textContent=fmtT(total);
    const f=E.calculateFiscal(state);$('budgetSpend').textContent=fmtT(f.expenditure);$('budgetSpendSub').textContent=`Alokasi ${fmtT(total)} + bunga ${fmtT(f.debtService)}`;$('budgetBalance').textContent=signedT(f.balance);$('budgetBalance').style.color=f.balance>=0?'#a9d09f':'#e0b97a';
    $('budgetBalanceSub').textContent=f.balance>=0?'Surplus dapat memperkuat cadangan fiskal':'Defisit dibiayai melalui kas dan tambahan utang';
    $('budgetRevenue').textContent=fmtT(f.revenue);
    $('budgetRevenueSub').textContent=`Pajak ${fmtT(f.tax)} · Investasi ${fmtT(f.investmentRevenue)}`;
  }

  function frame(now) {
    const delta=clamp(now-lastFrameAt,0,5000);lastFrameAt=now;
    if(state.started&&!state.paused&&!state.gameOver) {
      state.dayProgress += delta/(C.dayDurationMs/state.speed);
      let steps=0;
      while(state.dayProgress>=1&&steps<25&&!state.gameOver) {
        state.dayProgress-=1;
        E.dailyStep(state);
        steps++;
      }
      if(steps>0) {
        E.saveState(state);
        if(state.activeEvent)renderEvent();
        if(state.gameOver)renderGameOver();
      }
    }
    if(now-lastCityAt>50) {
      if(activeScreen==='overview') R.renderCity($('cityCanvas'),state,now,cityLayer);
      lastCityAt=now;
    }
    if(now-lastUiAt>650) {
      updateHeader();
      if(activeScreen==='overview') {renderOverview();drawCharts();}
      if(activeScreen==='budget') renderBudget();
      if(activeScreen==='policy') renderPolicy();
      if(activeScreen==='markets') renderMarkets();
      if(activeScreen==='rankings') renderRankings();
      if(state.activeEvent) renderEvent();
      if(state.gameOver)renderGameOver();
      lastUiAt=now;
    }
    if(Date.now()-lastSaveAt>12000)saveGame(true);
    requestAnimationFrame(frame);
  }

  function bindEvents() {
    document.querySelectorAll('[data-screen]').forEach(btn=>btn.addEventListener('click',()=>navigate(btn.dataset.screen)));
    document.querySelectorAll('[data-screen-link]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();navigate(link.dataset.screenLink);}));
    $('startButton').addEventListener('click',startGame);
    $('pauseButton').addEventListener('click',()=>togglePause());
    $('eventPauseButton').addEventListener('click',()=>togglePause(true));
    $('saveButton').addEventListener('click',()=>saveGame(false));
    $('restartButton').addEventListener('click',resetGame);
    document.querySelectorAll('[data-speed]').forEach(btn=>btn.addEventListener('click',()=>{
      state.speed=Number(btn.dataset.speed);updateHeader();saveGame(true);showToast(`Kecepatan simulasi ${state.speed}×.`);
    }));
    $('budgetSliders').addEventListener('input',handleBudgetInput);
    $('taxRateSlider').addEventListener('input',e=>{
      E.changePolicy(state,'taxRate',e.target.value);
      const f=E.calculateFiscal(state);$('taxRateValue').textContent=`${fmt(state.policies.taxRate,state.policies.taxRate%1?1:0)}%`;$('taxEstimate').textContent=fmtT(f.tax);
      $('budgetRevenue').textContent=fmtT(f.revenue);$('budgetRevenueSub').textContent=`Pajak ${fmtT(f.tax)} · Investasi ${fmtT(f.investmentRevenue)}`;
      $('budgetSpend').textContent=fmtT(f.expenditure);$('budgetSpendSub').textContent=`Alokasi ${fmtT(E.annualBudget(state))} + bunga ${fmtT(f.debtService)}`;
      $('budgetBalance').textContent=signedT(f.balance);$('budgetBalance').style.color=f.balance>=0?'#a9d09f':'#e0b97a';
    });
    $('interestRateSlider').addEventListener('input',e=>{
      E.changePolicy(state,'interestRate',e.target.value);renderPolicy();
    });
    $('reserveRequirementSlider').addEventListener('input',e=>{
      E.changePolicy(state,'reserveRequirement',e.target.value);renderPolicy();
    });
    $('submitMonetaryButton').addEventListener('click',()=>{
      if(E.submitMonetaryProposal(state)){saveGame(true);renderPolicy();showToast('Usulan dikirim. Bank sentral akan mengevaluasi dampaknya selama tiga hari simulasi.');}
      else showToast('Tidak ada usulan baru atau masih ada usulan yang diproses.');
    });
    $('taxReliefToggle').addEventListener('change',e=>{E.changePolicy(state,'taxRelief',e.target.checked);renderBudget();renderPolicy();saveGame(true);showToast('Program kepatuhan pajak diperbarui.');});
    $('greenIncentiveToggle').addEventListener('change',e=>{E.changePolicy(state,'greenIncentive',e.target.checked);renderPolicy();saveGame(true);showToast('Insentif investasi hijau diperbarui.');});
    $('eventChoices').addEventListener('click',e=>{
      const button=e.target.closest('[data-choice]');if(button)chooseEvent(Number(button.dataset.choice));
    });
    $('cityLayer').addEventListener('change',e=>{cityLayer=e.target.value;R.renderCity($('cityCanvas'),state,performance.now(),cityLayer);});
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden&&state.started&&!state.paused&&!state.gameOver) {
        state.paused=true;saveGame(true);updateHeader();
      }
      lastFrameAt=performance.now();
    });
    window.addEventListener('pagehide',()=>saveGame(true));
    window.addEventListener('beforeunload',()=>saveGame(true));
    window.addEventListener('resize',()=>{if(activeScreen==='overview')R.renderCity($('cityCanvas'),state,performance.now(),cityLayer);if(activeScreen==='overview'||activeScreen==='markets')drawCharts();});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&state.started&&!state.gameOver&&!state.paused)togglePause(true);
    });
  }

  function init() {
    buildBudgetInputs();
    bindEvents();
    if(state.started) {
      $('startLayer').hidden=true;$('startLayer').classList.add('hidden');
      // Selalu memuat dalam keadaan dijeda agar pemain melihat kondisi sebelum waktu berjalan.
      state.paused=true;
    }
    if(state.gameOver) {
      $('startLayer').hidden=true;$('startLayer').classList.add('hidden');
    }
    renderAll();
    if(state.gameOver)renderGameOver();
    requestAnimationFrame(frame);
  }

  init();
})();
