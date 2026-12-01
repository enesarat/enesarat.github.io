/*
 * hapşu tanıtım sayfası davranışları.
 *  - Telefon çerçevelerini kurar; data-shot görüntüsü varsa onu, yoksa uygulama ekranının HTML kopyasını gösterir.
 *  - Başlıkları kelime kelime belirtir, bölümleri kaydırmayla açar, kahramanda derinlik (parallax) verir.
 *  - Kritik Alarm hikâyesini kaydırma ilerlemesine bağlar (4 adım), seviye seçiciyi, film karuselini ve oynatıcıyı yönetir.
 *  - Dil: <html lang="tr|en">. İngilizce sayfa /en/ altında; <html data-root="../"> varlık yollarına önek verir.
 *    Dil seçimi localStorage'a yazılır; tarayıcı dili sayfanın dilinden farklıysa küçük bir öneri balonu çıkar (yönlendirme yok).
 */
(() => {
  'use strict'
  document.documentElement.classList.remove('no-js')
  const EN = document.documentElement.lang === 'en'
  const ROOT = document.documentElement.dataset.root || ''
  const t = (tr, en) => (EN ? en : tr)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]

  /* ---------------- telefonlar ---------------- */
  const SCREENS = {
    home: () => UI.home('ios', t('Ayşe', 'Maya')),
    plans: () => UI.plans('ios'),
    doses: () => UI.doses('ios'),
    intake: () => UI.intake('ios', { time: '20:00', dose: '20:00', next: '08:00' }),
    ioslock: () => UI2.iosLock(),
    androidalarm: () => UI2.androidAlarm(),
    welcome: () => UIX.welcome(),
    scan: () => UIX.scan(),
    care: () => UIX.care(),
    report: () => UIX.report(),
    badges: () => UIX.badges(),
    careinvite: () => UIX.careInvite(),
  }
  const SHOTS = new Set(window.HAPSU_SHOTS || [])
  const mounted = new Map()   // device -> ekran nesnesi (canlı animasyonlar için)
  // HTML ekranlar 390 pt genişliğe göre çizildi: ekrana sığacak kadar ölçeklenir, boy ekranın boyuna uzatılır
  const fit = new ResizeObserver((entries) => {
    for (const e of entries) {
      const k = e.contentRect.width / 390
      e.target.style.setProperty('--k', k.toFixed(5))
      for (const c of e.target.children) if (c.tagName !== 'IMG') c.style.height = (e.contentRect.height / k).toFixed(1) + 'px'
    }
  })
  // yan bant katmanları: önde parlak pah, ortada mat metal, arkaya doğru koyulaşır
  const LAYERS = 26
  const depth = Array.from({ length: LAYERS }, (_, i) => {
    const z = (i + 1) / LAYERS
    const tint = z < .12 ? `rgba(255,255,255,${(.35 - z * 2).toFixed(2)})`
      : z < .55 ? `rgba(255,255,255,${(.06 * (1 - z)).toFixed(3)})`
      : `rgba(0,0,0,${((z - .55) * .55).toFixed(3)})`
    return `<i style="--z:${z.toFixed(3)};--tint:${tint}"></i>`
  }).reverse().join('')

  function buildDevice(dev) {
    dev.innerHTML = `<div class="dv-depth" aria-hidden="true">${depth}</div><div class="dv-body"></div><i class="dv-key k1"></i><i class="dv-key k2"></i><i class="dv-key k3"></i><i class="dv-key k4"></i>
      <div class="dv-bezel"></div><div class="dv-screen"></div><div class="ph-island" aria-hidden="true"></div><div class="dv-glare" aria-hidden="true"></div>`
    dev.setAttribute('role', 'img')
    const screen = $('.dv-screen', dev)
    fit.observe(screen)
    const make = SCREENS[dev.dataset.screen]
    if (make) {
      try {
        const s = make()
        screen.appendChild(s.el)
        mounted.set(dev, s)
      } catch (err) { console.warn('ekran kurulamadı', dev.dataset.screen, err) }
    }
    dev.setAttribute('aria-label', LABELS[dev.dataset.screen] || t('hapşu uygulama ekranı', 'hapşu app screen'))
    // gerçek ekran görüntüsü varsa yer tutucunun yerine geçer (İngilizce sayfa screens/en/ altındakileri ister)
    const shot = dev.dataset.shot
    if (shot && SHOTS.has(shot.replace(/^screens\//, '').replace(/\?.*$/, ''))) {
      dev.setAttribute('data-has-shot', '')
      const img = new Image()
      img.decoding = 'async'
      img.className = 'shot'
      img.alt = ''
      img.onload = () => { screen.replaceChildren(img); dev.setAttribute('data-shot-loaded', '') }
      img.src = ROOT + shot
    }
  }
  const LABELS = EN ? {
    home: 'hapşu home screen: today’s doses and weekly progress',
    plans: 'hapşu plans screen',
    intake: 'hapşu dose screen: Skip, Snooze, Use',
    ioslock: 'iPhone Lock Screen with a hapşu Critical Alert and a Live Activity card',
    androidalarm: 'Full-screen hapşu alarm on Android: slide to Snooze or Use',
    welcome: 'hapşu welcome screen: no sign-up, no password, no subscription',
    scan: 'hapşu barcode scanning screen',
    care: 'hapşu Care Circle screen',
    careinvite: 'hapşu Care Circle invite with a QR code',
    report: 'hapşu PDF health report',
    badges: 'hapşu achievements screen: You Restarted badge',
  } : {
    home: 'hapşu ana ekranı: bugünkü dozlar ve haftalık ilerleme',
    plans: 'hapşu planlar ekranı',
    intake: 'hapşu doz alma ekranı: Atla, Ertele, Kullan',
    ioslock: 'iPhone kilit ekranında hapşu Kritik Uyarı bildirimi ve Canlı Aktivite kartı',
    androidalarm: 'Android tam ekran hapşu alarmı: Ertele ya da Kullan için kaydır',
    welcome: 'hapşu karşılama ekranı: kayıt, şifre ve abonelik yok',
    scan: 'hapşu barkod okuma ekranı',
    care: 'hapşu Bakım Çemberi ekranı',
    careinvite: 'hapşu Bakım Çemberi daveti: QR kod',
    report: 'hapşu PDF sağlık raporu',
    badges: 'hapşu başarılar ekranı: Yeniden Başladın rozeti',
  }
  $$('.device').forEach(buildDevice)

  /* ---------------- kinetik başlıklar ---------------- */
  function splitWords(root) {
    let i = 0
    const walk = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/)
          const frag = document.createDocumentFragment()
          for (const p of parts) {
            if (!p) continue
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); continue }
            const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++); w.textContent = p
            frag.appendChild(w)
          }
          child.replaceWith(frag)
        } else if (child.nodeType === 1 && child.tagName === 'EM') {
          const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++)
          child.replaceWith(w); w.appendChild(child)
        } else if (child.nodeType === 1) walk(child)
      }
    }
    walk(root)
  }
  $$('[data-kinetic]').forEach(splitWords)

  /* ---------------- belirme ---------------- */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' })
  $$('[data-kinetic], [data-reveal], [data-persist]').forEach((el) => io.observe(el))
  // kahraman başlığı hemen
  requestAnimationFrame(() => $('#hero-title')?.classList.add('in'))

  /* ---------------- Kritik Alarm hikâyesi ---------------- */
  const story = $('[data-story]')
  const iosDev = $('.story-ios .device'), andDev = $('.story-android .device')
  const lock = mounted.get(iosDev)
  const steps = $$('.story-step'), dots = $$('.story-dots li')
  const laFloat = $('.la-float')
  let floatLa = null, countdown = null, laCards = []
  if (lock) {
    floatLa = lock.la.cloneNode(true)
    floatLa.style.left = '0'; floatLa.style.top = '0'; floatLa.style.position = 'relative'
    laFloat.appendChild(floatLa)
    laCards = [lock.la, floatLa]
  }
  function sizeFloat() {
    if (!floatLa) return
    const stage = $('.story-stage').getBoundingClientRect()
    const target = Math.min(400, stage.width * .92)
    const k = target / 362
    floatLa.style.transform = `scale(${k.toFixed(4)})`; floatLa.style.transformOrigin = '0 0'
    laFloat.style.width = target + 'px'; laFloat.style.height = (198 * k) + 'px'
  }
  function setNote(critical) {
    if (!lock) return
    const n = lock.note
    n.querySelector('.nt').textContent = critical ? t('İlaç Vakti', 'Dose Time') : t('Hatırlatıcı', 'Reminder')
    n.querySelector('.nb').textContent = critical ? t('Tansiyon ilacı 5 mg · 1 adet', 'BP med 5 mg · 1 tablet') : t('İlaç zamanı', 'Time for your medicine')
    n.style.background = critical ? '' : 'rgba(28,32,44,.42)'
  }
  function startCountdown() {
    if (countdown || !laCards.length) return
    let sec = 3600
    const C = 131.95
    const tick = () => {
      sec = Math.max(0, sec - 60)       // hızlandırılmış: 1 sn = 1 dk
      const mm = String(Math.floor(sec / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0')
      laCards.forEach((la) => {
        la.querySelector('.cd').textContent = `${mm}:${ss}`
        la.querySelector('.arc').setAttribute('stroke-dashoffset', (C * (1 - sec / 3600)).toFixed(2))
      })
      if (sec === 0) sec = 3600
    }
    tick(); countdown = setInterval(tick, 1000)
  }
  function stopCountdown() { clearInterval(countdown); countdown = null }

  let curStep = -1
  function setStep(s) {
    if (s === curStep) return
    curStep = s
    story.dataset.step = String(s)
    steps.forEach((el, i) => el.classList.toggle('on', i === s))
    dots.forEach((el, i) => el.classList.toggle('on', i <= s))
    setNote(s >= 1)
    if (s === 2) startCountdown(); else stopCountdown()
  }

  /* ---------------- seviye seçici ---------------- */
  // Seviye adları uygulamadan (app_tr.arb / app_en.arb); açıklamalar bilgi-bankasi/urun-gercekleri.md ile uyumlu.
  const LEVELS = EN ? [
    { c: '#2DD4BF', ios: ['Mild Alert', 'Sends a standard notification. Gently reminds you of your dose time without disturbing you.'], android: ['Mild notification', 'Gentle notifications that remind you without getting in your way.'] },
    { c: '#F59E0B', ios: ['Live Warning', 'Starts a 1-hour Live Activity on your Lock Screen.'], android: ['Strong warning', 'The notification stays until you respond and rings again every minute, for up to an hour.'] },
    { c: '#DC2626', ios: ['Critical Alarm', 'Sends repeated Critical Alerts for about 10 minutes.'], android: ['Alarm screen', 'When your phone is locked, a full-screen alarm rings until you dismiss it.'] },
  ] : [
    { c: '#2DD4BF', ios: ['Hafif Bildirim', 'Standart bir bildirim gönderir. Sizi rahatsız etmeden doz saatinizi hatırlatır.'], android: ['Hafif bildirim', 'Hafif bildirimler ile rahatsız etmez, sadece hatırlatır.'] },
    { c: '#F59E0B', ios: ['Canlı Uyarı', 'Kilit ekranında 1 saatlik Canlı Aktivite başlatır.'], android: ['Güçlü uyarı', 'Bildirim sen yanıtlayana kadar kaybolmaz; bir saate kadar dakikada bir yeniden çalar.'] },
    { c: '#DC2626', ios: ['Kritik Alarm', 'Yaklaşık 10 dakika boyunca aralıklı Kritik Uyarı gönderir.'], android: ['Alarm ekranı', 'Telefon kilitliyken tam ekran alarm, sen kapatana kadar çalar.'] },
  ]
  const card = $('[data-levels]')
  let os = 'ios', level = 2
  function renderLevels() {
    if (!card) return
    card.style.setProperty('--c', LEVELS[level].c)
    card.style.setProperty('--i', level)
    $$('[data-level]', card).forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === level))
      $('[data-sub]', b).textContent = LEVELS[i][os][0]
    })
    $$('[data-os]', card).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.os === os)))
    $('[data-desc]', card).textContent = LEVELS[level][os][1]
  }
  $$('[data-level]', card).forEach((b) => b.addEventListener('click', () => { level = Number(b.dataset.level); renderLevels() }))
  $$('[data-os]', card).forEach((b) => b.addEventListener('click', () => { os = b.dataset.os; renderLevels() }))
  $$('[data-scene]').forEach((b) => b.addEventListener('click', () => {
    level = Number(b.dataset.scene); renderLevels()
    $$('[data-scene]').forEach((x) => x.classList.toggle('on', x === b))
  }))
  renderLevels()

  /* ---------------- filmler: karusel + oynatıcı ---------------- */
  const FILM = ROOT + 'assets/film/'
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>'
  const reel = $('[data-reel]')
  const cards = $$('.reel-card', reel)
  const films = cards.map((c) => ({ id: c.dataset.filmId, title: c.dataset.title, sub: c.dataset.sub, dur: c.dataset.dur }))
  cards.forEach((c, i) => {
    const f = films[i]
    c.innerHTML = `<button class="reel-hit" type="button" aria-label="${t(`${f.title} filmini izle, ${f.dur}`, `Watch ${f.title}, ${f.dur}`)}">
      <img src="${FILM}${f.id}-kapak.jpg" alt="" loading="lazy" decoding="async">
      <video muted playsinline loop preload="none" aria-hidden="true" data-src="${FILM}${f.id}-onizleme.mp4"></video>
      <span class="rc-shade"></span><span class="rc-dur">${f.dur}</span>
      <span class="rc-meta"><small>${f.sub}</small><b>${f.title}</b></span>
      <span class="lg-btn lg-dark" aria-hidden="true">${PLAY}</span></button>`
  })
  const dotsBox = $('[data-reel-dots]')
  const reelDots = films.map((f, i) => {
    const d = document.createElement('button')
    d.type = 'button'; d.setAttribute('role', 'tab'); d.setAttribute('aria-label', f.title)
    d.addEventListener('click', () => center(i))
    dotsBox.appendChild(d); return d
  })
  let active = -1, reelVisible = false
  function center(i, smooth = true) {
    i = (i + cards.length) % cards.length
    const c = cards[i]
    reel.scrollTo({ left: c.offsetLeft - (reel.clientWidth - c.offsetWidth) / 2, behavior: smooth && !reduced.matches ? 'smooth' : 'auto' })
  }
  function previews() {
    cards.forEach((c, i) => {
      const v = $('video', c)
      const on = reelVisible && i === active && !reduced.matches
      if (on) {
        if (!v.src) v.src = v.dataset.src
        v.play().then(() => c.classList.add('playing')).catch(() => {})
      } else if (!v.paused || c.classList.contains('playing')) { v.pause(); c.classList.remove('playing') }
    })
  }
  function layoutReel() {
    const mid = reel.scrollLeft + reel.clientWidth / 2
    let best = 0, bestD = Infinity
    cards.forEach((c, i) => {
      const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / c.offsetWidth
      const a = Math.min(Math.abs(d), 2.2)
      if (Math.abs(d) < bestD) { bestD = Math.abs(d); best = i }
      if (!reduced.matches) {
        c.style.transform = `rotateY(${(Math.max(-1, Math.min(1, d)) * -16).toFixed(2)}deg) scale(${(1 - a * .085).toFixed(4)})`
        c.style.opacity = (1 - a * .2).toFixed(3)
      }
    })
    if (best !== active) {
      active = best
      cards.forEach((c, i) => c.classList.toggle('on', i === active))
      reelDots.forEach((d, i) => d.setAttribute('aria-selected', String(i === active)))
      previews()
    }
  }
  let reelQueued = false
  reel.addEventListener('scroll', () => { if (!reelQueued) { reelQueued = true; requestAnimationFrame(() => { reelQueued = false; layoutReel() }) } }, { passive: true })
  new IntersectionObserver(([e]) => { reelVisible = e.isIntersecting; previews() }, { threshold: .35 }).observe(reel)
  addEventListener('resize', () => layoutReel())
  const step = (n) => center(active + n)
  $('[data-reel-prev]').addEventListener('click', () => step(-1))
  $('[data-reel-next]').addEventListener('click', () => step(1))
  reel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
  })
  cards.forEach((c, i) => $('.reel-hit', c).addEventListener('click', () => { if (i === active) openFilm(i); else center(i) }))
  requestAnimationFrame(() => { center(2, false); layoutReel() })   // Kritik Alarm ortada başlar

  // oynatıcı
  const film = $('[data-film]'), video = $('video', film)
  let current = 0
  function load(i, autoplay = true) {
    current = (i + films.length) % films.length
    const f = films[current]
    video.poster = `${FILM}${f.id}-kapak.jpg`
    video.src = `${FILM}${f.id}.mp4`
    $('[data-film-title]', film).textContent = f.title
    $('[data-film-sub]', film).textContent = `${current + 1} / ${films.length} · ${f.dur}`
    if (autoplay) video.play().catch(() => {})
  }
  function openFilm(i) {
    if (!film.showModal) { window.open(`${FILM}${films[i].id}.mp4`, '_blank'); return }
    previews(); cards.forEach((c) => { $('video', c).pause(); c.classList.remove('playing') })
    film.showModal(); load(i)
  }
  $$('[data-film-open]').forEach((b) => b.addEventListener('click', () => openFilm(Math.max(0, films.findIndex((f) => f.id === b.dataset.filmOpen)))))
  $('[data-film-prev]').addEventListener('click', () => load(current - 1))
  $('[data-film-next]').addEventListener('click', () => load(current + 1))
  $('[data-film-close]').addEventListener('click', () => film.close())
  film.addEventListener('click', (e) => { if (e.target === film) film.close() })
  film.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') load(current + 1)
    if (e.key === 'ArrowLeft') load(current - 1)
  })
  video.addEventListener('ended', () => { if (current < films.length - 1) load(current + 1) })   // hikâye gibi sıradakine geçer
  film.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); center(current); previews() })

  // cam düğmelerde jöle esnemesi
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.lg-btn'); if (!b || reduced.matches) return
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop')
  })

  /* ---------------- kaydırma: nav, parallax, hikâye ---------------- */
  const hero = $('.hero')
  const heroLayers = $$('.hero [data-depth]')
  const floaters = $$('.chapter [data-depth]')
  const night = $('.night')
  let px = 0, py = 0, queued = false

  function onFrame() {
    queued = false
    const y = scrollY, vh = innerHeight
    document.body.classList.toggle('scrolled', y > 30)
    const nr = night.getBoundingClientRect()
    // gece bölümünün yalnız koyu kısmı (üstteki gün batımı ve alttaki şafak geçişleri hariç)
    document.body.classList.toggle('night-on', nr.top + 480 < 40 && nr.bottom - 520 > 40)

    if (!reduced.matches) {
      if (y < hero.offsetHeight * 1.1) {
        for (const el of heroLayers) {
          const d = Number(el.dataset.depth)
          el.style.translate = `${(px * d * -60).toFixed(1)}px ${(y * d + py * d * -40).toFixed(1)}px`
        }
      }
      for (const el of floaters) {
        const r = el.parentElement.getBoundingClientRect()
        const t = (r.top + r.height / 2 - vh / 2) / vh
        el.style.translate = `0 ${(t * Number(el.dataset.depth) * -420).toFixed(1)}px`
        el.style.rotate = `${(t * 40).toFixed(1)}deg`
      }
    }
    if (story) {
      const r = story.getBoundingClientRect()
      const total = r.height - vh
      const p = Math.min(1, Math.max(0, -r.top / total))
      setStep(Math.min(3, Math.floor(p * 4.0001)))
    }
  }
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(onFrame) } }
  addEventListener('scroll', request, { passive: true })
  addEventListener('resize', () => { sizeFloat(); request() })
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; request()
  })
  sizeFloat(); onFrame()

  const yr = $('[data-year]'); if (yr) yr.textContent = String(new Date().getFullYear())

  /* ---------------- dil: seçimi hatırla, gerekirse öneri balonu ---------------- */
  const store = { get: (k) => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } }
  $$('[data-lang-switch]').forEach((a) => a.addEventListener('click', () => store.set('hapsu-lang', a.hreflang)))
  const here = EN ? 'en' : 'tr'
  const wants = (navigator.languages || [navigator.language || '']).map((l) => String(l).slice(0, 2).toLowerCase())
  // Türkçe sayfada: tarayıcı Türkçe istemiyor ama İngilizce istiyorsa. İngilizce sayfada: tarayıcının ilk dili Türkçe ise.
  const suggest = EN ? wants[0] === 'tr' : !wants.includes('tr') && wants.includes('en')
  const hint = $('[data-lang-hint]')
  if (hint && suggest && !store.get('hapsu-lang') && !store.get('hapsu-lang-hint')) {
    const close = () => { hint.classList.remove('on'); store.set('hapsu-lang-hint', here); setTimeout(() => { hint.hidden = true }, 500) }
    $('[data-lang-hint-close]', hint).addEventListener('click', close)
    $('a', hint).addEventListener('click', () => store.set('hapsu-lang', $('a', hint).hreflang))
    setTimeout(() => { hint.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => hint.classList.add('on'))) }, 1600)
  }
})()
