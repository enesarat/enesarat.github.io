/*
 * Ekran görüntüsü gelene kadar telefonlarda gösterilen yer tutucu ekranlar (390 × 844 pt).
 * Uygulamanın açık temasını, Manrope yazısını ve renklerini izler; içerik temsilîdir.
 * screens/ klasörüne aynı adla gerçek ekran görüntüsü konduğunda site.js bunların yerine görüntüyü koyar.
 *   UIX.welcome()  UIX.scan()  UIX.care()  UIX.report()  UIX.badges()
 */
(function () {
  'use strict'
  const css = `
  .fx { position: absolute; left: 0; top: 0; width: 390px; height: 844px; overflow: hidden; font-family: 'Manrope', sans-serif; color: #1E293B; background: linear-gradient(180deg, #F6F8FB, #EEF3F8); }
  .fx-sb { position: absolute; left: 38px; right: 26px; top: 20px; display: flex; justify-content: space-between; font-weight: 700; font-size: 17px; color: #111; }
  .fx-sb.dark { color: #fff; }
  .fx-sb span:last-child { display: flex; gap: 6px; align-items: center; }
  .fx-a { position: absolute; }
  .fx-card { position: absolute; left: 17px; right: 17px; border-radius: 26px; background: #fff; box-shadow: 0 12px 28px -16px rgba(31,38,135,.22); }
  .fx-btn { position: absolute; left: 24px; right: 24px; height: 58px; border-radius: 29px; display: grid; place-items: center; font-weight: 700; font-size: 18px; color: #fff;
    background: linear-gradient(100deg, #16B4EA, #12C7C0); box-shadow: 0 14px 26px -12px rgba(22,180,234,.75); }
  .fx-chip { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 11px; border-radius: 11px; font-weight: 600; font-size: 13.5px; border: 1.5px solid; }
  .fx-badge { position: absolute; width: 104px; height: 128px; border-radius: 24px; background: #fff; box-shadow: 0 10px 22px -14px rgba(31,38,135,.25); text-align: center; }
  .fx-badge i { display: grid; place-items: center; width: 62px; height: 62px; margin: 16px auto 8px; border-radius: 50%; }
  .fx-badge b { display: block; font-weight: 700; font-size: 12.5px; line-height: 1.2; padding: 0 8px; }
  `
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)
  const sbIcons = (c) => `<svg width="18" height="12" viewBox="0 0 18 12" fill="${c}"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="26" height="12" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="${c}"/><rect x="2" y="2" width="16" height="9" rx="2.2" fill="${c}"/><rect x="24.6" y="4.2" width="1.8" height="4.6" rx="0.9" fill="${c}"/></svg>`
  const sb = (t, dark) => `<div class="fx-sb${dark ? ' dark' : ''}"><span>${t}</span><span>${sbIcons(dark ? '#fff' : '#1C2431')}</span></div>`
  const mk = (html, bg) => { const el = document.createElement('div'); el.className = 'fx'; if (bg) el.style.background = bg; el.innerHTML = html; return { el } }
  const A = (css, html) => `<div class="fx-a" style="${css}">${html || ''}</div>`

  function welcome() {
    return mk(`${sb('09:41')}
      ${A('left:-80px;top:-60px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,#C9F3FF,transparent 70%)')}
      ${A('right:-120px;top:300px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,#CFF7E8,transparent 70%)')}
      ${A('left:131px;top:150px;width:128px;height:128px;border-radius:30px;overflow:hidden;box-shadow:0 22px 40px -18px rgba(22,160,220,.7)', '<img src="assets/img/app-icon.png" alt="" style="width:100%;height:100%">')}
      ${A('left:0;right:0;top:318px;text-align:center;font-weight:800;font-size:40px;letter-spacing:-1.6px', 'hapşu')}
      ${A('left:40px;right:40px;top:378px;text-align:center;font-weight:500;font-size:18px;line-height:1.45;color:#475569', 'İlaç saatlerini sen değil,<br>telefonun hatırlasın.')}
      ${A('left:44px;right:44px;top:478px;display:flex;flex-direction:column;gap:12px', ['Kayıt yok', 'Şifre yok', 'Abonelik yok'].map((t) => `<div style="height:48px;border-radius:16px;background:rgba(255,255,255,.8);box-shadow:inset 0 0 0 1px #E2E8F0;display:flex;align-items:center;gap:12px;padding:0 16px;font-weight:600;font-size:16px"><span style="width:24px;height:24px;border-radius:12px;background:#10B981;display:grid;place-items:center"><svg width="14" height="14" viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${t}</div>`).join(''))}
      <div class="fx-btn" style="top:730px">Başla</div>`)
  }

  function scan() {
    return mk(`
      ${A('inset:0;background:radial-gradient(120% 70% at 30% 30%,#5C6B60 0%,#2B3330 55%,#141917 100%)')}
      ${A('left:-40px;top:470px;width:470px;height:420px;background:linear-gradient(180deg,#C9A27A,#9C7652);transform:skewY(-6deg);filter:blur(1px);opacity:.9')}
      ${sb('14:02', true)}
      ${A('left:16px;top:62px;width:44px;height:44px;border-radius:22px;background:rgba(0,0,0,.35);display:grid;place-items:center', '<svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>')}
      ${A('left:0;right:0;top:70px;text-align:center;font-weight:700;font-size:17px;color:#fff', 'Barkodu çerçeveye getir')}
      ${A('left:70px;top:210px;width:250px;height:300px;border-radius:18px;transform:rotate(-4deg);background:linear-gradient(160deg,#FFFFFF,#E9EEF2);box-shadow:0 30px 50px -20px rgba(0,0,0,.7)',
        A('left:0;right:0;top:0;height:64px;border-radius:18px 18px 0 0;background:linear-gradient(90deg,#12B5E8,#12C7C0)') +
        A('left:20px;top:84px;font-weight:800;font-size:26px;letter-spacing:-1px;color:#0F2A3D', 'TANSİYON<br>İLACI') +
        A('left:20px;top:156px;font-weight:600;font-size:15px;color:#64748B', '5 mg · 28 tablet') +
        A('left:46px;top:206px;width:158px;height:62px;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px,#111 8px 11px,transparent 11px 12px)'))}
      ${A('left:58px;top:392px;width:274px;height:116px;border:3px solid #2EE0C5;border-radius:22px;box-shadow:0 0 0 2000px rgba(0,0,0,.28),0 0 30px rgba(46,224,197,.6)')}
      ${A('left:72px;top:448px;width:246px;height:3px;border-radius:2px;background:#2EE0C5;box-shadow:0 0 16px #2EE0C5')}
      <div class="fx-card" style="top:600px;height:214px;border-radius:30px">
        ${A('left:20px;top:20px;display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;letter-spacing:1.2px;color:#10B981', '<span style="width:20px;height:20px;border-radius:10px;background:#10B981;display:grid;place-items:center"><svg width="12" height="12" viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>BARKOD TANINDI')}
        ${A('left:20px;top:52px;font-weight:800;font-size:24px;letter-spacing:-.8px', 'TANSİYON İLACI 5 MG')}
        ${A('left:20px;top:88px;display:flex;gap:8px', '<span class="fx-chip" style="color:#0284C7;border-color:#8FD3F5;background:#F7FCFF">Tablet</span><span class="fx-chip" style="color:#475569;border-color:#CBD5E1">28 adet</span>')}
        <div class="fx-btn" style="top:136px;left:20px;right:20px">Planı kur</div>
      </div>`, '#111')
  }

  function care() {
    const heart = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4h2c.7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.9 3.7 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>`
    return mk(`${sb('19:58')}
      ${A('left:16px;right:16px;top:66px;height:52px;border-radius:26px;background:#fff;box-shadow:0 10px 26px -14px rgba(31,38,135,.2);display:grid;place-items:center;font-weight:600;font-size:19px', 'Bakım Çemberi')}
      ${A('left:16px;right:16px;top:138px;height:190px;border-radius:30px;background:linear-gradient(135deg,#FF7AA2,#FF4F7B 45%,#F2557F);box-shadow:0 22px 40px -20px rgba(242,85,127,.8);overflow:hidden',
        A('right:-30px;top:-30px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.14)') +
        A('left:22px;top:24px;width:58px;height:58px;border-radius:20px;background:rgba(255,255,255,.22);display:grid;place-items:center', heart(32, '#fff')) +
        A('left:22px;top:98px;font-weight:800;font-size:26px;letter-spacing:-.8px;color:#fff', 'Annemin planı') +
        A('left:22px;top:134px;font-weight:600;font-size:15px;color:rgba(255,255,255,.9)', 'Bugün 2 / 3 doz · son görülme 18:42'))}
      <div class="fx-card" style="top:350px;height:136px">
        ${A('left:18px;top:18px;width:44px;height:44px;border-radius:15px;background:#E8F8F1;display:grid;place-items:center', '<svg width="22" height="22" viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" fill="none" stroke="#10B981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>')}
        ${A('left:76px;top:18px;font-weight:700;font-size:18px', 'Sabah · Tansiyon ilacı')}
        ${A('left:76px;top:44px;font-weight:500;font-size:15px;color:#64748B', 'Alındı · 09:04')}
        ${A('left:18px;top:84px;right:18px;height:34px;border-radius:12px;background:#F1F5F9;display:flex;align-items:center;padding-left:12px;font-weight:600;font-size:13.5px;color:#475569', 'Zamanında kullanıldı')}
      </div>
      <div class="fx-card" style="top:502px;height:168px;box-shadow:0 0 0 2px #FFD9B3,0 16px 30px -18px rgba(249,115,22,.6)">
        ${A('left:18px;top:18px;width:44px;height:44px;border-radius:15px;background:#FFF1E6;display:grid;place-items:center', '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F97316" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>')}
        ${A('left:76px;top:18px;font-weight:700;font-size:18px', 'Akşam · Tansiyon ilacı')}
        ${A('left:76px;top:44px;font-weight:600;font-size:15px;color:#F97316', '20:00 · 15 dk gecikti')}
        <div class="fx-btn" style="top:92px;left:18px;right:18px;height:54px;background:linear-gradient(100deg,#FF6B8B,#F2557F);box-shadow:0 12px 22px -12px rgba(242,85,127,.8)">${heart(18, '#fff')}&nbsp;&nbsp;Hatırlattım</div>
      </div>
      ${A('left:0;right:0;top:700px;text-align:center;font-weight:600;font-size:14px;color:#94A3B8', 'QR kodla bağlandı · iPhone ↔ Android')}`)
  }

  function report() {
    const bars = [62, 88, 74, 96, 70, 92, 84]
    return mk(`${sb('10:30')}
      ${A('left:16px;right:16px;top:66px;height:52px;border-radius:26px;background:#fff;box-shadow:0 10px 26px -14px rgba(31,38,135,.2);display:grid;place-items:center;font-weight:600;font-size:19px', 'Sağlık Raporu')}
      ${A('left:26px;right:26px;top:140px;height:560px;border-radius:10px;background:#fff;box-shadow:0 24px 50px -24px rgba(15,42,61,.45);padding:26px 24px;box-sizing:border-box',
        `<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-weight:800;font-size:22px;letter-spacing:-.8px">hapşu</b><span style="font-weight:700;font-size:10px;letter-spacing:1.4px;color:#64748B;text-align:right">SAĞLIK RAPORU<br>1 – 30 EKİM</span></div>
        <div style="height:1px;background:#E2E8F0;margin:16px 0"></div>
        <div style="font-weight:700;font-size:11px;letter-spacing:1.4px;color:#64748B">DOZ UYUMU</div>
        <div style="display:flex;align-items:flex-end;gap:10px;margin-top:6px"><b style="font-weight:800;font-size:44px;letter-spacing:-2px;color:#10B981">%92</b><span style="font-weight:600;font-size:13px;color:#64748B;margin-bottom:10px">83 / 90 doz</span></div>
        <div style="display:flex;align-items:flex-end;gap:9px;height:110px;margin-top:12px">${bars.map((b) => `<i style="flex:1;height:${b}%;border-radius:7px 7px 3px 3px;background:linear-gradient(180deg,#2BD3C6,#16B4EA)"></i>`).join('')}</div>
        <div style="height:1px;background:#E2E8F0;margin:18px 0 14px"></div>
        <div style="font-weight:700;font-size:11px;letter-spacing:1.4px;color:#64748B">TANSİYON</div>
        <svg width="290" height="90" viewBox="0 0 290 90" style="margin-top:8px"><path d="M0 30 H290 M0 60 H290" stroke="#EEF2F6"/><path d="M4 40 C40 22 70 50 104 34 S170 18 200 36 250 30 286 24" fill="none" stroke="#F2557F" stroke-width="3" stroke-linecap="round"/><path d="M4 70 C40 58 70 76 104 66 S170 54 200 66 250 60 286 56" fill="none" stroke="#8B5CF6" stroke-width="3" stroke-linecap="round"/></svg>
        <div style="height:1px;background:#E2E8F0;margin:12px 0 14px"></div>
        ${['Kan şekeri günlüğü', 'Randevular'].map((t) => `<div style="display:flex;justify-content:space-between;font-weight:600;font-size:14px;padding:8px 0;color:#334155">${t}<span style="color:#16B4EA">↗</span></div>`).join('')}`)}
      <div class="fx-btn" style="top:728px">PDF olarak paylaş</div>`)
  }

  function badges() {
    const B = [
      ['#E8F8F1', '#10B981', 'Kusursuz Hafta', 'm6 12.5 4 4 8-9'],
      ['#FFF4D6', '#F59E0B', '7 Gün', 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z'],
      ['#E7F6FD', '#16B4EA', 'Şafakla Uyanan', 'M12 3v2M12 19v2M5 5l1.4 1.4M17.6 17.6 19 19M3 12h2M19 12h2M5 19l1.4-1.4M17.6 6.4 19 5M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z'],
      ['#F1ECFE', '#8B5CF6', 'Tansiyon Takipçisi', 'M4 16l5-5 4 3 7-8'],
      ['#FFE9EF', '#F2557F', 'Vefalı Bakıcı', 'M12 20s-7-4.3-9-8.6C1.6 8 3.6 5 7 5c2 0 3.3 1 4 2.2h2C13.7 6 15 5 17 5c3.4 0 5.4 3 4 6.4C19 15.7 12 20 12 20z'],
      ['#EEF2F6', '#64748B', 'Gece Bekçisi', 'M16.5 17.8A7.5 7.5 0 0 1 10.2 4.3 7.5 7.5 0 1 0 16.5 17.8z'],
    ]
    const badge = (b, i) => `<div class="fx-badge" style="left:${17 + (i % 3) * 122}px;top:${392 + Math.floor(i / 3) * 146}px"><i style="background:${b[0]}"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="${b[1]}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${b[3]}"/></svg></i><b>${b[2]}</b></div>`
    return mk(`${sb('21:15')}
      ${A('left:16px;right:16px;top:66px;height:52px;border-radius:26px;background:#fff;box-shadow:0 10px 26px -14px rgba(31,38,135,.2);display:grid;place-items:center;font-weight:600;font-size:19px', 'Başarılarım')}
      ${A('left:16px;right:16px;top:140px;height:220px;border-radius:30px;background:linear-gradient(150deg,#12C98C,#0FA878 60%,#0B8F62);box-shadow:0 24px 40px -20px rgba(15,168,120,.8);overflow:hidden;color:#fff',
        A('left:50%;top:26px;width:92px;height:92px;margin-left:-46px;border-radius:50%;background:rgba(255,255,255,.2);box-shadow:0 0 0 12px rgba(255,255,255,.08);display:grid;place-items:center', '<svg width="46" height="46" viewBox="0 0 24 24" fill="#fff"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4h2c.7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.9 3.7 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>') +
        A('left:0;right:0;top:134px;text-align:center;font-weight:800;font-size:24px;letter-spacing:-.6px', 'Yeniden Başladın') +
        A('left:30px;right:30px;top:168px;text-align:center;font-weight:500;font-size:14px;line-height:1.35;opacity:.92', 'Kaçırdığın dozdan sonra pes etmedin,<br>yeniden başladın. Asıl güç bu.'))}
      ${B.map(badge).join('')}`)
  }

  window.UIX = { welcome, scan, care, report, badges }
})()
