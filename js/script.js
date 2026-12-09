const cv = document.getElementById('fx'), x = cv.getContext('2d'); let W, H, P = [];
const cols = ['#FFC61A', '#FF8A1F', '#9B5CF6', '#4CC9F0', '#E8344E'];
function rs() { W = cv.width = innerWidth; H = cv.height = innerHeight } rs(); addEventListener('resize', rs);
function mk(px, py, burst) { return { x: px ?? Math.random() * W, y: py ?? Math.random() * H, s: Math.random() * 5 + 2, c: cols[Math.random() * 5 | 0], vx: burst ? (Math.random() - .5) * 3 : (Math.random() - .5) * .3, vy: burst ? (Math.random() - .5) * 3 : -Math.random() * .4 - .1, l: burst ? 1 : 9, t: Math.random() * 6 } }
for (let i = 0; i < 45; i++)P.push(mk());
function star(a, b, r) { x.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .35 : r, g = i * Math.PI / 4; x.lineTo(a + Math.cos(g) * q, b + Math.sin(g) * q) } x.closePath(); x.fill() }
function f() {
    x.clearRect(0, 0, W, H); P = P.filter(p => p.l > 0); while (P.filter(p => p.l > 2).length < 45) P.push(mk(undefined, H + 10));
    for (const p of P) { p.x += p.vx; p.y += p.vy; p.t += .05; if (p.l <= 1) p.l -= .03; x.globalAlpha = Math.max(0, p.l <= 1 ? p.l : .25 + Math.sin(p.t) * .2); x.fillStyle = p.c; star(p.x, p.y, p.s); if (p.y < -10) p.y = H + 10 }
    requestAnimationFrame(f)
} f();
addEventListener('pointermove', e => { if (Math.random() < .5) P.push(mk(e.clientX, e.clientY, true)) });
const io = new IntersectionObserver(e => e.forEach(o => { if (o.isIntersecting) { setTimeout(() => o.target.classList.add('on'), (o.target.dataset.d || 0)); io.unobserve(o.target) } }), { threshold: .15 });
document.querySelectorAll('.rv').forEach((el, i) => { el.dataset.d = (i % 3) * 120; io.observe(el) });
document.querySelectorAll('[data-n]').forEach(el => { const n = +el.dataset.n, s = Math.ceil(n / 40); let v = 0; const t = setInterval(() => { v = Math.min(n, v + s); el.textContent = v.toLocaleString('en-US') + '+'; if (v >= n) clearInterval(t) }, 45) });
const gb = getComputedStyle(document.querySelector('.hero')).backgroundImage.match(/url\([^)]*\)/); if (gb) document.querySelectorAll('.gt').forEach(g => g.style.backgroundImage = gb[0]);
const sl = [...document.querySelectorAll('.sl')], dt = [...document.querySelectorAll('.dt i')]; let si = 0, tm; function go(n) { si = n; sl.forEach((s, i) => s.classList.toggle('on', i == n)); dt.forEach((d, i) => d.classList.toggle('on', i == n)) } function au() { clearInterval(tm); tm = setInterval(() => go((si + 1) % sl.length), 5500) } dt.forEach((d, i) => d.onclick = () => { go(i); au() }); go(0); au();
const PG = ['home', 'services', 'balloon-decor', 'gallery', 'about', 'news', 'contact'], lb = document.querySelector('.lb');
function rt() { let h = location.hash.slice(1); if (!PG.includes(h)) h = 'home'; document.querySelectorAll('.pg').forEach(p => p.classList.toggle('on', p.id == 'p-' + h)); document.querySelectorAll('nav .l a').forEach(a => a.classList.toggle('act', a.getAttribute('href') == '#' + h)); document.body.classList.remove('mo'); scrollTo({ top: 0, behavior: 'instant' }) }
addEventListener('hashchange', rt); rt();
document.querySelectorAll('.gt').forEach(g => g.onclick = () => { if (gb) { lb.style.backgroundImage = gb[0]; lb.classList.add('on') } });
function sendQ(e) { e.preventDefault(); const f = e.target, v = n => f.elements[n].value; location.href = 'mailto:sillykevo@yahoo.com?subject=' + encodeURIComponent('Quote request: ' + v('ev')) + '&body=' + encodeURIComponent('Name: ' + v('nm') + '\nEmail: ' + v('em') + '\nPhone: ' + v('ph') + '\nEvent: ' + v('ev') + '\nDate: ' + v('dt') + '\n\n' + v('ms')) }
document.querySelectorAll('.card').forEach(c => { c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 10}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 10}deg) translateY(-6px)` }); c.addEventListener('pointerleave', () => c.style.transform = '') });
