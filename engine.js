/* Mesin simulasi makro-fiskal dan sistem keuangan. Model disederhanakan untuk edukasi. */
(() => {
  'use strict';
  const C = window.GAME_CONFIG;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const rand = (min, max) => min + Math.random() * (max - min);
  const deepCopy = (v) => JSON.parse(JSON.stringify(v));

  function createState() {
    return {
      version: 2,
      started: false,
      paused: true,
      dayIndex: 0,
      dayProgress: 0,
      growthShock: 0,
      speed: 1,
      lastWallClock: Date.now(),
      metrics: {
        gdp: 1850, inflation: 4.2, market: 1080, unemployment: 7.8,
        approval: 63, population: 36, debtNominal: 795.5, cash: 160,
        investment: 50, poverty: 13.2, exchange: 15800, purchasingPower: 100,
        education: 56, health: 62, environment: 49, defense: 53, culture: 54,
        infrastructure: 57, agriculture: 55, energy: 51, research: 43,
        administration: 50, stability: 64, growth: 4.1,
        foreignReserves: 42, exports: 86, imports: 80, currentAccount: 6,
        bondYield: 6.4, bankDeposits: 1800, privateCredit: 1420,
        nplRate: 2.8, commodityPrice: 100, marketVolatility: 2.2,
        socialTension: 31, inequality: 43, foodPressure: 27, housingPressure: 38
      },
      policies: {
        taxRate: 12,
        interestRate: 5.75,
        proposedInterestRate: 5.75,
        rateApplyDay: null,
        reserveRequirement: 8,
        proposedReserveRequirement: 8,
        reserveApplyDay: null,
        tradeOpenness: 58,
        taxRelief: false,
        greenIncentive: false,
        fiscalStance: 'balanced'
      },
      budgets: Object.fromEntries(C.sectors.map(s => [s.id, s.value])),
      countries: deepCopy(C.countries).map(country => country.player ? country : ({ ...country, baseScores: Object.fromEntries(['education','health','environment','defense','culture','infrastructure','energy','agriculture','research'].map(key => [key, Number(country[key] ?? 50)])) })),
      activeEvent: null,
      nextEventDay: 6,
      eventDeck: [],
      history: [],
      chartSeries: [{ day: 0, gdp: 1850, inflation: 4.2, market: 1080, approval: 63, reserves: 42 }],
      log: [{ day: 0, type: 'system', text: 'Pelantikan selesai. Presiden menetapkan stabilitas harga, pertumbuhan inklusif, dan disiplin fiskal sebagai mandat utama.' }],
      gameOver: false,
      gameOverReason: '',
      lastDaily: { revenue: 0, expenditure: 0, balance: 0, tax: 0, investmentRevenue: 0, debtService: 0 },
      lastUpdate: Date.now()
    };
  }

  function dateFromIndex(dayIndex) {
    const d = new Date(Date.UTC(2026, 0, 1 + dayIndex));
    return d.toISOString().slice(0, 10);
  }

  function annualBudget(state) {
    return Object.values(state.budgets).reduce((sum, n) => sum + Number(n || 0), 0);
  }

  function calculateFiscal(state) {
    const m = state.metrics;
    const p = state.policies;
    const populationPeople = m.population * 1_000_000;
    const taxRateRatio = p.taxRate / C.referenceTaxRate;
    // Rp10.000/orang/hari adalah parameter kalibrasi model, bukan tarif pajak resmi.
    // Digunakan sebagai rata-rata efektif seluruh basis pajak untuk menjaga skala APBN game.
    const compliance = clamp(0.91 - Math.max(0, p.taxRate - 12) * 0.009 + (p.taxRelief ? 0.025 : 0), 0.68, 0.98);
    const taxAnnual = populationPeople * C.taxYieldPerCitizen * 365 * taxRateRatio * compliance / 1e12;
    const investmentAnnual = 52 * (0.60 + m.investment * 0.008);
    const otherAnnual = 5.5 + (m.gdp / 1850) * 2.2;
    const revenue = taxAnnual + investmentAnnual + otherAnnual;
    const effectiveDebtRate = clamp(p.interestRate * 0.65 + m.bondYield * 0.35, 1, 24);
    const debtService = m.debtNominal * effectiveDebtRate / 100;
    const budget = annualBudget(state);
    const expenditure = budget + debtService;
    return {
      tax: taxAnnual, investmentRevenue: investmentAnnual, other: otherAnnual,
      debtService, effectiveDebtRate, revenue, expenditure,
      balance: revenue - expenditure, budget, compliance
    };
  }

  function pushLog(state, text, type = 'info') {
    state.log.unshift({ day: state.dayIndex, type, text });
    if (state.log.length > 80) state.log.length = 80;
  }

  function applyEffects(state, effects = {}) {
    const m = state.metrics;
    Object.entries(effects).forEach(([key, value]) => {
      if (!Number.isFinite(Number(value))) return;
      const n = Number(value);
      if (key === 'cash') {
        m.cash += n;
        if (m.cash < 0) { m.debtNominal += Math.abs(m.cash); m.cash = 0; }
      } else if (key === 'approval') m.approval = clamp(m.approval + n, 0, 100);
      else if (key === 'inflation') m.inflation = clamp(m.inflation + n, -0.5, 35);
      // Shock PDB sesaat diredam karena peristiwa relatif sering muncul dalam kalender game.
      else if (key === 'gdp') m.gdp = Math.max(200, m.gdp * (1 + n / 400));
      else if (key === 'market') m.market = clamp(m.market + n, 100, 12000);
      else if (key === 'unemployment') m.unemployment = clamp(m.unemployment + n, 1, 35);
      else if (key === 'investment') m.investment = clamp(m.investment + n, 1, 100);
      else if (key === 'purchasingPower') m.purchasingPower = clamp(m.purchasingPower + n, 15, 125);
      else if (key === 'exchange') m.exchange = clamp(m.exchange * (1 + n / 100), 8000, 40000);
      else if (key === 'bondYield') m.bondYield = clamp(m.bondYield + n, 1, 25);
      else if (key === 'nplRate') m.nplRate = clamp(m.nplRate + n, 0.5, 30);
      else if (key === 'foodPressure') m.foodPressure = clamp(m.foodPressure + n, 0, 100);
      else if (key === 'housingPressure') m.housingPressure = clamp(m.housingPressure + n, 0, 100);
      else if (key === 'socialTension') m.socialTension = clamp(m.socialTension + n, 0, 100);
      else if (key === 'inequality') m.inequality = clamp(m.inequality + n, 0, 100);
      else if (key === 'foreignReserves') m.foreignReserves = clamp(m.foreignReserves + n, 1, 500);
      else if (key === 'growth') state.growthShock = clamp((state.growthShock || 0) + n, -5, 5);
      else if (['education','health','environment','defense','culture','infrastructure','agriculture','energy','research','administration'].includes(key)) m[key] = clamp(m[key] + n, 0, 100);
    });
  }

  function checkGameOver(state) {
    if (!state.gameOver && state.metrics.approval < C.minApproval) {
      state.gameOver = true;
      state.paused = true;
      state.gameOverReason = `Kepuasan masyarakat turun menjadi ${state.metrics.approval.toFixed(1)}/100. Presiden mencabut mandat dan menunjuk Menteri Keuangan pengganti karena kebijakan gagal menjaga kesejahteraan serta kepercayaan publik.`;
      pushLog(state, 'PRESIDEN: Menteri Keuangan diberhentikan. Kabinet baru mengambil alih.', 'alert');
      return true;
    }
    return false;
  }

  function buildEventDeck(state) {
    const ids = C.events.map(e => e.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.eventDeck = ids;
  }

  function spawnEvent(state) {
    if (!state.eventDeck.length) buildEventDeck(state);
    const id = state.eventDeck.shift();
    const template = C.events.find(e => e.id === id);
    if (!template) return;
    state.activeEvent = deepCopy(template);
    state.activeEvent.daysLeft = template.deadline;
    pushLog(state, `KABINET: ${template.title}. Keputusan diperlukan dalam ${template.deadline} hari.`, 'alert');
  }

  function eventDelay(state) {
    const m = state.metrics;
    const stress = Math.max(m.socialTension, m.foodPressure, m.housingPressure);
    const macroRisk = (m.inflation > 8 ? 1 : 0) + (m.unemployment > 10 ? 1 : 0) + (m.nplRate > 5 ? 1 : 0) + (m.debtNominal / Math.max(m.gdp, 1) > 0.65 ? 1 : 0);
    const base = stress > 70 || macroRisk >= 3 ? rand(3, 5) : stress > 52 || macroRisk >= 2 ? rand(4, 7) : rand(6, 10);
    return Math.max(3, Math.round(base));
  }

  function resolveEvent(state, choiceIndex) {
    if (!state.activeEvent || state.gameOver) return false;
    const event = state.activeEvent;
    const choice = event.choices[choiceIndex];
    if (!choice) return false;
    applyEffects(state, choice.effects);
    pushLog(state, `Keputusan: ${choice.label}. Dampak kebijakan mulai tercermin pada indikator.`, 'decision');
    state.history.unshift({ day: state.dayIndex, event: event.title, decision: choice.label });
    if (state.history.length > 40) state.history.length = 40;
    state.activeEvent = null;
    state.nextEventDay = state.dayIndex + eventDelay(state);
    checkGameOver(state);
    return true;
  }

  function updateSectors(state) {
    const m = state.metrics;
    const b = state.budgets;
    const target = {
      education: 29 + b.education * 1.14,
      health: 31 + b.health * 1.18,
      infrastructure: 30 + b.infrastructure * 1.02,
      energy: 28 + b.energy * 2.4,
      defense: 30 + b.defense * 1.8,
      research: 25 + b.research * 4.2,
      agriculture: 27 + b.agriculture * 2.0,
      environment: 28 + b.environment * 3.1,
      culture: 30 + b.culture * 4.0,
      administration: 24 + b.administration * 1.55 + b.civil * 0.95
    };
    Object.entries(target).forEach(([key, value]) => {
      m[key] = clamp(m[key] + (value - m[key]) * 0.0007, 0, 100);
    });
    m.stability = clamp(m.stability + ((57 + b.administration * 0.85) - m.stability) * 0.0005, 0, 100);
  }

  function updateExternalAndBanking(state, fiscalRisk) {
    const m = state.metrics;
    const p = state.policies;
    const demand = 1 + (p.tradeOpenness - 58) / 180;
    m.commodityPrice = clamp(m.commodityPrice + rand(-0.65, 0.65) * (0.9 + m.marketVolatility * 0.25) + (m.inflation > 7 ? 0.07 : 0), 55, 260);
    m.exports = clamp(86 * (m.gdp / 1850) * demand * (m.investment / 70) * (1 + Math.max(0, m.exchange / 15800 - 1) * 0.045), 5, 2500);
    m.imports = clamp(80 * (m.gdp / 1850) * (m.purchasingPower / 100) * demand * (m.commodityPrice / 100) * (1 + Math.max(0, m.exchange / 15800 - 1) * 0.12), 5, 2500);
    const tradeBalance = m.exports - m.imports;
    m.currentAccount = tradeBalance - Math.max(0, m.debtNominal * m.bondYield / 100 / 365 * 0.18);

    m.bondYield = clamp(6.4 + (m.inflation - 3.2) * 0.16 + fiscalRisk * 3.0 + Math.max(0, m.debtNominal / Math.max(m.gdp,1) * 100 - 43) * 0.018 + Math.max(0, 55 - m.approval) * 0.018 - (p.interestRate - 5.5) * 0.08, 2, 24);
    const fxPressure = -tradeBalance / Math.max(40, m.exports) * 0.22 + (m.inflation - 3.2) * 0.026 - (p.interestRate - 5.5) * 0.018 + Math.max(0, 60 - m.investment) * 0.008 + Math.max(0, 55 - m.approval) * 0.006;
    const fxMove = clamp(fxPressure + rand(-0.22, 0.22) * (0.8 + m.marketVolatility * 0.12), -1.4, 1.8);
    m.exchange = clamp(m.exchange * (1 + fxMove / 100), 8000, 40000);
    m.foreignReserves = clamp(m.foreignReserves + (m.currentAccount / 365) * 0.72 - fxPressure * 0.025 + rand(-0.025, 0.025), 1, 500);

    const depositGrowth = 0.00012 + (m.approval - 60) * 0.000008 - Math.max(0, m.inflation - 6) * 0.00001;
    m.bankDeposits = clamp(m.bankDeposits * (1 + depositGrowth), 100, 30000);
    const creditDemand = (m.growth - 3.5) * 0.0015 - (p.interestRate - 5.5) * 0.002 - (p.reserveRequirement - 8) * 0.0012;
    const creditCapacityRatio = clamp(1 - p.reserveRequirement / 100, 0.55, 0.96);
    m.privateCredit = clamp(m.privateCredit * (1 + creditDemand), 100, m.bankDeposits * creditCapacityRatio * 2.2);
    m.nplRate = clamp(m.nplRate + (m.unemployment - 6) * 0.0022 + (p.interestRate - 5.5) * 0.0012 - (m.growth - 3.5) * 0.0015, 0.5, 30);
    m.marketVolatility = clamp(2.15 + Math.max(0, m.inflation - 4) * 0.12 + Math.max(0, m.nplRate - 3) * 0.24 + fiscalRisk * 2 + Math.max(0, 55 - m.approval) * 0.025, 0.7, 8);
    const marketPulse = rand(-0.5, 0.5) * m.marketVolatility * 0.9;
    const marketPctMove = (m.growth - 4) * 0.16 - (m.inflation - 3.2) * 0.13 - (p.interestRate - 5.5) * 0.14 + (m.investment - 50) * 0.035 + (m.approval - 60) * 0.035 - (m.nplRate - 3) * 0.10 + marketPulse;
    m.market = clamp(m.market * (1 + clamp(marketPctMove, -12, 12) / 100), 100, 12000);
  }

  function updateCompetitors(state) {
    const m = state.metrics;
    state.countries.forEach(country => {
      if (country.player) {
        country.gdp = m.gdp; country.growth = m.growth; country.population = m.population;
        ['education','health','environment','defense','culture','infrastructure','agriculture','energy','research'].forEach(k => { country[k] = m[k]; });
      } else {
        const globalCycle = Math.sin((state.dayIndex + country.gdp) / 95) * 0.28;
        const shock = rand(-0.25, 0.25);
        country.growth = clamp((country.baseGrowth || country.growth) + globalCycle + shock, -6, 10);
        country.gdp *= 1 + country.growth / 100 / 365;
        country.population = Math.max(2, country.population * (1 + clamp(0.00002 + (country.growth - 3) * 0.000003, -0.00005, 0.00008)));
        country.inflation = clamp((country.inflation || 3.2) + (3.2 - (country.inflation || 3.2)) * 0.008 + rand(-0.025, 0.025), 0.2, 25);
        ['education','health','environment','defense','culture','infrastructure','energy','agriculture','research'].forEach(k => {
          const current = Number(country[k] ?? 50);
          const base = Number(country.baseScores?.[k] ?? current);
          const investmentTrend = (country.growth - 3.5) * 0.0035 + globalCycle * 0.006;
          country[k] = clamp(current + (base - current) * 0.001 + investmentTrend + rand(-0.012, 0.012), 0, 100);
        });
      }
    });
  }

  function dailyStep(state) {
    if (!state.started || state.paused || state.gameOver) return;
    state.dayIndex += 1;
    const m = state.metrics;
    const p = state.policies;

    // Bank sentral memutuskan sendiri; usulan fiskal berlaku setelah jeda koordinasi.
    if (p.rateApplyDay !== null && state.dayIndex >= p.rateApplyDay) {
      const previous = p.interestRate;
      p.interestRate = p.proposedInterestRate;
      p.rateApplyDay = null;
      pushLog(state, `Bank sentral menyetujui usulan suku bunga: ${previous.toFixed(2)}% → ${p.interestRate.toFixed(2)}%.`, 'system');
    }
    if (p.reserveApplyDay !== null && state.dayIndex >= p.reserveApplyDay) {
      const previous = p.reserveRequirement;
      p.reserveRequirement = p.proposedReserveRequirement;
      p.reserveApplyDay = null;
      pushLog(state, `Bank sentral mengubah GWM: ${previous.toFixed(1)}% → ${p.reserveRequirement.toFixed(1)}%.`, 'system');
    }

    updateSectors(state);
    let fiscal = calculateFiscal(state);
    state.lastDaily = { ...fiscal, dailyBalance: fiscal.balance / 365 };
    const dailyNet = fiscal.balance / 365;
    if (dailyNet < 0) {
      const deficit = -dailyNet;
      const cashUsed = Math.min(Math.max(m.cash, 0), deficit);
      m.cash = Math.max(0, m.cash - cashUsed);
      m.debtNominal += deficit - cashUsed;
    } else {
      m.cash += dailyNet * 0.65;
      m.debtNominal = Math.max(0, m.debtNominal - dailyNet * 0.35);
    }

    const debtBurden = fiscal.debtService / Math.max(1, fiscal.revenue) * 100;
    const productive = (m.infrastructure + m.energy + m.agriculture + m.research) / 4;
    const publicInvestment = (state.budgets.infrastructure - 28) * 0.035 + (state.budgets.research - 8) * 0.075 + (state.budgets.education - 24) * 0.018 + (state.budgets.energy - 8) * 0.04;
    const taxDrag = Math.max(0, p.taxRate - 12) * 0.035;
    const rateDrag = Math.max(0, p.interestRate - 5.75) * 0.22;
    m.growth = clamp(3.15 + publicInvestment + (m.investment - 50) * 0.026 + (productive - 55) * 0.018 - taxDrag - rateDrag - Math.max(0, m.inflation - 5) * 0.12 - Math.max(0, m.nplRate - 3) * 0.06 - Math.max(0, debtBurden - 10) * 0.018 + (state.growthShock || 0), -8, 12);
    m.growth += rand(-0.11, 0.11) * (0.7 + m.marketVolatility * 0.1);
    state.growthShock = (state.growthShock || 0) * 0.90;
    if (Math.abs(state.growthShock) < 0.001) state.growthShock = 0;
    m.gdp *= 1 + m.growth / 100 / 365;

    const deficitPressure = Math.max(0, -fiscal.balance) / Math.max(1, fiscal.revenue);
    const stanceBias = p.fiscalStance === 'stimulus' ? 0.001 : p.fiscalStance === 'consolidation' ? -0.0007 : 0;
    const monetaryBias = p.interestRate > 7 ? -0.0013 : p.interestRate < 4 ? 0.0008 : 0;
    const inflationTarget = 3.1 + Math.max(0, p.taxRate - 12) * 0.025 + (p.greenIncentive ? -0.05 : 0);
    const inflationShock = (m.commodityPrice - 100) * 0.00016 + Math.max(0, m.exchange / 15800 - 1) * 0.11;
    const inflationNoise = rand(-0.025, 0.025) * (0.8 + m.marketVolatility * 0.08);
    m.inflation = clamp(m.inflation + (inflationTarget - m.inflation) * 0.004 - (p.interestRate - 5.75) * 0.0018 + (state.budgets.subsidies - 17) * 0.00009 + deficitPressure * 0.018 + inflationShock * 0.004 + monetaryBias + stanceBias + inflationNoise, -0.5, 35);

    const unemploymentTarget = clamp(8.1 - (m.growth - 3.5) * 0.42 - (m.investment - 50) * 0.022 - (productive - 55) * 0.018, 3.2, 21);
    m.unemployment = clamp(m.unemployment + (unemploymentTarget - m.unemployment) * 0.009 + rand(-0.018, 0.018), 1.5, 35);
    const affordabilityPenalty = Math.max(0, m.inflation - 3.5) * 0.8;
    const serviceBonus = ((m.health - 60) + (m.education - 60)) * 0.025;
    const approvalTarget = clamp(60 + (m.growth - 4) * 2.0 - affordabilityPenalty - (m.unemployment - 6) * 0.8 + serviceBonus + (state.budgets.subsidies - 17) * 0.12 - (m.socialTension - 30) * 0.12, 5, 94);
    m.approval = clamp(m.approval + (approvalTarget - m.approval) * 0.005 + rand(-0.09, 0.09), 0, 100);

    const investmentMomentum = (m.infrastructure - 57) * 0.0003 + (m.education - 56) * 0.00012 + (m.energy - 51) * 0.00013 + (m.environment - 49) * 0.00005 + (m.research - 43) * 0.00009 - taxDrag * 0.0008 - Math.max(0, m.inflation - 6) * 0.0002;
    m.investment = clamp(m.investment + investmentMomentum + rand(-0.025, 0.025), 5, 100);

    const populationGrowth = clamp(1.05 + (m.approval - 55) * 0.012 - Math.max(0, m.inflation - 5) * 0.055 - Math.max(0, m.unemployment - 7) * 0.045 + (m.education - 55) * 0.006, -2.5, 2.6);
    m.population = Math.max(8, m.population * (1 + populationGrowth / 100 / 365));
    m.poverty = clamp(m.poverty + ((13.5 - (m.approval - 55) * 0.055 - (m.growth - 4) * 0.22 + Math.max(0,m.inflation-5)*0.08) - m.poverty) * 0.004, 2, 45);
    const purchasingTarget = clamp(100 - Math.max(0, m.inflation - 3.5) * 4 - Math.max(0, m.unemployment - 6) * 1.5 + (m.approval - 60) * 0.1 + (state.budgets.subsidies - 17) * 0.22, 25, 115);
    m.purchasingPower = clamp(m.purchasingPower + (purchasingTarget - m.purchasingPower) * 0.018 + rand(-0.06, 0.06), 20, 120);

    updateExternalAndBanking(state, deficitPressure);

    // Tekanan pangan, hunian, ketimpangan, dan konflik sosial dapat memicu rangkaian peristiwa baru.
    m.foodPressure = clamp(m.foodPressure + (m.commodityPrice - 100) * 0.007 + (m.inflation - 3.2) * 0.025 - (m.agriculture - 50) * 0.012 + rand(-0.3, 0.3), 0, 100);
    m.housingPressure = clamp(m.housingPressure + (m.population / 36 - 1) * 0.16 + (m.unemployment - 6) * 0.018 - (m.infrastructure - 50) * 0.012 + rand(-0.18, 0.18), 0, 100);
    m.inequality = clamp(m.inequality + Math.max(0, m.unemployment - 6) * 0.012 + Math.max(0, m.inflation - 4) * 0.008 - (m.education - 50) * 0.006 - (state.budgets.subsidies - 17) * 0.004 + rand(-0.08, 0.08), 0, 100);
    m.socialTension = clamp(m.socialTension + (m.inflation - 3.2) * 0.018 + (m.unemployment - 6.1) * 0.028 + (m.inequality - 43) * 0.009 + (m.foodPressure - 27) * 0.01 + (m.approval - 60) * -0.018 + rand(-0.35, 0.35), 0, 100);

    // Migrasi bersih mengikuti prospek kerja, biaya hidup dan tingkat kepercayaan.
    const migration = 0.000014 + (m.growth - 3.5) * 0.000006 + (m.approval - 60) * 0.0000012 - Math.max(0,m.unemployment-8)*0.000006 - Math.max(0,m.inflation-8)*0.000003 - Math.max(0,55-m.purchasingPower)*0.0000015;
    m.population = Math.max(8, m.population * (1 + clamp(migration, -0.00035, 0.00012)));

    // Pesaing memiliki siklus ekonomi sendiri, sehingga peringkat dapat berubah.
    updateCompetitors(state);

    if (state.activeEvent) {
      state.activeEvent.daysLeft -= 1;
      if (state.activeEvent.daysLeft <= 0) {
        applyEffects(state, state.activeEvent.expiry || {});
        pushLog(state, `Batas keputusan terlewat: ${state.activeEvent.title}. Konsekuensi otomatis diberlakukan.`, 'alert');
        state.history.unshift({ day: state.dayIndex, event: state.activeEvent.title, decision: 'Tenggat terlewat' });
        state.activeEvent = null;
        state.nextEventDay = state.dayIndex + eventDelay(state);
      }
    } else if (state.dayIndex >= state.nextEventDay) {
      spawnEvent(state);
    }

    if (state.dayIndex % 5 === 0) {
      state.chartSeries.push({ day: state.dayIndex, gdp: m.gdp, inflation: m.inflation, market: m.market, approval: m.approval, reserves: m.foreignReserves });
      if (state.chartSeries.length > 80) state.chartSeries.shift();
    }
    if (state.dayIndex % 7 === 0) {
      const current = calculateFiscal(state);
      pushLog(state, `Ringkasan mingguan: APBN ${current.balance >= 0 ? 'surplus' : 'defisit'} ${Math.abs(current.balance).toFixed(1)} T/tahun; kepuasan ${m.approval.toFixed(1)}; kurs Rp${Math.round(m.exchange).toLocaleString('id-ID')}/USD.`, 'system');
    }
    checkGameOver(state);
  }

  function setBudget(state, id, value) {
    if (!(id in state.budgets)) return false;
    state.budgets[id] = clamp(Number(value), 0, 100);
    return true;
  }

  function changePolicy(state, key, value) {
    if (key === 'taxRate') state.policies.taxRate = clamp(Number(value), 5, 25);
    if (key === 'interestRate') state.policies.proposedInterestRate = clamp(Number(value), 2, 12);
    if (key === 'reserveRequirement') state.policies.proposedReserveRequirement = clamp(Number(value), 4, 20);
    if (key === 'tradeOpenness') state.policies.tradeOpenness = clamp(Number(value), 10, 100);
    if (key === 'taxRelief' || key === 'greenIncentive') state.policies[key] = Boolean(value);
    if (key === 'fiscalStance' && ['balanced','stimulus','consolidation'].includes(value)) state.policies.fiscalStance = value;
  }

  function submitMonetaryProposal(state) {
    const p = state.policies;
    if (p.rateApplyDay !== null || p.reserveApplyDay !== null) return false;
    const rateChanged = Math.abs(p.proposedInterestRate - p.interestRate) > 0.001;
    const reserveChanged = Math.abs(p.proposedReserveRequirement - p.reserveRequirement) > 0.001;
    if (!rateChanged && !reserveChanged) return false;
    p.rateApplyDay = rateChanged ? state.dayIndex + 3 : null;
    p.reserveApplyDay = reserveChanged ? state.dayIndex + 3 : null;
    pushLog(state, 'Kementerian Keuangan mengirim rekomendasi koordinasi moneter kepada bank sentral. Implementasi memerlukan jeda tiga hari simulasi.', 'system');
    return true;
  }

  function serialize(state) {
    return JSON.stringify({ ...state, lastUpdate: Date.now() });
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(C.saveKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || ![1,2].includes(parsed.version) || !parsed.metrics || !parsed.budgets) return null;
      const base = createState();
      const merged = {
        ...base, ...parsed,
        version: 2,
        growthShock: Number.isFinite(parsed.growthShock) ? parsed.growthShock : 0,
        metrics: { ...base.metrics, ...parsed.metrics },
        policies: { ...base.policies, ...parsed.policies },
        budgets: { ...base.budgets, ...parsed.budgets }
      };
      merged.countries = Array.isArray(parsed.countries) ? parsed.countries.map(country => {
        if (country.player) return country;
        const defaults = base.countries.find(item => item.id === country.id) || {};
        const scoreKeys = ['education','health','environment','defense','culture','infrastructure','energy','agriculture','research'];
        const baseScores = { ...(defaults.baseScores || {}), ...(country.baseScores || {}) };
        scoreKeys.forEach(key => {
          if (!Number.isFinite(Number(country[key]))) country[key] = Number(defaults[key] ?? 50);
          if (!Number.isFinite(Number(baseScores[key]))) baseScores[key] = Number(country[key] ?? 50);
        });
        return { ...country, baseScores, baseGrowth: Number.isFinite(country.baseGrowth) ? country.baseGrowth : Number(country.growth || 3.5) };
      }) : base.countries;
      merged.log = Array.isArray(parsed.log) ? parsed.log : base.log;
      merged.history = Array.isArray(parsed.history) ? parsed.history : [];
      merged.chartSeries = Array.isArray(parsed.chartSeries) ? parsed.chartSeries : base.chartSeries;
      merged.eventDeck = Array.isArray(parsed.eventDeck) ? parsed.eventDeck : [];
      merged.paused = true;
      merged.dayProgress = 0;
      return merged;
    } catch (error) {
      console.warn('Save tidak dapat dibaca:', error);
      return null;
    }
  }

  function saveState(state) {
    try { localStorage.setItem(C.saveKey, serialize(state)); return true; }
    catch (error) { console.warn('Penyimpanan gagal:', error); return false; }
  }

  window.SimulationEngine = {
    createState, dateFromIndex, annualBudget, calculateFiscal, dailyStep,
    setBudget, changePolicy, submitMonetaryProposal, resolveEvent,
    pushLog, saveState, loadState, applyEffects, clamp
  };
})();
