/*
 * "Kritik Alarm" V3 revizyonu için uygulama ekranları — sifakapp kaynak kodundan (02.10.2026):
 *   UI2.iosLock()   iPhone kilit ekranı: Dynamic Island'da "Sessiz", kritik bildirim, Canlı Aktivite kartı
 *                   (ios/MedicationWidget/MedicationWidgetLiveActivity.swift: siyah kart, HAPŞU / İlaç Vakti, geri sayım halkası,
 *                    Atla #262626 / Ertele rgb(.92,.35,.07) / Kullan rgb(.06,.65,.40), köşe 26)
 *   UI2.androidAlarm()  tam ekran alarm (lib/.../alarm/full_screen_alarm_page.dart: #1D2434→#151928, Manrope 800 saat,
 *                    cam yemek kartı, cam ilaç adı, "Kaydır", Ertele #FB923C ← → Kullan #4ADE80 kaydırıcısı, beyaz başparmak)
 *   UI2.levels()    bildirim seviyesi seçici (widgets/inputs/alert_level_selector.dart: Normal #2DD4BF, Orta #F59E0B, İleri #DC2626)
 * Ölçüler Flutter/SwiftUI mantıksal birimi (390 × 844). İlaç adı temsilîdir.
 */
(function () {
  'use strict'
  // dil: <html lang="en"> ise İngilizce; ROOT: /en/ gibi alt sayfalarda varlık yolunun öneki (<html data-root="../">)
  const EN = document.documentElement.lang === 'en'
  const ROOT = document.documentElement.dataset.root || ''
  const t = (tr, en) => (EN ? en : tr)
  const css = `
  .i2 { position: absolute; left: 0; top: 0; width: 390px; height: 844px; overflow: hidden; font-family: 'Manrope', sans-serif; color: #fff; }
  .i2-wall { position: absolute; inset: 0; background: radial-gradient(130% 70% at 20% 10%, #3B5B8C 0%, #1E3157 40%, #0B1428 100%); }
  .i2-wall2 { position: absolute; inset: 0; background: radial-gradient(80% 50% at 85% 90%, rgba(19,182,236,.35), rgba(19,182,236,0) 70%); }
  .i2-date { position: absolute; left: 0; right: 0; top: 74px; text-align: center; font-weight: 600; font-size: 20px; color: rgba(255,255,255,.85); }
  .i2-clock { position: absolute; left: 0; right: 0; top: 98px; text-align: center; font-family: -apple-system, 'SF Pro Display', 'Manrope', sans-serif; font-weight: 600; font-size: 104px; letter-spacing: -0.03em; line-height: 1; color: rgba(255,255,255,.95); }
  .i2-island { position: absolute; left: 50%; top: 11px; height: 37px; border-radius: 19px; background: #000; display: flex; align-items: center; justify-content: space-between; gap: 16px; box-sizing: border-box; padding: 0 14px; overflow: hidden; }
  .i2-island .il { display: flex; align-items: center; gap: 7px; font-weight: 700; font-size: 15px; color: #fff; white-space: nowrap; }
  .i2-island .ir { font-weight: 700; font-size: 14px; color: #FF453A; white-space: nowrap; }
  .i2-note { position: absolute; left: 10px; right: 10px; top: 268px; height: 86px; border-radius: 24px; background: rgba(28,32,44,.62); backdrop-filter: blur(16px);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
  .i2-note img { position: absolute; left: 14px; top: 18px; width: 40px; height: 40px; border-radius: 10px; }
  .i2-note .nt { position: absolute; left: 66px; top: 17px; font-weight: 700; font-size: 16px; }
  .i2-note .nb { position: absolute; left: 66px; top: 41px; font-weight: 500; font-size: 15px; color: rgba(255,255,255,.86); white-space: nowrap; }
  .i2-note .nn { position: absolute; right: 16px; top: 18px; font-weight: 500; font-size: 13px; color: rgba(255,255,255,.55); }
  .i2-note .nk { position: absolute; right: 14px; top: 44px; display: flex; align-items: center; gap: 4px; font-weight: 700; font-size: 11px; color: #FF6B60; letter-spacing: .3px; }
  /* Canlı Aktivite */
  .la { position: absolute; left: 0; top: 0; width: 362px; height: 198px; border-radius: 26px; background: #000; color: #fff; font-family: -apple-system, 'Geist', 'Manrope', sans-serif; box-sizing: border-box; }
  .la-ic { position: absolute; left: 14px; top: 14px; width: 36px; height: 36px; border-radius: 8px; background: rgba(10,132,255,.2); display: grid; place-items: center; }
  .la-k { position: absolute; left: 58px; top: 15px; font-size: 9px; font-weight: 600; letter-spacing: 1.5px; color: #808080; }
  .la-t { position: absolute; left: 58px; top: 28px; font-size: 14px; font-weight: 500; }
  .la-tm { position: absolute; right: 14px; top: 10px; width: 48px; height: 48px; }
  .la-tm b { position: absolute; inset: 0; display: grid; place-items: center; font-family: 'Geist Mono', ui-monospace, monospace; font-size: 10px; font-weight: 700; }
  .la-n { position: absolute; left: 0; right: 0; top: 66px; text-align: center; font-size: 20px; font-weight: 700; letter-spacing: -.2px; }
  .la-s { position: absolute; left: 0; right: 0; top: 94px; text-align: center; font-size: 12px; white-space: nowrap; }
  .la-s .o { color: #FF9F0A; font-weight: 700; } .la-s .g { color: #999; font-weight: 500; } .la-s .d { color: #666; margin: 0 6px; }
  .la-b { position: absolute; top: 136px; height: 36px; border-radius: 26px; display: grid; place-items: center; font-size: 13px; font-weight: 700; }
  /* Android tam ekran alarm */
  .a2 { position: absolute; left: 0; top: 0; width: 390px; height: 844px; overflow: hidden; font-family: 'Manrope', sans-serif; color: #fff;
    background: linear-gradient(135deg, #1D2434 0%, #151928 100%); }
  .a2-g1 { position: absolute; inset: 0; background: radial-gradient(circle at 10% 20%, rgba(138,165,255,.15) 0%, rgba(138,165,255,0) 38%); }
  .a2-g2 { position: absolute; inset: 0; background: radial-gradient(circle at 90% 80%, rgba(135,206,250,.10) 0%, rgba(135,206,250,0) 45%); }
  .a2-sb { position: absolute; left: 26px; right: 22px; top: 15px; height: 20px; display: flex; justify-content: space-between; font-weight: 600; font-size: 15px; color: rgba(255,255,255,.92); }
  .a2-punch { position: absolute; left: 186px; top: 14px; width: 18px; height: 18px; border-radius: 9px; background: #05070a; box-shadow: 0 0 0 1.5px rgba(255,255,255,.06); }
  .a2-time { position: absolute; left: 0; right: 0; top: 150px; text-align: center; font-weight: 800; font-size: 110px; line-height: 1; letter-spacing: -2px; }
  .a2-meal { position: absolute; left: 147px; top: 300px; width: 96px; height: 96px; border-radius: 24px; display: grid; place-items: center;
    background: linear-gradient(225deg, rgba(255,255,255,.4) 0%, rgba(255,255,255,.05) 60%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); backdrop-filter: blur(10px); }
  .a2-mt { position: absolute; left: 0; right: 0; top: 412px; text-align: center; font-weight: 700; font-size: 30px; letter-spacing: .5px; color: #EEEEEE; }
  .a2-lab { position: absolute; left: 24px; right: 24px; top: 560px; height: 76px; border-radius: 22px; display: grid; place-items: center;
    background: linear-gradient(135deg, rgba(255,255,255,.16), rgba(255,255,255,.05)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }
  .a2-lab span { font-weight: 700; font-size: 28px; background: linear-gradient(90deg, #FFFFFF, #DBEAFE 50%, #FFFFFF); -webkit-background-clip: text; background-clip: text; color: transparent; white-space: nowrap; }
  .a2-sl { position: absolute; left: 24px; right: 24px; top: 704px; height: 80px; border-radius: 40px; overflow: hidden;
    background: linear-gradient(90deg, rgba(251,146,60,.3), rgba(255,255,255,.1), rgba(74,222,128,.3)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
  .a2-sl .sl { position: absolute; left: 24px; top: 0; bottom: 0; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 18px; color: #FB923C; }
  .a2-sl .sr { position: absolute; right: 24px; top: 0; bottom: 0; display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 18px; color: #4ADE80; }
  .a2-th { position: absolute; left: 163px; top: 712px; width: 64px; height: 64px; border-radius: 32px; background: linear-gradient(135deg, #FFFFFF, #E2E8F0);
    box-shadow: 0 4px 8px rgba(0,0,0,.2); display: grid; place-items: center; }
  .a2-sw { position: absolute; left: 0; right: 0; top: 660px; text-align: center; font-weight: 500; font-size: 14px; letter-spacing: 1px; color: rgba(255,255,255,.7); }
  /* seviye seçici (sahne pikseli; k = 2.4 px/pt) */
  .lv { position: absolute; left: 0; top: 0; width: 940px; box-sizing: border-box; border-radius: 62px; padding: 46px 40px 40px; font-family: 'Manrope', sans-serif;
    background: rgba(255,255,255,.78); box-shadow: 0 0 0 4px rgba(255,255,255,.9), 0 40px 70px -40px rgba(21,50,74,.45), 0 10px 24px -14px rgba(21,50,74,.2); }
  .lv-h { display: flex; align-items: center; gap: 18px; font-weight: 900; font-size: 27px; letter-spacing: 3px; color: #64748B; }
  .lv-row { position: relative; margin-top: 34px; height: 236px; }
  .lv-seg { position: absolute; top: 0; width: 280px; height: 236px; border-radius: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
  .lv-seg .lt { font-weight: 700; font-size: 38px; color: #1E293B; }
  .lv-seg .ls { font-weight: 500; font-size: 29px; color: rgba(30,41,59,.6); text-align: center; line-height: 1.2; white-space: nowrap; }
  .lv-fill { position: absolute; top: 0; height: 236px; border-radius: 48px; }
  .lv-d { margin-top: 30px; border-radius: 40px; padding: 30px 36px; font-weight: 600; font-size: 31px; line-height: 1.35; color: #334155; min-height: 126px; box-sizing: border-box; position: relative; }
  `
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)
  const mk = (cls, html) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; return e }

  const BELL_OFF = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 3.9A6 6 0 0 1 18 9c0 3.2.6 5.1 1.4 6.3M6.3 6.4A6 6 0 0 0 6 9c0 5-2 6.5-2 6.5h11.5"/><path d="M10.3 19a1.9 1.9 0 0 0 3.4 0"/><path d="M3 3l18 18"/></svg>`
  const PILLS = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><g transform="rotate(-45 12 12)"><path d="M8 12V7a4 4 0 0 1 8 0v5z"/><path d="M8 13h8v4a4 4 0 0 1-8 0z" opacity=".55"/></g></svg>`
  const SPK = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="${c}"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>`

  function iosLock() {
    const el = mk('i2', `
      <div class="i2-wall"></div><div class="i2-wall2"></div>
      <div class="i2-date">${t('Cuma, 3 Ekim', 'Friday, October 3')}</div><div class="i2-clock">03:00</div>
      <div class="i2-note"><img src="${ROOT}assets/img/app-icon.png" alt=""><div class="nt">${t('İlaç Vakti', 'Dose Time')}</div><div class="nn">${t('şimdi', 'now')}</div>
        <div class="nb">${t('Tansiyon ilacı 5 mg · 1 adet', 'BP med 5 mg · 1 tablet')}</div><div class="nk">${SPK('#FF6B60', 13)}${t('KRİTİK UYARI', 'CRITICAL ALERT')}</div></div>
      <div class="la" style="left:14px;top:600px">
        <div class="la-ic">${PILLS('#0A84FF', 18)}</div><div class="la-k">HAPŞU</div><div class="la-t">${t('İlaç Vakti', 'Dose Time')}</div>
        <div class="la-tm"><svg width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="none" stroke="#333" stroke-width="2.5"/>
          <circle class="arc" cx="24" cy="24" r="21" fill="none" stroke="#0A84FF" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 24 24)" stroke-dasharray="131.95" stroke-dashoffset="0"/></svg><b class="cd">60:00</b></div>
        <div class="la-n">${t('TANSİYON İLACI 5 MG', 'BLOOD PRESSURE MED 5 MG')}</div>
        <div class="la-s"><span class="o">${t('Aç karnına', 'Before meal')}</span><span class="d">·</span><span class="g">${t('Ağızdan Kapsül', 'Oral Capsule')}</span></div>
        <div class="la-b" style="left:14px;width:84px;background:#262626;color:#B3B3B3">${t('Atla', 'Skip')}</div>
        <div class="la-b" style="left:106px;width:84px;background:rgb(235,89,18)">${t('Ertele', 'Snooze')}</div>
        <div class="la-b" style="left:198px;width:150px;background:rgb(15,166,102)">${t('Kullan', 'Take')}</div>
      </div>
      <div class="i2-island"><span class="il">${BELL_OFF('#FF453A', 17)}<span class="ilt">${t('Sessiz', 'Silent')}</span></span><span class="ir">${t('AÇIK', 'ON')}</span></div>`)
    const q = (c) => el.querySelector(c)
    return { el, island: q('.i2-island'), ilt: q('.ilt'), ir: q('.ir'), note: q('.i2-note'), la: q('.la'), arc: q('.arc'), cd: q('.cd'), clock: q('.i2-clock') }
  }

  function androidAlarm() {
    const el = mk('a2', `
      <div class="a2-g1"></div><div class="a2-g2"></div><div class="a2-punch"></div>
      <div class="a2-sb"><span>03:00</span><span style="display:flex;gap:6px;align-items:center"><svg width="15" height="12" viewBox="0 0 16 12" fill="#fff"><path d="M8 11.5 0.6 3.4a10.6 10.6 0 0 1 14.8 0z"/></svg><svg width="9" height="15" viewBox="0 0 9 15" fill="#fff"><rect x="2.5" y="0" width="4" height="2" rx=".6"/><rect x="0" y="1.5" width="9" height="13.5" rx="1.8"/></svg></span></div>
      <div class="a2-time">03:00</div>
      <div class="a2-meal"><svg width="48" height="48" viewBox="0 0 24 24" fill="rgba(255,255,255,.8)"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg></div>
      <div class="a2-mt">${t('Aç karnına', 'Before meal')}</div>
      <div class="a2-lab"><span>${t('Tansiyon ilacı 5 mg', 'BP med 5 mg')}</span></div>
      <div class="a2-sw">${t('Kaydır', 'Slide')}<br><svg width="20" height="14" viewBox="0 0 24 16"><path d="M5 4l7 7 7-7" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="a2-sl"><div class="sl"><svg width="28" height="28" viewBox="0 0 24 24" fill="#FB923C"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7z"/></svg>${t('Ertele', 'Snooze')}</div>
        <div class="sr">${t('Kullan', 'Use')}<svg width="28" height="28" viewBox="0 0 24 24" fill="#4ADE80"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8z"/></svg></div></div>
      <div class="a2-th"><svg width="40" height="40" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="rgba(0,0,0,.6)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="a2-done" style="position:absolute;inset:0;background:rgba(16,166,102,.0)"></div>`)
    const q = (c) => el.querySelector(c)
    return { el, th: q('.a2-th'), sl: q('.a2-sl'), sw: q('.a2-sw'), time: q('.a2-time'), done: q('.a2-done'), sr: q('.a2-sl .sr'), sll: q('.a2-sl .sl') }
  }

  const LEVELS = [
    { k: 'normal', c: '#2DD4BF', label: 'Normal', ios: 'Hafif Bildirim', and: 'Hafif bildirim', icon: '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.3 19a1.9 1.9 0 0 0 3.4 0" fill="none" stroke="currentColor" stroke-width="2"/>',
      dios: 'Standart bir bildirim gönderir. Sizi rahatsız etmeden doz saatinizi hatırlatır.', dand: 'Hafif bildirimler ile rahatsız etmez, sadece hatırlatır.' },
    { k: 'medium', c: '#F59E0B', label: 'Orta', ios: 'Canlı Uyarı', and: 'Güçlü uyarı', icon: '<path d="M12 3 2 20h20z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4M12 17v.3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      dios: 'Kilit ekranında 1 saatlik Canlı Aktivite başlatır.', dand: 'Kilit ekranında tam ekran arama gibi bildirim gelir.' },
    { k: 'high', c: '#DC2626', label: 'İleri', ios: 'Kritik Alarm', and: 'Zorla uyandırır', icon: '<circle cx="12" cy="13" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 13l2 2 4-4M4 5l3-2.5M20 5l-3-2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      dios: 'Sen yanıtlayana kadar aralıklı Kritik Uyarı bildirimleri gönderir.', dand: 'Sen yanıtlayana kadar arka arkaya çalmaya devam eder.' },
  ]
  function levels() {
    const el = mk('lv', `<div class="lv-h"><svg width="46" height="46" viewBox="0 0 24 24" fill="#13B6EC"><path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11c0-3.07-1.64-5.64-4.5-6.32V4a1.5 1.5 0 0 0-3 0v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1zM19.6 4.4l-1.4 1.4A8.5 8.5 0 0 1 20.5 11h2a10.5 10.5 0 0 0-2.9-6.6zM3.5 11a8.5 8.5 0 0 1 2.3-5.2L4.4 4.4A10.5 10.5 0 0 0 1.5 11z"/></svg>BİLDİRİM SEVİYESİ</div>
      <div class="lv-row"><div class="lv-fill"></div>${LEVELS.map((l, i) => `<div class="lv-seg" data-i="${i}" style="left:${i * 290}px"><svg width="58" height="58" viewBox="0 0 24 24" style="color:${l.c}">${l.icon}</svg><div class="lt">${l.label}</div><div class="ls"><span class="los">${l.ios}</span></div></div>`).join('')}</div>
      <div class="lv-d"><span class="dt"></span></div>`)
    const q = (c) => el.querySelector(c)
    return { el, fill: q('.lv-fill'), segs: [...el.querySelectorAll('.lv-seg')], d: q('.lv-d'), dt: q('.dt') }
  }
  /** seçili seviye (sürekli değer: 0 = Normal … 2 = İleri), platform 'ios' | 'and' */
  function levelState(s, v, os) {
    const i0 = Math.max(0, Math.min(2, Math.round(v)))
    s.fill.style.left = (v * 290).toFixed(2) + 'px'; s.fill.style.width = '280px'
    const a = Math.floor(Math.max(0, Math.min(1.999, v))), u = Math.max(0, Math.min(1, v - a))
    const mix = (c1, c2, p) => { const h = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16)); const A = h(c1), B = h(c2); return `rgb(${A.map((x, k) => Math.round(x + (B[k] - x) * p)).join(',')})` }
    s.fill.style.background = mix(LEVELS[a].c, LEVELS[Math.min(2, a + 1)].c, u)
    s.segs.forEach((g, i) => {
      const on = Math.max(0, 1 - Math.abs(v - i))
      g.querySelector('svg').style.color = on > 0.5 ? '#FFFFFF' : LEVELS[i].c
      g.querySelector('.lt').style.color = on > 0.5 ? '#FFFFFF' : '#1E293B'
      g.querySelector('.ls').style.color = on > 0.5 ? 'rgba(255,255,255,.92)' : 'rgba(30,41,59,.6)'
      g.querySelector('.los').textContent = os === 'and' ? LEVELS[i].and : LEVELS[i].ios
    })
    const L = LEVELS[i0]
    s.dt.textContent = os === 'and' ? L.dand : L.dios
    s.d.style.background = mix(L.c, '#FFFFFF', 0.86)
  }

  window.UI2 = { iosLock, androidAlarm, levels, levelState, LEVELS, BELL_OFF }
})()
