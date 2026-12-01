/*
 * Hapşu arayüzünün filmdeki kopyası (açık tema, yeni tasarım). Ölçüler Flutter mantıksal birimi (390 × 844 pt).
 * Kaynak: kullanıcının 30.09.2026 ekran görüntüleri (920×2000 px = 2,359 px/pt): Planlar (Planlarım | Bakım Verdiklerim
 * sekmesi + mor filtre düğmesi, ÇOKLU PLAN kartı), Dozlar (Kategori kaydırıcısı, doz kartları), Ev (Merhaba, halka, bugünkü
 * işlemler, haftalık ilerleme); yeni alt menü (İşlemler düğmesi, seçili sekmenin gri zemini). Font Manrope.
 * İlaç adları, kişi adı ve sayılar temsilîdir (marka yok).
 *
 *   UI.plans(os)  UI.doses(os)  UI.home(os, ad)   → { el, ... }   (390×844 kök öğe; os: 'ios' | 'android')
 *   UI.tablet(kind, os)                 → iPad (820×1180) ya da Android tablet (800×1280) ekranı. Uygulama tablette
 *                                         aynı düzeni tam genişliğe yayar (sifakapp/lib/core/ui/spacing.dart: kenar 24, yazı ×1,2).
 *   UI.generic(ok, os)                  → açılış sahnesi için markasız, temsilî bir uygulama ekranı
 *   UI.device(type, screen)             → çerçeve + ekran: 'iphone' | 'android' | 'ipad' | 'atab'
 *   UI.state(s, { lift, ring })         → Planlar: ikinci kart öne çıkar, saat alanı çerçevesi çizilir
 *   UI.tap(s, p)                        → Dozlar: ikinci doz kartının "Kullan" düğmesine dokunuş (0–1)
 *
 * Dil: <html lang="en"> ise plans / doses / home / intake İngilizce yazılır (terimler app_en.arb'den).
 * tablet() ve generic() sitede kullanılmadığı için yalnız Türkçe.
 */
(function () {
  'use strict'
  const EN = document.documentElement.lang === 'en'
  const t = (tr, en) => (EN ? en : tr)
  const css = `
  .h-root { position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform-origin: 0 0; overflow: hidden; border-radius: 44px;
    font-family: 'Manrope', sans-serif; color: #1E293B; backface-visibility: hidden; }
  .h-bg { position: absolute; inset: 0; background: linear-gradient(180deg, #F6F8FB 0%, #EFF3F8 100%); }
  .h-sb { position: absolute; left: 0; right: 0; top: 0; height: 50px; }
  .h-clock { position: absolute; left: 38px; top: 20px; font-weight: 700; font-size: 17px; letter-spacing: -0.2px; color: #111; }
  .h-sbi { position: absolute; right: 26px; top: 21px; display: flex; gap: 6px; align-items: center; fill: #1C2431; }
  .h-sbi b { font-weight: 700; font-size: 14px; color: #111; }
  .h-head { position: absolute; left: 13px; right: 13px; top: 69px; height: 52px; border-radius: 26px; background: #fff;
    box-shadow: 0 10px 26px -14px rgba(31,38,135,.20); }
  .h-menu { position: absolute; left: 17px; top: 14px; }
  .h-title { position: absolute; left: 0; right: 0; top: 13px; text-align: center; font-weight: 500; font-size: 20px; color: #1E293B; }
  .h-title.brand { color: #1AA7E6; }
  .h-av { position: absolute; right: 9px; top: 9px; width: 34px; height: 34px; border-radius: 17px; background: #CDEFFA; display: grid; place-items: center; }
  /* alt menü */
  .h-nav { position: absolute; left: 16px; right: 16px; top: 741px; height: 73px; border-radius: 36px; background: #fff;
    box-shadow: 0 -2px 30px -14px rgba(31,38,135,.22); z-index: 5; }
  .h-nv { position: absolute; top: 7px; width: 59px; height: 59px; border-radius: 18px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
    font-weight: 500; font-size: 14px; color: #64748B; }
  .h-nv.sel { background: #EEF1F5; color: #1E293B; }
  .h-nv.sel svg { fill: #1E293B; }
  .h-fab { position: absolute; left: 164px; top: 712px; width: 61px; height: 61px; border-radius: 22px; background: #16B4EA; display: grid; place-items: center;
    box-shadow: 0 0 0 6px rgba(214,241,252,.95), 0 12px 24px -8px rgba(22,180,234,.7); z-index: 6; }
  .h-fabl { position: absolute; left: 0; right: 0; top: 780px; text-align: center; font-weight: 700; font-size: 15px; color: #16A9E1; z-index: 6; }
  /* planlar */
  .h-tabs { position: absolute; left: 16px; width: 304px; top: 142px; height: 54px; border-radius: 27px; background: rgba(255,255,255,.75);
    box-shadow: 0 8px 24px -16px rgba(31,38,135,.25); }
  .h-tab1 { position: absolute; left: 6.5px; top: 6px; width: 142px; height: 41px; border-radius: 21px; background: linear-gradient(180deg, #1BBAEE, #14A9E4);
    box-shadow: 0 8px 18px -8px rgba(22,180,234,.75); color: #fff; font-weight: 500; font-size: 16px; letter-spacing: .4px; display: grid; place-items: center; }
  .h-tab2 { position: absolute; left: 150px; right: 0; top: 6px; height: 41px; display: grid; place-items: center; font-weight: 500; font-size: 16px; letter-spacing: .3px; color: #1E293B; }
  .h-filt { position: absolute; left: 330px; top: 147px; width: 44px; height: 44px; border-radius: 22px; background: linear-gradient(135deg, #5A3EC8, #5F6A94);
    display: grid; place-items: center; box-shadow: 0 8px 18px -8px rgba(90,62,200,.6); }
  .h-card { position: absolute; left: 17px; width: 356px; border-radius: 22px; background: #fff; overflow: hidden;
    box-shadow: 0 10px 28px -12px rgba(31,38,135,.12); transform-origin: 50% 50%; }
  .h-tag { position: absolute; left: 15px; top: 16px; height: 26px; border-radius: 13px; padding: 0 12px 0 10px; background: #EDE7FB; color: #7C3AED;
    display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 12.5px; letter-spacing: .6px; }
  .h-pics { position: absolute; right: 16px; top: 9px; width: 50px; height: 31px; }
  .h-pics i { position: absolute; top: 0; width: 31px; height: 31px; border-radius: 16px; display: grid; place-items: center; box-shadow: 0 0 0 2px #fff; }
  .h-name { position: absolute; left: 15px; font-weight: 800; font-size: 25px; letter-spacing: -1px; color: #1E293B; white-space: nowrap; line-height: 1.15; }
  .h-name.low { font-weight: 700; font-size: 26px; letter-spacing: -0.9px; }
  .h-sub { position: absolute; left: 16px; font-weight: 500; font-size: 16px; color: #64748B; letter-spacing: .1px; white-space: nowrap; }
  .h-chips { position: absolute; left: 15px; display: flex; gap: 8px; }
  .h-chip { height: 27px; box-sizing: border-box; border: 1.5px solid; border-radius: 11px; padding: 0 10px; display: flex; align-items: center; gap: 6px;
    font-weight: 500; font-size: 15px; white-space: nowrap; }
  .h-left { position: absolute; left: 15px; font-weight: 500; font-size: 21px; letter-spacing: -0.6px; color: #1E293B; white-space: nowrap; }
  .h-adet { position: absolute; left: 150px; height: 28px; width: 72px; box-sizing: border-box; border: 1.5px solid #9BDDF6; border-radius: 11px; background: #F0FAFE;
    display: flex; align-items: center; justify-content: center; gap: 6px; font-weight: 500; font-size: 14px; color: #0891B2; }
  .h-next { position: absolute; right: 18px; font-weight: 600; font-size: 11px; letter-spacing: 1.5px; color: #94A3B8; }
  .h-time { position: absolute; right: 16px; font-weight: 700; font-size: 37px; letter-spacing: -1.4px; line-height: 1.05;
    -webkit-background-clip: text; background-clip: text; color: transparent; }
  .h-track { position: absolute; left: 0; right: 0; bottom: 0; height: 9px; background: #F1F5F9; }
  .h-bar { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 0 3px 3px 0; }
  .h-ring { position: absolute; left: 0; top: 0; overflow: visible; z-index: 4; pointer-events: none; }
  /* dozlar */
  .h-kat { position: absolute; left: 0; right: 0; top: 139px; text-align: center; font-weight: 500; font-size: 20px; color: #1E293B; }
  .h-car { position: absolute; border-radius: 26px; background: #fff; }
  .h-rng { position: absolute; border-radius: 34px; box-sizing: border-box; }
  .h-kic { position: absolute; left: 36px; top: 16px; width: 42px; height: 42px; border-radius: 14px; background: #E0F5FD; display: grid; place-items: center; }
  .h-kt { position: absolute; left: 0; right: 0; top: 66px; text-align: center; font-weight: 500; font-size: 16px; line-height: 1.2; color: #1AA7E6; }
  .h-ka { position: absolute; left: 0; right: 0; top: 104px; text-align: center; font-size: 15px; color: #1AA7E6; letter-spacing: 6px; }
  .h-all { position: absolute; left: 0; right: 0; top: 358px; text-align: center; font-weight: 500; font-size: 16px; letter-spacing: .3px; color: #64748B; }
  .h-dose { position: absolute; left: 33px; width: 325px; height: 140px; border-radius: 26px; background: #FBFDFF; overflow: hidden;
    box-shadow: inset 0 0 0 1.5px #D5F1FB, 0 12px 28px -16px rgba(22,160,220,.35); }
  .h-dose .acc { position: absolute; left: 0; top: 0; bottom: 0; width: 7px; background: #22C3EE; }
  .h-dose .ic { position: absolute; left: 24px; top: 18px; }
  .h-dose .nm { position: absolute; left: 62px; top: 16px; font-weight: 700; font-size: 20px; letter-spacing: -0.9px; color: #1E293B; white-space: nowrap; }
  .h-dose .sb { position: absolute; left: 62px; font-weight: 500; font-size: 15px; color: #475569; white-space: nowrap; }
  .h-dose .ch { position: absolute; right: 16px; top: 17px; height: 27px; box-sizing: border-box; border: 1.5px solid #CBD5E1; border-radius: 11px; padding: 0 10px;
    display: flex; align-items: center; gap: 6px; font-weight: 500; font-size: 14px; color: #475569; background: #fff; }
  .h-dose .tm { position: absolute; left: 22px; top: 87px; font-weight: 300; font-size: 36px; letter-spacing: 5px; color: #111827; }
  .h-dose .bt { position: absolute; right: 16px; top: 82px; height: 42px; border-radius: 21px; display: grid; place-items: center; font-weight: 700; font-size: 15px; }
  .h-dose .bt.done { width: 106px; background: #E5E7EB; color: #9CA3AF; letter-spacing: .6px; }
  .h-dose .bt.go { width: 74px; background: #16B4EA; color: #fff; font-weight: 600; font-size: 16px; box-shadow: 0 8px 16px -8px rgba(22,180,234,.8); }
  /* ev */
  .h-hi { position: absolute; left: 16px; top: 139px; font-weight: 700; font-size: 30px; letter-spacing: -1px; color: #1E293B; }
  .h-hs { position: absolute; left: 16px; top: 172px; font-weight: 500; font-size: 17px; color: #475569; }
  .h-pc { position: absolute; left: 0; right: 0; top: 256px; text-align: center; font-weight: 800; font-size: 46px; letter-spacing: -2px; color: #1E293B; }
  .h-ip { position: absolute; left: 157px; width: 76px; top: 300px; height: 22px; border-radius: 11px; background: #F1F5F9; text-align: center; line-height: 22px; font-weight: 500; font-size: 12px; color: #475569; }
  .h-bl { position: absolute; left: 16px; top: 373px; font-weight: 600; font-size: 13px; letter-spacing: 1px; color: #64748B; }
  .h-st { position: absolute; top: 396px; width: 116px; height: 106px; border-radius: 24px; background: #fff; box-shadow: 0 10px 24px -14px rgba(31,38,135,.2); }
  .h-st .pl { position: absolute; left: 5px; right: 5px; top: 5px; height: 42px; border-radius: 21px; }
  .h-st .pl b { position: absolute; left: 12px; top: 3px; font-weight: 500; font-size: 30px; color: #fff; }
  .h-st .pl i { position: absolute; right: 8px; top: 8px; width: 26px; height: 26px; border-radius: 13px; background: rgba(255,255,255,.28); display: grid; place-items: center; }
  .h-st .lb { position: absolute; left: 0; right: 0; top: 60px; text-align: center; font-weight: 500; font-size: 13px; color: #1E293B; }
  .h-st .pp { position: absolute; left: 0; right: 0; top: 76px; text-align: center; font-weight: 800; font-size: 24px; }
  .h-dots { position: absolute; left: 176px; top: 515px; display: flex; gap: 4px; }
  .h-dots i { width: 5px; height: 5px; border-radius: 3px; background: #CBD5E1; }
  .h-dots i:first-child { width: 17px; background: #16B4EA; }
  .h-wk { position: absolute; left: 17px; width: 356px; top: 534px; height: 178px; border-radius: 26px; background: #fff; box-shadow: 0 10px 24px -14px rgba(31,38,135,.2); }
  .h-wk .t { position: absolute; left: 16px; top: 18px; font-weight: 500; font-size: 15px; color: #64748B; }
  .h-wk .n { position: absolute; left: 16px; top: 40px; font-weight: 700; font-size: 38px; letter-spacing: -1.5px; color: #1E293B; }
  .h-wk .n small { font-weight: 500; font-size: 18px; letter-spacing: 0; color: #64748B; margin-left: 4px; }
  .h-wk .ba { position: absolute; right: 16px; top: 16px; height: 34px; padding: 0 16px; border-radius: 17px; background: linear-gradient(90deg, #6366F1, #8B5CF6);
    color: #fff; font-weight: 500; font-size: 15px; display: flex; align-items: center; gap: 7px; box-shadow: 0 10px 18px -8px rgba(99,102,241,.7); }
  .h-wk svg.ch { position: absolute; left: 0; top: 88px; }
  .h-wk .dy { position: absolute; left: 14px; right: 14px; top: 146px; display: flex; justify-content: space-between; font-weight: 500; font-size: 13px; color: #475569; }
  .h-wk .dy span:last-child { color: #6366F1; }

  /* android ayrıntıları */
  .h-punch { position: absolute; left: 187px; top: 12px; width: 16px; height: 16px; border-radius: 8px; background: radial-gradient(circle at 40% 38%, #3a4452 0 2px, #07080a 3.2px); z-index: 9; }
  .h-root.an .h-head { top: 52px; }
  .h-rip { position: absolute; right: 16px; top: 82px; width: 74px; height: 42px; border-radius: 21px; pointer-events: none; opacity: 0; }
  /* tablet */
  .t-root { position: absolute; left: 0; top: 0; transform-origin: 0 0; overflow: hidden; font-family: 'Manrope', sans-serif; color: #1E293B; }
  .t-root .h-bg { position: absolute; inset: 0; }
  .t-abs { position: absolute; }
  .t-card { position: absolute; border-radius: 28px; background: #fff; box-shadow: 0 12px 30px -16px rgba(31,38,135,.2); overflow: hidden; }
  /* markasız uygulama (açılış) */
  .g-root { position: absolute; left: 0; top: 0; width: 390px; height: 844px; overflow: hidden; font-family: 'Geist', sans-serif; background: #F4F6F8; }
  .g-bar { position: absolute; border-radius: 8px; background: #DCE2E8; }
  .g-ic { position: absolute; left: 32px; top: 132px; width: 104px; height: 104px; border-radius: 26px; background: linear-gradient(145deg, #9FB3C8, #6F869E); }
  .g-ic::after { content: ''; position: absolute; left: 30px; top: 30px; width: 44px; height: 44px; border-radius: 22px; box-shadow: inset 0 0 0 9px rgba(255,255,255,.85); }
  .g-btn { position: absolute; left: 32px; right: 32px; top: 288px; height: 58px; border-radius: 29px; display: grid; place-items: center; font-weight: 700; font-size: 21px; letter-spacing: .01em; }
  .g-card { position: absolute; left: 20px; right: 20px; height: 112px; border-radius: 22px; background: #fff; box-shadow: 0 8px 22px -14px rgba(20,40,60,.2); }
  .g-no { position: absolute; left: 0; right: 0; top: 390px; text-align: center; }
  .g-no b { display: block; margin: 12px auto 0; font-weight: 700; font-size: 25px; color: #3E4B58; letter-spacing: -0.01em; }
  .g-no s { display: block; text-decoration: none; margin-top: 8px; font-weight: 500; font-size: 18px; color: #7A8793; }
  /* cihaz çerçeveleri */
  .dv { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
  .dv-frame { position: absolute; inset: 0; }
  .dv-scr { position: absolute; overflow: hidden; background: #000; }
  .dv-shine { position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
    background: linear-gradient(118deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 26%, rgba(255,255,255,0) 64%, rgba(255,255,255,.06) 100%); }
  .dv-island { position: absolute; left: 50%; top: 11px; width: 122px; height: 35px; margin-left: -61px; border-radius: 18px; background: #050607; z-index: 9; }
  .dv-cam { position: absolute; left: 50%; width: 9px; height: 9px; margin-left: -4.5px; border-radius: 5px; background: radial-gradient(circle at 40% 38%, #34404e 0 1.5px, #0b0c0e 2.6px); }
  .dv-btn { position: absolute; border-radius: 2px; }

  /* doz alma ekranı (kullanıcının 30.09.2026 ekran kaydından) */
  .di-root { position: absolute; left: 0; top: 0; width: 390px; height: 844px; transform-origin: 0 0; overflow: hidden; font-family: 'Manrope', sans-serif; color: #1F2937; background: #F5F6F3; }
  .di-blob { position: absolute; border-radius: 50%; filter: blur(46px); }
  .di-x { position: absolute; left: 335px; top: 70px; width: 40px; height: 40px; border-radius: 20px; background: rgba(255,255,255,.72); display: grid; place-items: center; box-shadow: 0 4px 12px -6px rgba(31,41,55,.2); }
  .di-info { position: absolute; left: 23px; top: 116px; width: 344px; height: 84px; box-sizing: border-box; border-radius: 20px; background: rgba(255,255,255,.62);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.9), 0 8px 22px -14px rgba(31,41,55,.25); padding: 16px 16px 0 48px; white-space: normal; font-weight: 500; font-size: 13.2px; line-height: 17.5px; color: #1F2937; }
  .di-info svg { position: absolute; left: 17px; top: 18px; }
  .di-ic { position: absolute; left: 110px; top: 216px; width: 170px; height: 170px; }
  .di-ic > * { position: absolute; border-radius: 50%; }
  .di-name { position: absolute; left: 0; right: 0; top: 440px; text-align: center; font-weight: 600; font-size: 25.5px; letter-spacing: -1.1px; color: #1F2937; }
  .di-sub { position: absolute; left: 0; right: 0; top: 474px; text-align: center; font-weight: 500; font-size: 17px; color: #F5B72E; }
  .di-chip { position: absolute; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 10px; background: rgba(255,255,255,.62); border-radius: 16px; }
  .di-time { position: absolute; left: 0; right: 0; top: 540px; text-align: center; font-weight: 600; font-size: 46px; letter-spacing: -2px; line-height: 1;
    background: linear-gradient(180deg, #F9C23C, #F29E1B); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .di-btn { position: absolute; top: 752px; height: 62px; border-radius: 31px; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    background: rgba(255,255,255,.9); box-shadow: 0 8px 20px -14px rgba(31,41,55,.35); font-weight: 600; font-size: 10.5px; letter-spacing: .3px; }
  .di-use { position: absolute; left: 213px; top: 752px; width: 164px; height: 62px; border-radius: 31px; overflow: hidden; }
  .di-use .g { position: absolute; inset: 0; background: linear-gradient(100deg, #0FA878 0%, #16C28A 55%, #2EE0A6 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,.35); }
  .di-use .n { position: absolute; inset: 0; background: #E3E8EF; }
  .di-use .lb { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 12px; font-weight: 600; font-size: 17.5px; letter-spacing: .4px; }
  .di-use .ck { width: 24px; height: 24px; border-radius: 12px; display: grid; place-items: center; }
  .di-use .sp { position: absolute; left: 70px; top: 19px; width: 24px; height: 24px; }
  .di-snack { position: absolute; left: 16px; top: 692px; width: 358px; height: 46px; border-radius: 23px; background: #DDE2E8; box-shadow: 0 10px 22px -12px rgba(31,41,55,.4);
    font-weight: 500; font-size: 14px; color: #1F2937; display: flex; align-items: center; padding-left: 18px; box-sizing: border-box; }
  `
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)

  const I = {
    sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M5 5l1.4 1.4M17.6 17.6 19 19M3 12h2M19 12h2M5 19l1.4-1.4M17.6 6.4 19 5" stroke-width="1.7" stroke-linecap="round"/>',
    dusk: '<path d="M4 17h16M7 13.5a5 5 0 0 1 10 0" stroke-width="1.9" stroke-linecap="round"/><path d="M12 4v3M8.5 8.5 7 7M15.5 8.5 17 7" stroke-width="1.9" stroke-linecap="round"/>',
    moon: '<path d="M16.5 17.8A7.5 7.5 0 0 1 10.2 4.3 7.5 7.5 0 1 0 16.5 17.8z" stroke-width="1.9" stroke-linejoin="round"/>',
    meal: '<path d="M4.5 4.5 19 19M9 5.5l-3 3a2 2 0 0 0 0 2.8l1.2 1.2a2 2 0 0 0 2.8 0l3-3M19.5 4.5 14 10M16 3l-3 3M21 8l-3 3M5 19l7-7" stroke-width="1.8" stroke-linecap="round"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke-width="2.2" stroke-linecap="round"/>',
    tune: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h3M11 12h9" stroke-width="2" stroke-linecap="round"/><path d="M15 5v4M9 15v4M9 10v4" stroke-width="2" stroke-linecap="round"/>',
    layers: '<path d="M12 3 2.5 8 12 13l9.5-5L12 3z"/><path d="m4.3 11.2-1.8 1L12 17l9.5-4.8-1.8-1L12 15.1l-7.7-3.9z"/>',
    shuffle: '<path d="M15 4h5v5M4 20 20 4M20 15v5h-5M15 15l5 5M4 4l5 5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    person: '<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v1c0 .55.45 1 1 1h14c.55 0 1-.45 1-1v-1c0-2.66-5.33-4-8-4z"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4z" stroke-width="2" stroke-linejoin="round"/>',
    homeF: '<path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>',
    cal: '<path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM7 11h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-8 4h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/>',
    history: '<path d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/>',
    meds: '<path d="M6 3h12v2H6zm11 3H7c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-1 9h-2.5v2.5h-3V15H8v-3h2.5V9.5h3V12H16v3z"/>',
    drop: '<path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>',
    caps: '<g transform="rotate(-45 12 12)"><rect x="8" y="3" width="8" height="18" rx="4"/></g>',
    capsHalf: '<g transform="rotate(-45 12 12)"><path d="M8 12V7a4 4 0 0 1 8 0v5z"/><path d="M8.8 12.8h6.4V17a3.2 3.2 0 0 1-6.4 0z" fill="none" stroke-width="1.6"/></g>',
    check: '<path d="m6 12.5 4 4 8-9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    skip: '<path d="M7 6v12l8-6zM17 6v12" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
    x: '<path d="M7 7l10 10M17 7 7 17" stroke-width="2.4" stroke-linecap="round" fill="none"/>',
    medal: '<circle cx="12" cy="15" r="5"/><path d="M8 3h3l1.5 5M16 3h-3l-1.5 5" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="2.2"/><rect x="13" y="4" width="7" height="7" rx="2.2"/><rect x="4" y="13" width="7" height="7" rx="2.2"/><rect x="13" y="13" width="7" height="7" rx="2.2"/>',
    tube: '<path d="M10 3h4v3h-4zM9 6h6l1 3v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9z"/><path d="M12 11v6M9 14h6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
  }
  const STROKED = new Set(['sun', 'dusk', 'moon', 'meal', 'menu', 'tune', 'shuffle', 'home', 'check', 'skip', 'x', 'medal'])
  const svg = (name, size, color) => STROKED.has(name)
    ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="${color}" fill="${name === 'medal' ? color : 'none'}">${I[name]}</svg>`
    : `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" stroke="${color}">${I[name]}</svg>`

  const statusBarAndroid = (time) => `
    <div class="h-sb"><span class="h-clock" style="left:26px;top:15px;font-size:15px;font-weight:600">${time}</span>
      <span class="h-sbi" style="right:22px;top:16px;gap:5px"><svg width="15" height="12" viewBox="0 0 16 12"><path d="M8 11.5 0.6 3.4a10.6 10.6 0 0 1 14.8 0z"/></svg>
      <svg width="12" height="12" viewBox="0 0 12 12"><path d="M12 0v12H0z"/></svg>
      <svg width="9" height="15" viewBox="0 0 9 15"><rect x="2.5" y="0" width="4" height="2" rx=".6"/><rect x="0" y="1.5" width="9" height="13.5" rx="1.8"/></svg></span></div>
    <div class="h-punch"></div>`
  // markasız durum çubuğu: saat + çubuklar + pil (çentik, ada ya da delik yok)
  const statusBarNeutral = (time) => `
    <div class="h-sb"><span class="h-clock" style="left:30px;top:18px">${time}</span>
      <span class="h-sbi" style="right:26px;top:20px"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
      <svg width="26" height="12" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="#1C2431" stroke-width="1"/><rect x="2" y="2" width="16" height="9" rx="2.2"/><rect x="24.6" y="4.2" width="1.8" height="4.6" rx="0.9"/></svg></span></div>`
  const statusBar = (time, os) => os === 'android' ? statusBarAndroid(time) : `
    <div class="h-sb"><span class="h-clock">${time}</span>
      <span class="h-sbi"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
      <b>LTE</b>
      <svg width="26" height="12" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="#1C2431" stroke-width="1"/><rect x="2" y="2" width="16" height="9" rx="2.2"/><rect x="24.6" y="4.2" width="1.8" height="4.6" rx="0.9"/></svg></span></div>`
  const header = (title, brand) => `<div class="h-head"><span class="h-menu">${svg('menu', 24, '#1C2431')}</span><span class="h-title${brand ? ' brand' : ''}">${title}</span><span class="h-av">${svg('person', 21, '#0E3A57')}</span></div>`
  function nav(sel) {
    const items = [['Ev', 'home', 18, 'Home'], ['Planlar', 'cal', 83, 'Plans'], ['Geçmiş', 'history', 232, 'History'], ['Dozlar', 'meds', 297, 'Doses']]
    return `<div class="h-nav">${items.map(([k, ic, x, en]) => {
      const on = k === sel
      const icon = k === 'Ev' ? (on ? svg('homeF', 24, '#1E293B') : svg('home', 23, '#64748B')) : svg(ic, 24, on ? '#1E293B' : '#64748B')
      return `<div class="h-nv${on ? ' sel' : ''}" style="left:${x}px">${icon}<span>${t(k, en)}</span></div>`
    }).join('')}</div>
    <div class="h-fab">${svg('grid', 30, '#FFFFFF')}</div><div class="h-fabl">${t('İşlemler', 'Actions')}</div>`
  }
  const root = (inner, os) => { const el = document.createElement('div'); el.className = 'h-root' + (os === 'android' ? ' an' : ''); el.innerHTML = `<div class="h-bg"></div>${inner}`; return el }

  // ---------------- Planlar ----------------
  const CHIP = {
    sabah: { t: t('Sabah', 'Morning'), ic: 'sun', c: '#EA7A1C', bg: '#FFF8F1', bd: '#F9C79A' },
    ogle: { t: t('Öğle', 'Noon'), ic: 'sun', c: '#0284C7', bg: '#F7FCFF', bd: '#8FD3F5' },
    aksam: { t: t('Akşam', 'Evening'), ic: 'dusk', c: '#4C2E9E', bg: '#F7F4FF', bd: '#C9BEF3' },
    gece: { t: t('Gece', 'Night'), ic: 'moon', c: '#312E81', bg: '#F8F8FF', bd: '#B7B4E6' },
    tok: { t: t('Yemekten Sonra', 'After meal'), ic: 'meal', c: '#475569', bg: '#FFFFFF', bd: '#CBD5E1' },
    ac: { t: t('Yemekten Önce', 'Before meal'), ic: 'meal', c: '#475569', bg: '#FFFFFF', bd: '#CBD5E1' },
  }
  const chipH = (k) => { const c = CHIP[k]; return `<span class="h-chip" style="color:${c.c};background:${c.bg};border-color:${c.bd}">${svg(c.ic, 16, c.c)}<span>${c.t}</span></span>` }
  const G = { violet: ['#818CF8', '#7C3AED'], cyan: ['#22D3EE', '#0891B2'], pink: ['#F472B6', '#DB2777'] }
  const CARD = [{ top: 225, h: 197 }, { top: 436, h: 162 }, { top: 612, h: 162 }]

  function plans(os) {
    const g = G
    const multi = `
      <div class="h-card" style="top:${CARD[0].top}px;height:${CARD[0].h}px">
        <div class="h-tag">${svg('layers', 15, '#7C3AED')}${t('ÇOKLU PLAN', 'MULTI PLAN')}</div>
        <div class="h-pics"><i style="left:0;background:#DDF3FC">${svg('drop', 16, '#17A9E0')}</i><i style="left:19px;background:#FFF1C9">${svg('caps', 17, '#F59E0B')}</i></div>
        <div class="h-name low" style="top:52px">${t('sabah vitaminleri', 'morning vitamins')}</div>
        <div class="h-chips" style="top:94px">${chipH('sabah')}</div>
        <div class="h-sub" style="left:16px;top:152px;font-size:17px;color:#334155">${t('Haftanın her günü', 'Every day of the week')}</div>
        <div class="h-next" style="top:134px">${t('GELECEK DOZ:', 'NEXT DOSE:')}</div>
        <div class="h-time" style="top:146px;background-image:linear-gradient(135deg,${g.violet[0]},${g.violet[1]})">09:00</div>
        <div class="h-track"><div class="h-bar" style="width:54%;background:linear-gradient(90deg,${g.violet[0]},#6D28D9)"></div></div>
      </div>`
    const single = (i, name, sub, chips, left, time, gr, prog) => `
      <div class="h-card" data-i="${i}" style="top:${CARD[i].top}px;height:${CARD[i].h}px">
        <div class="h-name" style="top:13px">${name}</div>
        <div class="h-sub" style="top:46px">${sub}</div>
        <div class="h-chips" style="top:72px">${chips.map(chipH).join('')}</div>
        <div class="h-left" style="top:122px">${t('Kalan doz', 'Doses left')}: ${left}</div>
        <div class="h-adet" style="top:117px">${svg('meds', 14, '#0891B2')}${t('1 adet', '1 pcs')}</div>
        <div class="h-next" style="top:102px">${t('GELECEK DOZ:', 'NEXT DOSE:')}</div>
        <div class="h-time" style="top:113px;background-image:linear-gradient(135deg,${gr[0]},${gr[1]})">${time}</div>
        <div class="h-track"><div class="h-bar" style="width:${prog}%;background:linear-gradient(90deg,${gr[0]},${gr[1]})"></div></div>
      </div>`
    const el = root(`
      ${statusBar('19:58', os)}
      ${header(t('Planlar', 'Plans'))}
      <div class="h-tabs"><div class="h-tab1">${t('Planlarım', 'My Plans')}</div><div class="h-tab2">${t('Bakım Verdiklerim', 'In My Care')}</div></div>
      <div class="h-filt">${svg('tune', 22, '#FFFFFF')}</div>
      ${multi}
      ${single(1, t('TANSİYON İLACI 5 MG', 'BP MED 5 MG'), t('30 TABLET', '30 TABLETS'), ['aksam', 'tok'], 18, '20:00', g.cyan, 60)}
      ${single(2, t('KALSİYUM 600 MG', 'CALCIUM 600 MG'), t('60 TABLET', '60 TABLETS'), ['gece', 'ac'], 40, '22:00', g.pink, 34)}
      <svg class="h-ring" width="390" height="844" viewBox="0 0 390 844"><rect x="0" y="0" width="10" height="10" rx="16" fill="none" stroke="#177C8B" stroke-width="2.6" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/></svg>
      ${nav('Planlar')}`, os)
    return { el, cards: [...el.querySelectorAll('.h-card')], ring: el.querySelector('.h-ring rect') }
  }

  /** o.lift: 0–1 (ikinci kart öne çıkar, ötekiler geri çekilir), o.ring: 0–1 (saat alanı çerçevesi). */
  function state(s, o) {
    if (!s.ring) return
    const lift = o.lift || 0, ring = o.ring || 0
    s.cards.forEach((c, i) => {
      if (i === 1) {
        c.style.transform = `translate3d(0,${(-4 * lift).toFixed(2)}px,0) scale(${(1 + 0.055 * lift).toFixed(4)})`
        c.style.boxShadow = `0 ${(10 + 18 * lift).toFixed(1)}px ${(28 + 30 * lift).toFixed(1)}px -12px rgba(31,38,135,${(0.12 + 0.14 * lift).toFixed(3)})`
        c.style.zIndex = '3'
      } else {
        c.style.transform = `scale(${(1 - 0.02 * lift).toFixed(4)})`
        c.style.opacity = (1 - 0.42 * lift).toFixed(3)
      }
    })
    // saat alanı (GELECEK DOZ + 20:00): kart kaldırıldıktan sonra petrol çerçeve bir kez çizilir, kartla birlikte ölçeklenir
    const C = CARD[1], k = 1 + 0.055 * lift, cx = 17 + 356 / 2, cy = C.top + C.h / 2 - 4 * lift
    const bx = 244, by = C.top + 94, bw = 121, bh = 64
    const X = cx + (bx - cx) * k, Y = cy + (by - cy) * k
    s.ring.setAttribute('x', X.toFixed(2)); s.ring.setAttribute('y', Y.toFixed(2))
    s.ring.setAttribute('width', (bw * k).toFixed(2)); s.ring.setAttribute('height', (bh * k).toFixed(2))
    s.ring.setAttribute('stroke-dashoffset', (1 - ring).toFixed(4))
    s.ring.style.opacity = ring > 0.001 ? '1' : '0'
  }

  // ---------------- Dozlar ----------------
  function doses(os, tapIdx) {
    tapIdx = tapIdx ?? 1
    const card = (top, icon, name, sub, per, time, done) => `
      <div class="h-dose" style="top:${top}px">
        <div class="acc"></div>
        <div class="ic">${icon}</div>
        <div class="nm">${name}</div>
        <div class="sb" style="top:42px">${sub}</div>
        <div class="sb" style="top:64px">${per}</div>
        <div class="ch">${svg('meal', 15, '#475569')}${t('Yemekten Sonra', 'After meal')}</div>
        <div class="tm">${time}</div>
        <div class="bt ${done ? 'done' : 'go'}">${done ? t('KULLANILDI', 'TAKEN') : t('Kullan', 'Use')}</div>
      </div>`
    const el = root(`
      ${statusBar('14:02', os)}
      ${header(t('Dozlar', 'Doses'))}
      <div class="h-kat">${t('Kategori', 'Category')}</div>
      <div class="h-car" style="left:250px;top:204px;width:74px;height:112px;opacity:.55;box-shadow:0 6px 20px -12px rgba(31,38,135,.2)"><div style="position:absolute;left:26px;top:30px">${svg('layers', 22, '#94A3B8')}</div></div>
      <div class="h-car" style="left:318px;top:215px;width:44px;height:90px;opacity:.35"></div>
      <div class="h-rng" style="left:122px;top:176px;width:146px;height:166px;border:1.5px solid rgba(34,195,238,.35)"></div>
      <div class="h-rng" style="left:128px;top:183px;width:134px;height:152px;border:2.5px solid #7FD7F4;border-radius:30px"></div>
      <div class="h-car" style="left:138px;top:194px;width:114px;height:131px;box-shadow:0 0 0 2px #B9E9FA, 0 14px 30px -14px rgba(22,180,234,.5)">
        <div class="h-kic">${svg('shuffle', 22, '#1AA7E6')}</div>
        <div class="h-kt">${t('Kategori için<br>kaydır', 'Slide for<br>category')}</div>
        <div class="h-ka">› › ›</div>
      </div>
      <div class="h-all">${t('Tüm dozlar gösteriliyor', 'Showing all doses')}</div>
      ${card(406, svg('drop', 24, '#22C3EE'), t('D VİTAMİNİ 1000 IU', 'VITAMIN D 1000 IU'), t('DAMLA', 'DROPS'), t('Öğün başına 1 doz', '1 dose per meal'), tapIdx === 0 ? '14:00' : '09:00', tapIdx !== 0)}
      ${card(560, svg('caps', 26, '#22C3EE'), t('B12 VİTAMİNİ', 'VITAMIN B12'), t('30 TABLET', '30 TABLETS'), t('Öğün başına 1 doz', '1 dose per meal'), tapIdx === 0 ? '18:00' : '14:00', false)}
      ${card(714, svg('caps', 26, '#22C3EE'), t('DEMİR 100 MG', 'IRON 100 MG'), t('30 TABLET', '30 TABLETS'), t('Öğün başına 1 doz', '1 dose per meal'), '20:00', false)}
      ${nav('Dozlar')}`, os)
    const bt = el.querySelectorAll('.h-dose .bt')[tapIdx]
    const ripple = document.createElement('i'); ripple.className = 'h-rip'; bt.parentElement.appendChild(ripple)
    if (tapIdx === 0) { bt.style.right = ripple.style.right = '60px'; bt.style.top = ripple.style.top = '58px' }   // parmağın değdiği yer
    return { el, bt, ripple, card: bt.parentElement }
  }

  // ---------------- Ev ----------------
  function home(os, name) {
    const r = 72, C = 2 * Math.PI * r, p = 0.67
    const stat = (x, bg, n, ic, lb, pc, col) => `
      <div class="h-st" style="left:${x}px"><div class="pl" style="background:${bg}"><b>${n}</b><i>${svg(ic, 16, '#FFFFFF')}</i></div>
        <div class="lb">${lb}</div><div class="pp" style="color:${col}">${pc}</div></div>`
    const pts = [[18, 52], [70, 36], [122, 36], [174, 54], [226, 40], [278, 30], [330, 44]]
    const el = root(`
      ${statusBar('09:12', os)}
      ${header('hapşu', true)}
      <div class="h-hi">${t('Merhaba', 'Hello')}, ${name || 'Kemal'}!</div>
      <div class="h-hs">${t('Bugüne ait planın.', 'Today’s plan.')}</div>
      <svg style="position:absolute;left:115px;top:210px" width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="13"/>
        <circle cx="80" cy="80" r="${r}" fill="none" stroke="#10B981" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(C * p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 80 80)"/>
      </svg>
      <div class="h-pc">67%</div>
      <div class="h-ip">${t('2/3 İşlem', '2/3 Actions')}</div>
      <div class="h-bl">${t('BUGÜNKÜ İŞLEMLER', 'TODAY’S ACTIONS')}</div>
      ${stat(11, '#10B981', 2, 'check', t('KULLANILDI', 'TAKEN'), '67%', '#10B981')}
      ${stat(137, '#F97316', 0, 'skip', t('PAS GEÇİLDİ', 'SKIPPED'), '0%', '#F97316')}
      ${stat(263, '#EF4444', 0, 'x', t('KAÇIRILDI', 'MISSED'), '0%', '#EF4444')}
      <div class="h-dots"><i></i><i></i><i></i></div>
      <div class="h-wk"><div class="t">${t('Haftalık İlerleme', 'Weekly Progress')}</div><div class="n">16<small>/ 21 ${t('doz', 'doses')}</small></div>
        <div class="ba">${svg('medal', 15, '#FDE68A')}${t('Başarılarım', 'My Achievements')}</div>
        <svg class="ch" width="356" height="62" viewBox="0 0 356 62">
          <path d="M18 22H338M18 36H338" stroke="#E5E7EB" stroke-dasharray="4 5"/>
          <path d="M${pts.map((q) => q.join(' ')).join('L')}" fill="none" stroke="#6366F1" stroke-width="2.6" stroke-linejoin="round"/>
          ${pts.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="${i === 6 ? 7 : 5.5}" fill="${i === 6 ? '#6366F1' : '#fff'}" stroke="#6366F1" stroke-width="2.4"/>`).join('')}
        </svg>
        <div class="dy">${(EN ? ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'] : ['Per', 'Cum', 'Cmt', 'Paz', 'Pzt', 'Sal', 'Çar']).map((d) => `<span>${d}</span>`).join('')}</div></div>
      ${nav('Ev')}`, os)
    return { el }
  }


  // ---------------- dokunuş (Dozlar) ----------------
  /** p: 0 → dokunuş öncesi, 0,5 → basılı, 1 → KULLANILDI */
  function tap(s, p) {
    if (!s.bt) return
    const press = Math.sin(Math.PI * Math.min(1, Math.max(0, p / 0.6)))
    const done = Math.min(1, Math.max(0, (p - 0.45) / 0.3))
    const e = done * done * (3 - 2 * done)
    s.bt.style.transform = `scale(${(1 - 0.07 * press).toFixed(4)})`
    s.bt.style.width = (74 + 32 * e).toFixed(2) + 'px'
    s.bt.style.background = e > 0.5 ? '#E5E7EB' : '#16B4EA'
    s.bt.style.color = e > 0.5 ? '#9CA3AF' : '#fff'
    s.bt.style.boxShadow = e > 0.5 ? 'none' : '0 8px 16px -8px rgba(22,180,234,.8)'
    s.bt.style.fontSize = e > 0.5 ? '15px' : '16px'
    s.bt.style.fontWeight = e > 0.5 ? '700' : '600'
    s.bt.style.letterSpacing = e > 0.5 ? '.6px' : '0'
    s.bt.textContent = e > 0.5 ? t('KULLANILDI', 'TAKEN') : t('Kullan', 'Use')
    s.bt.style.opacity = (1 - 0.5 * Math.sin(Math.PI * e)).toFixed(3)
    const r = Math.min(1, Math.max(0, (p - 0.2) / 0.6))
    s.ripple.style.opacity = (0.5 * Math.sin(Math.PI * r)).toFixed(3)
    s.ripple.style.transform = `scale(${(1 + 0.9 * r).toFixed(3)})`
    s.ripple.style.boxShadow = `0 0 0 ${(3 + 10 * r).toFixed(1)}px rgba(22,180,234,${(0.35 * (1 - r)).toFixed(3)})`
    s.card.style.boxShadow = `inset 0 0 0 1.5px ${e > 0.5 ? '#E2E8F0' : '#D5F1FB'}, 0 12px 28px -16px rgba(22,160,220,${(0.35 * (1 - e)).toFixed(3)})`
    s.card.querySelector('.acc').style.background = `rgb(${(34 + (148 - 34) * e).toFixed(0)},${(195 + (163 - 195) * e).toFixed(0)},${(238 + (184 - 238) * e).toFixed(0)})`
  }


  // ---------------- doz alma (KULLAN → bekleme halkası → yeşil onay) ----------------
  // Kaynak: kullanıcının 30.09.2026 ekran kaydı (dose_intake_page). İlaç adı temsilîdir.
  // o: { time, dose, next, name, sub } — "Kritik Alarm" filminde gece 03:00 dozu; os 'neutral' = markasız durum çubuğu
  function intake(os, o) {
    o = o || {}
    const el = document.createElement('div'); el.className = 'di-root'
    const pill = `<svg width="100" height="100" viewBox="0 0 84 84"><g transform="rotate(-45 42 42)"><path d="M29 42V26a13 13 0 0 1 26 0v16z" fill="#FBB82B"/><path d="M31.5 45h21v13a10.5 10.5 0 0 1-21 0z" fill="none" stroke="#FBB82B" stroke-width="5.5"/></g></svg>`
    const check = `<svg width="72" height="72" viewBox="0 0 72 72"><path d="M18 37.5 30.5 50 55 23" fill="none" stroke="#fff" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    const tm = o.time || '14:02'
    const sb = os === 'android' ? statusBarAndroid(tm) : os === 'neutral' ? statusBarNeutral(tm) : statusBar(tm)
    el.innerHTML = `
      <div class="di-blob" style="left:190px;top:-80px;width:300px;height:300px;background:#FBE7B0;opacity:.85"></div>
      <div class="di-blob" style="left:-120px;top:300px;width:230px;height:260px;background:#F8C4BA;opacity:.7"></div>
      <div class="di-blob" style="left:-90px;top:470px;width:360px;height:360px;background:#DDF6C2;opacity:.9"></div>
      <div class="di-blob" style="left:250px;top:560px;width:220px;height:260px;background:#E4F7D2;opacity:.6"></div>
      ${sb}
      <div class="di-x"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="#374151" stroke-width="2.2" stroke-linecap="round"/></svg></div>
      <div class="di-info"><svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#3B82F6" stroke-width="1.8"/><path d="M12 11v6M12 7.5v.2" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/></svg>
        ${t('Planlanan saatten itibaren 1 saat içinde manuel kullanım yapabilirsiniz. Kullanılmayan doz 1 saat sonrasında kaçırılmış sayılır.', 'You can mark it taken within 1 hour of the scheduled time. A dose not taken within 1 hour counts as missed.')}</div>
      <div class="di-ic">
        <i class="h1" style="inset:0;background:radial-gradient(circle,rgba(250,214,150,.2) 55%,rgba(247,200,120,.55) 80%,rgba(247,200,120,.15) 100%)"></i>
        <i class="h2" style="inset:18px;background:rgba(255,248,236,.55);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.8)"></i>
        <i class="d1" style="inset:33px;background:#FFFBF4;box-shadow:0 6px 18px -8px rgba(200,140,40,.35);display:grid;place-items:center">${pill}</i>
        <i class="g1" style="inset:0;opacity:0;background:radial-gradient(circle,rgba(150,225,200,.25) 55%,rgba(110,205,175,.6) 80%,rgba(110,205,175,.15) 100%)"></i>
        <i class="g2" style="inset:18px;opacity:0;background:rgba(220,245,236,.55);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.75)"></i>
        <i class="d2" style="inset:33px;opacity:0;background:linear-gradient(160deg,#17B57F,#0B8F62);box-shadow:0 8px 20px -8px rgba(11,143,98,.55);display:grid;place-items:center">${check}</i>
      </div>
      <div class="di-name">${o.name || t('TANSİYON İLACI 5 MG', 'BP MED 5 MG')}</div>
      <div class="di-sub">${o.sub || t('28 TABLET', '28 TABLETS')}</div>
      <div class="di-chip" style="left:88px;top:508px;width:214px;height:30px;border-radius:15px;font-weight:500;font-size:12.5px;letter-spacing:1.4px;color:#374151">${t('AĞIZDAN KAPSÜL (TABLET)', 'ORAL CAPSULE (TABLET)')}</div>
      <div class="di-time" style="top:548px">${o.dose || '14:00'}</div>
      <div class="di-chip" style="left:128px;top:612px;width:134px;height:50px;font-weight:500;font-size:18px;color:#1F2937"><i style="width:26px;height:26px;border-radius:13px;background:#FDF1D6;display:grid;place-items:center">${svg('tube', 15, '#F5B72E')}</i>${t('1 ADET', '1 PCS')}</div>
      <div class="di-chip d-meal" style="left:86px;top:676px;width:218px;height:50px;font-weight:500;font-size:18px;color:#1F2937">${svg('meal', 19, '#F97316')}${t('YEMEKTEN ÖNCE', 'BEFORE MEAL')}</div>
      <div class="di-snack">${t('Sonraki doz', 'Next dose')}: ${o.next || '22:00'}</div>
      <div class="di-btn b-atla" style="left:13px;width:88px;color:#374151">${svg('x', 22, '#374151')}${t('ATLA', 'SKIP')}</div>
      <div class="di-btn b-ert" style="left:111px;width:90px;color:#EA580C"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EA580C" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="13" r="7.5"/><path d="M9.5 10.5h5l-5 5h5M4 5l3-2.5M20 5l-3-2.5"/></svg>${t('ERTELE', 'SNOOZE')}</div>
      <div class="di-use"><div class="n"></div><div class="g"></div>
        <div class="lb"><span class="ck">${svg('check', 16, '#FFFFFF')}</span><span class="tx">${t('KULLAN', 'USE')}</span></div>
        <svg class="sp" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="36 60"/></svg></div>`
    const q = (c) => el.querySelector(c)
    return { el, intake: true, use: q('.di-use'), g: q('.di-use .g'), lb: q('.di-use .lb'), ck: q('.di-use .ck'), tx: q('.di-use .tx'), spin: q('.di-use .sp'),
      h1: q('.h1'), h2: q('.h2'), d1: q('.d1'), g1: q('.g1'), g2: q('.g2'), d2: q('.d2'), snack: q('.di-snack'), atla: q('.b-atla'), ert: q('.b-ert'), meal: q('.d-meal'), ic: q('.di-ic') }
  }
  /** s: intake(); t: dokunuştan beri geçen süre (sn, < 0 = önce). Kayıttaki sıra: bas → gri + bekleme halkası → yeşil onay → "Sonraki doz". */
  function intakeState(s, t, hold) {
    // hold: yükleme halkasının dönme süresi (kayıtta ~2,5 sn; filmde kısaltılır)
    const sh = (hold ?? 1.05) - 1.05
    const cl = (x) => Math.min(1, Math.max(0, x)), sm = (a, b, x) => { const p = cl((x - a) / (b - a)); return p * p * (3 - 2 * p) }
    const f = (v) => v.toFixed(4)
    const press = t > 0 ? Math.sin(Math.PI * cl(t / 0.22)) : 0
    const grey = sm(0.05, 0.2, t)                // düğme griye döner
    const spin = sm(0.12, 0.25, t) * (1 - sm(1.05 + sh, 1.2 + sh, t))
    const done = sm(1.05 + sh, 1.35 + sh, t)     // ikon yeşile döner
    const fin = sm(1.2 + sh, 1.4 + sh, t)        // düğmede "✓ KULLAN" (gri zemin, yeşil yazı)
    s.use.style.transform = `scale(${f(1 - 0.05 * press)})`
    s.g.style.opacity = f(1 - grey)
    s.lb.style.opacity = f(1 - grey + fin)
    s.tx.style.color = fin > 0.5 ? '#10B981' : '#FFFFFF'
    s.ck.style.background = fin > 0.5 ? 'transparent' : 'rgba(255,255,255,.28)'
    s.ck.querySelector('svg').setAttribute('stroke', fin > 0.5 ? '#10B981' : '#FFFFFF')
    s.spin.style.opacity = f(spin)
    s.spin.style.transform = `rotate(${(Math.max(0, t) * 520).toFixed(1)}deg)`
    s.atla.style.opacity = s.ert.style.opacity = f(1 - 0.45 * grey)
    // ikon: sarı halkalar söner, yeşil disk küçükten büyüyüp hafifçe taşarak yerleşir
    const pop = done > 0 ? 1 + 0.08 * Math.sin(Math.PI * cl((t - 1.05 - sh) / 0.45)) : 1
    ;[s.h1, s.h2, s.d1].forEach((e) => { e.style.opacity = f(1 - done) })
    s.g1.style.opacity = f(done); s.g2.style.opacity = f(done)
    s.d2.style.opacity = f(done); s.d2.style.transform = `scale(${f((0.7 + 0.3 * done) * pop)})`
    s.g1.style.transform = `scale(${f(0.9 + 0.1 * done + 0.06 * Math.sin(Math.PI * cl((t - 1.1 - sh) / 0.6)))})`
    // "Sonraki doz" şeridi aşağıdan kayar
    const sn = sm(1.15 + sh, 1.45 + sh, t)
    s.snack.style.opacity = f(sn); s.snack.style.transform = `translate3d(0,${((1 - sn) * 26).toFixed(2)}px,0)`
  }

  // ---------------- tablet ----------------
  // Uygulama tablette telefonla aynı ekranları tam genişlikte çizer: kenar boşluğu 24, yazı ×1,2, alt menü 120.
  function tablet(kind, os, land) {
    const ipad = kind === 'ipad'
    // land: tablet yatay tutuluyor; uygulama aynı sütunu tam genişliğe yayar, alttaki kart menünün altında kalır (kaydırılabilir)
    const W = land ? 1180 : ipad ? 820 : 800, H = land ? 820 : ipad ? 1180 : 1280, P = 24, k = 1.2, CW = W - 2 * P
    const el = document.createElement('div'); el.className = 't-root'
    el.style.width = W + 'px'; el.style.height = H + 'px'
    const A = (x, y, w, h, css, html) => `<div class="t-abs" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}${h ? `height:${h}px;` : ''}${css || ''}">${html || ''}</div>`
    const sb = ipad
      ? A(28, 14, 0, 0, `font-weight:700;font-size:17px;color:#111;white-space:nowrap`, '09:41&nbsp;&nbsp;<span style="font-weight:600">Sal 30 Eyl</span>') +
        A(W - 110, 15, 0, 0, 'display:flex;gap:7px;align-items:center;fill:#1C2431', `<svg width="18" height="13" viewBox="0 0 16 12"><path d="M8 11.5 0.6 3.4a10.6 10.6 0 0 1 14.8 0z"/></svg><b style="font-weight:700;font-size:15px;color:#111">%84</b><svg width="27" height="13" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="#1C2431" stroke-width="1"/><rect x="2" y="2" width="18" height="9" rx="2.2"/><rect x="24.6" y="4.2" width="1.8" height="4.6" rx="0.9"/></svg>`)
      : A(26, 12, 0, 0, `font-weight:600;font-size:17px;color:#111`, '14:02') +
        A(W - 84, 13, 0, 0, 'display:flex;gap:6px;align-items:center;fill:#1C2431', `<svg width="16" height="13" viewBox="0 0 16 12"><path d="M8 11.5 0.6 3.4a10.6 10.6 0 0 1 14.8 0z"/></svg><svg width="10" height="16" viewBox="0 0 9 15"><rect x="2.5" y="0" width="4" height="2" rx=".6"/><rect x="0" y="1.5" width="9" height="13.5" rx="1.8"/></svg>`)
    const hd = (title, brand) => A(P, ipad ? 46 : 44, CW, 62, 'border-radius:31px;background:#fff;box-shadow:0 10px 26px -14px rgba(31,38,135,.2)',
      A(20, 17, 0, 0, '', svg('menu', 28, '#1C2431')) + A(0, 15, CW, 0, `text-align:center;font-weight:500;font-size:24px;color:${brand ? '#1AA7E6' : '#1E293B'}`, title) +
      A(CW - 52, 10, 42, 42, 'border-radius:21px;background:#CDEFFA;display:grid;place-items:center', svg('person', 25, '#0E3A57')))
    const navY = H - 118
    const items = [['Ev', 'home'], ['Planlar', 'cal'], ['Geçmiş', 'history'], ['Dozlar', 'meds']]
    const sel = ipad ? 'Ev' : 'Planlar'
    const slot = (CW - 110) / 4
    const nv = A(P, navY, CW, 88, 'border-radius:44px;background:#fff;box-shadow:0 -2px 30px -14px rgba(31,38,135,.22)',
      items.map(([t, ic], i) => {
        const on = t === sel, x = i < 2 ? i * slot + 14 : 110 + i * slot - 14
        const icon = t === 'Ev' ? (on ? svg('homeF', 28, '#1E293B') : svg('home', 27, '#64748B')) : svg(ic, 28, on ? '#1E293B' : '#64748B')
        return A(x + slot / 2 - 38, 9, 76, 70, `border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-weight:500;font-size:16px;color:${on ? '#1E293B' : '#64748B'};${on ? 'background:#EEF1F5;' : ''}`, icon + `<span>${t}</span>`)
      }).join('')) +
      A(W / 2 - 37, navY - 34, 74, 74, 'border-radius:26px;background:#16B4EA;display:grid;place-items:center;box-shadow:0 0 0 7px rgba(214,241,252,.95),0 12px 24px -8px rgba(22,180,234,.7)', svg('grid', 36, '#FFFFFF')) +
      A(0, navY + 48, W, 0, 'text-align:center;font-weight:700;font-size:17px;color:#16A9E1', '')
    let body = ''
    if (ipad) {
      // Ev: selam, halka, bugünkü işlemler, haftalık ilerleme
      const r = 96, C = 2 * Math.PI * r
      body += A(P, 136, 0, 0, `font-weight:700;font-size:${30 * k}px;letter-spacing:-1px;white-space:nowrap`, 'Merhaba, Selin!')
      body += A(P, 184, 0, 0, `font-weight:500;font-size:${17 * k}px;color:#475569`, 'Bugüne ait planın.')
      body += A(W / 2 - 110, 236, 220, 220, '', `<svg width="220" height="220" viewBox="0 0 220 220"><circle cx="110" cy="110" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="17"/><circle cx="110" cy="110" r="${r}" fill="none" stroke="#10B981" stroke-width="17" stroke-linecap="round" stroke-dasharray="${(C * 0.67).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 110 110)"/></svg>`)
      body += A(0, 306, W, 0, `text-align:center;font-weight:800;font-size:${46 * k}px;letter-spacing:-2px`, '67%')
      body += A(W / 2 - 50, 374, 100, 28, `border-radius:14px;background:#F1F5F9;text-align:center;line-height:28px;font-weight:500;font-size:${12 * k}px;color:#475569`, '2/3 İşlem')
      body += A(P, 494, 0, 0, `font-weight:600;font-size:${13 * k}px;letter-spacing:1px;color:#64748B`, 'BUGÜNKÜ İŞLEMLER')
      const sw = (CW - 32) / 3
      ;[['#10B981', 2, 'check', 'KULLANILDI', '67%'], ['#F97316', 0, 'skip', 'PAS GEÇİLDİ', '0%'], ['#EF4444', 0, 'x', 'KAÇIRILDI', '0%']].forEach(([c, n, ic, lb, pc], i) => {
        body += `<div class="t-card" style="left:${P + i * (sw + 16)}px;top:528px;width:${sw}px;height:136px">
          ${A(7, 7, sw - 14, 52, `border-radius:26px;background:${c}`, A(16, 4, 0, 0, 'font-weight:500;font-size:36px;color:#fff', n) + A(sw - 56, 11, 30, 30, 'border-radius:15px;background:rgba(255,255,255,.28);display:grid;place-items:center', svg(ic, 19, '#FFFFFF')))}
          ${A(0, 74, sw, 0, `text-align:center;font-weight:500;font-size:${13 * k}px`, lb)}${A(0, 96, sw, 0, `text-align:center;font-weight:800;font-size:${24 * k}px;color:${c}`, pc)}</div>`
      })
      const pts = [[30, 64], [140, 44], [250, 44], [360, 66], [470, 48], [580, 36], [690, 52]].map(([x, y]) => [x * CW / 720, y])
      body += `<div class="t-card" style="left:${P}px;top:690px;width:${CW}px;height:232px">
        ${A(22, 22, 0, 0, `font-weight:500;font-size:${15 * k}px;color:#64748B`, 'Haftalık İlerleme')}
        ${A(22, 50, 0, 0, `font-weight:700;font-size:${38 * k}px;letter-spacing:-1.5px`, `16<small style="font-weight:500;font-size:${18 * k}px;letter-spacing:0;color:#64748B;margin-left:6px">/ 21 doz</small>`)}
        ${A(CW - 196, 20, 0, 42, `padding:0 20px;border-radius:21px;background:linear-gradient(90deg,#6366F1,#8B5CF6);color:#fff;font-weight:500;font-size:${15 * k}px;display:flex;align-items:center;gap:8px;white-space:nowrap`, svg('medal', 18, '#FDE68A') + 'Başarılarım')}
        <svg class="t-abs" style="left:0;top:112px" width="${CW}" height="80" viewBox="0 0 ${CW} 80"><path d="M22 30H${CW - 22}M22 50H${CW - 22}" stroke="#E5E7EB" stroke-dasharray="5 6"/>
          <path d="M${pts.map((q) => q[0].toFixed(1) + ' ' + q[1]).join('L')}" fill="none" stroke="#6366F1" stroke-width="3" stroke-linejoin="round"/>
          ${pts.map((q, i) => `<circle cx="${q[0].toFixed(1)}" cy="${q[1]}" r="${i === 6 ? 8 : 6.5}" fill="${i === 6 ? '#6366F1' : '#fff'}" stroke="#6366F1" stroke-width="2.8"/>`).join('')}</svg>
        ${A(18, 190, CW - 36, 0, `display:flex;justify-content:space-between;font-weight:500;font-size:${13 * k}px;color:#475569`, ['Per', 'Cum', 'Cmt', 'Paz', 'Pzt', 'Sal', '<span style="color:#6366F1">Çar</span>'].map((d) => `<span>${d}</span>`).join(''))}</div>`
    } else {
      // Planlar: sekmeler + filtre, plan kartları tam genişlikte
      body += A(P, 134, CW - 80, 64, 'border-radius:32px;background:rgba(255,255,255,.8);box-shadow:0 8px 24px -16px rgba(31,38,135,.25)',
        A(7, 7, (CW - 94) / 2, 50, 'border-radius:25px;background:linear-gradient(180deg,#1BBAEE,#14A9E4);box-shadow:0 8px 18px -8px rgba(22,180,234,.75);color:#fff;font-weight:500;font-size:19px;display:grid;place-items:center', 'Planlarım') +
        A((CW - 94) / 2 + 7, 7, (CW - 94) / 2, 50, 'display:grid;place-items:center;font-weight:500;font-size:19px', 'Bakım Verdiklerim'))
      body += A(W - P - 62, 135, 62, 62, 'border-radius:31px;background:linear-gradient(135deg,#5A3EC8,#5F6A94);display:grid;place-items:center;box-shadow:0 8px 18px -8px rgba(90,62,200,.6)', svg('tune', 28, '#FFFFFF'))
      const G2 = { violet: ['#818CF8', '#7C3AED'], cyan: ['#22D3EE', '#0891B2'], pink: ['#F472B6', '#DB2777'], amber: ['#FBBF24', '#D97706'] }
      const rows = [
        ['sabah vitaminleri', 'Haftanın her günü', ['sabah'], null, '09:00', G2.violet, 54, true],
        ['TANSİYON İLACI 5 MG', '30 TABLET', ['aksam', 'tok'], 18, '20:00', G2.cyan, 60],
        ['KALSİYUM 600 MG', '60 TABLET', ['gece', 'ac'], 40, '22:00', G2.pink, 34],
        ['D VİTAMİNİ 1000 IU', 'DAMLA', ['ogle', 'tok'], 22, '13:00', G2.amber, 71],
      ]
      let y = 224
      rows.forEach(([name, sub, chips, left, time, gr, prog, multi]) => {
        const h = multi ? 214 : 186
        body += `<div class="t-card" style="left:${P}px;top:${y}px;width:${CW}px;height:${h}px">
          ${multi ? A(18, 18, 0, 32, 'border-radius:16px;padding:0 14px 0 12px;background:#EDE7FB;color:#7C3AED;display:flex;align-items:center;gap:9px;font-weight:600;font-size:15px;letter-spacing:.6px', svg('layers', 18, '#7C3AED') + 'ÇOKLU PLAN') : ''}
          ${A(18, multi ? 62 : 16, 0, 0, `font-weight:${multi ? 700 : 800};font-size:${multi ? 31 : 30}px;letter-spacing:-1px;white-space:nowrap`, name)}
          ${multi ? '' : A(19, 58, 0, 0, 'font-weight:500;font-size:19px;color:#64748B', sub)}
          ${A(18, multi ? 110 : 90, 0, 0, 'display:flex;gap:9px', chips.map((c) => chipH(c).replace('h-chip"', 'h-chip" ').replace('style="', 'style="height:33px;font-size:18px;border-radius:13px;')).join(''))}
          ${multi ? A(19, 170, 0, 0, 'font-weight:500;font-size:20px;color:#334155', sub) : A(18, 144, 0, 0, 'font-weight:500;font-size:25px;letter-spacing:-0.6px', `Kalan doz: ${left}`)}
          ${A(CW - 170, multi ? 150 : 118, 150, 0, 'text-align:right;font-weight:600;font-size:13px;letter-spacing:1.5px;color:#94A3B8', 'GELECEK DOZ:')}
          ${A(CW - 170, multi ? 164 : 132, 150, 0, `text-align:right;font-weight:700;font-size:44px;letter-spacing:-1.5px;line-height:1.05;-webkit-background-clip:text;background-clip:text;color:transparent;background-image:linear-gradient(135deg,${gr[0]},${gr[1]})`, time)}
          ${A(0, h - 10, CW, 10, 'background:#F1F5F9', A(0, 0, CW * prog / 100, 10, `border-radius:0 3px 3px 0;background:linear-gradient(90deg,${gr[0]},${gr[1]})`))}</div>`
        y += h + 16
      })
    }
    el.innerHTML = `<div class="h-bg"></div>${sb}${hd(ipad ? 'hapşu' : 'Planlar', ipad)}${body}${nv}`
    return { el, w: W, h: H }
  }

  // ---------------- "Android'e yakında" (markasız; karakterin alışık olduğu deneyim) ----------------
  function soon() {
    const el = document.createElement('div'); el.className = 'g-root'
    el.innerHTML = `${statusBarAndroid('15:41')}
      <div class="g-ic" style="left:143px;top:150px;filter:grayscale(1);opacity:.55"></div>
      <div style="position:absolute;left:0;right:0;top:300px;text-align:center">
        <svg width="78" height="96" viewBox="0 0 78 96" fill="none" stroke="#8C99A5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 6h58M10 90h58M16 6c0 22 23 26 23 42S16 68 16 90M62 6c0 22-23 26-23 42s23 20 23 42"/><path d="M27 80c4-6 8-8 12-8s8 2 12 8z" fill="#8C99A5" stroke="none"/></svg>
        <div style="margin-top:22px;font-weight:800;font-size:30px;letter-spacing:-0.02em;color:#3E4B58">Çok yakında<br>Android'de!</div>
        <div style="margin-top:12px;font-weight:500;font-size:18px;color:#7A8793;line-height:1.35">Şimdilik yalnızca iPhone'da.<br>Hazır olunca haber verelim mi?</div></div>
      <div class="g-btn" style="top:610px;background:#E3E7EB;color:#7A8793">Bana haber ver</div>
      <div style="position:absolute;left:0;right:0;top:690px;text-align:center;font-family:'Geist Mono',monospace;font-weight:600;font-size:13px;letter-spacing:.14em;color:#A3AEB8">TAHMİNİ: YAKINDA</div>`
    return { el }
  }

  // ---------------- markasız uygulama (açılış) ----------------
  function generic(ok, os) {
    const el = document.createElement('div'); el.className = 'g-root'
    const bars = `<div class="g-bar" style="left:156px;top:146px;width:170px;height:22px"></div><div class="g-bar" style="left:156px;top:184px;width:112px;height:16px;opacity:.7"></div>
      <div class="g-bar" style="left:156px;top:212px;width:140px;height:16px;opacity:.5"></div>`
    const sb = os === 'android' ? statusBarAndroid('10:24') : statusBar('10:24')
    if (ok) {
      el.innerHTML = `${sb}<div class="g-ic"></div>${bars}
        <div class="g-btn" style="background:#36AFC0;color:#fff;box-shadow:0 12px 24px -12px rgba(54,175,192,.8)">Aç</div>
        ${[0, 1, 2].map((i) => `<div class="g-card" style="top:${392 + i * 130}px"><div class="g-bar" style="left:22px;top:26px;width:${190 - i * 30}px;height:18px"></div><div class="g-bar" style="left:22px;top:60px;width:${250 - i * 20}px;height:14px;opacity:.6"></div><div class="g-bar" style="left:22px;top:84px;width:120px;height:14px;opacity:.45"></div></div>`).join('')}`
    } else {
      el.innerHTML = `${sb}<div class="g-ic" style="filter:grayscale(1);opacity:.45"></div>${bars.replace(/class="g-bar"/g, 'class="g-bar" data-o')}
        <div class="g-btn" style="background:#E3E7EB;color:#9AA5B0">Yüklenemiyor</div>
        <div class="g-no"><svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="#9AA5B0" stroke-width="6"/><path d="M18 66 66 18" stroke="#9AA5B0" stroke-width="6" stroke-linecap="round"/></svg>
          <b>Bu cihazla uyumlu değil</b><s>Uygulama bu telefonda yok.</s></div>`
    }
    return { el }
  }

  // ---------------- cihaz çerçeveleri ----------------
  const DEV = {
    iphone: { w: 414, h: 868, sx: 12, sy: 12, sw: 390, sh: 844, r: 62, sr: 50, frame: 'linear-gradient(160deg,#3b3e44 0%,#15161a 18%,#0c0d10 50%,#17181c 82%,#3a3d43 100%)', bezel: '#050607' },
    android: { w: 412, h: 866, sx: 11, sy: 11, sw: 390, sh: 844, r: 48, sr: 38, frame: 'linear-gradient(160deg,#dfe3e8 0%,#a9afb7 12%,#8a9099 50%,#a7adb5 88%,#dde1e6 100%)', bezel: '#07080a' },
    ipad: { w: 868, h: 1228, sx: 24, sy: 24, sw: 820, sh: 1180, r: 48, sr: 24, frame: 'linear-gradient(160deg,#c9ccd1 0%,#8e9299 14%,#6f737a 50%,#8d9198 86%,#c7cacf 100%)', bezel: '#08090b' },
    atab: { w: 858, h: 1338, sx: 29, sy: 29, sw: 800, sh: 1280, r: 42, sr: 16, frame: 'linear-gradient(160deg,#4a4e56 0%,#26282d 16%,#1a1c20 50%,#25272c 84%,#474b52 100%)', bezel: '#07080a' },
  }
  function device(type, screen) {
    const d = DEV[type]
    const el = document.createElement('div'); el.className = 'dv'
    el.style.width = d.w + 'px'; el.style.height = d.h + 'px'
    const btns = type === 'iphone' ? `<i class="dv-btn" style="left:-3px;top:190px;width:4px;height:58px;background:#2a2c31"></i><i class="dv-btn" style="left:-3px;top:262px;width:4px;height:58px;background:#2a2c31"></i><i class="dv-btn" style="right:-3px;top:232px;width:4px;height:92px;background:#2a2c31"></i>`
      : type === 'android' ? `<i class="dv-btn" style="right:-3px;top:178px;width:4px;height:56px;background:#9aa0a8"></i><i class="dv-btn" style="right:-3px;top:262px;width:4px;height:104px;background:#9aa0a8"></i>`
        : type === 'ipad' ? `<i class="dv-btn" style="right:40px;top:-3px;width:58px;height:4px;background:#8e9299"></i>` : `<i class="dv-btn" style="right:-3px;top:160px;width:4px;height:90px;background:#2a2c31"></i>`
    const cam = type === 'ipad' ? `<i class="dv-cam" style="top:${(d.sy - 9) / 2}px"></i>` : type === 'atab' ? `<i class="dv-cam" style="top:${(d.sy - 9) / 2}px"></i>` : ''
    el.innerHTML = `${btns}<div class="dv-frame" style="border-radius:${d.r}px;background:${d.frame};box-shadow:0 40px 70px -40px rgba(23,52,71,.45),0 10px 22px -12px rgba(23,52,71,.3)"></div>
      <div class="dv-frame" style="inset:${type === 'android' ? 2.5 : 3.5}px;border-radius:${d.r - 3}px;background:${d.bezel}"></div>
      <div class="dv-scr" style="left:${d.sx}px;top:${d.sy}px;width:${d.sw}px;height:${d.sh}px;border-radius:${d.sr}px"></div>${cam}
      <div class="dv-shine" style="border-radius:${d.r}px"></div>`
    const scr = el.querySelector('.dv-scr')
    if (screen) { screen.el.style.borderRadius = '0'; scr.appendChild(screen.el) }
    if (type === 'iphone') scr.insertAdjacentHTML('beforeend', '<div class="dv-island"></div>')
    return { el, scr, d, screen }
  }

  window.UI = { svg, plans, doses, home, intake, intakeState, tablet, generic, soon, device, state, tap, DEV, W: 390, H: 844 }
})()
