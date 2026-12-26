// Idioma: ?lang= na URL, depois a escolha salva (a mesma da página inicial), depois o navegador.
const raiz = document.documentElement;
const META = JSON.parse(document.getElementById('meta-idiomas').textContent);
const L = (pt, en) => (raiz.lang === 'en' ? en : pt);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const nf = (v, d = 0) => v.toLocaleString(raiz.lang === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const redesenhar = [];
function aplicarIdioma(id) {
  raiz.lang = id === 'en' ? 'en' : 'pt-BR';
  document.title = META[id].titulo;
  $('meta[name="description"]').content = META[id].descricao;
  for (const b of $$('.idiomas button')) b.setAttribute('aria-pressed', String(b.dataset.lang === id));
  for (const el of $$('[data-en]')) {
    const attr = el.dataset.attr || 'alt';
    if (el.dataset.pt === undefined) el.dataset.pt = el.getAttribute(attr);
    el.setAttribute(attr, id === 'en' ? el.dataset.en : el.dataset.pt);
  }
  redesenhar.forEach((f) => f());
}
let salvo = null;
try { salvo = localStorage.getItem('idioma'); } catch (e) { /* armazenamento bloqueado */ }
const daUrl = new URLSearchParams(location.search).get('lang');
const inicial = [daUrl, salvo].find((x) => x === 'pt' || x === 'en') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
for (const b of $$('.idiomas button')) b.addEventListener('click', () => {
  aplicarIdioma(b.dataset.lang);
  try { localStorage.setItem('idioma', b.dataset.lang); } catch (e) { /* ignora */ }
  const u = new URL(location.href);
  if (u.searchParams.has('lang')) { u.searchParams.set('lang', b.dataset.lang); history.replaceState(null, '', u); }
});
const pouco = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Caso fictício: artigo de 2014, retratado em 2018, citado por seis trabalhos.
const CITA = [
  { ano: 2015, y: 0.21, tipo: 'antes', g: -4 }, { ano: 2017, y: 0.77, tipo: 'antes', g: 3 },
  { ano: 2019, y: 0.24, tipo: 'reconhece', g: 2 }, { ano: 2020, y: 0.78, tipo: 'usa', g: -3 },
  { ano: 2021, y: 0.42, tipo: 'reconhece', g: 4 }, { ano: 2022, y: 0.66, tipo: 'semtexto', g: -2 },
];
const FALA = {
  antes: ['citou antes', 'cited before'], reconhece: ['reconhece a retratação', 'acknowledges it'],
  usa: ['usa o resultado', 'uses the result'], semtexto: ['sem texto aberto', 'no open text'],
};
const POR_EXTENSO = [[], ['Um trabalho o citou', 'One work has cited it'], ['Dois trabalhos o citaram', 'Two works have cited it']];
// Folha de papel com as bordas rasgadas, sempre iguais para a mesma semente.
function papel(w, h, semente) {
  let n = semente * 9301 + 49297; const r = () => ((n = (n * 233280 + 49297) % 139968) / 139968 - 0.5) * 3.2;
  const p = []; const k = 7;
  for (let i = 0; i <= w; i += k) p.push([i - w / 2, -h / 2 + r() * 0.35]);
  for (let i = 0; i <= h; i += k) p.push([w / 2 + r(), i - h / 2]);
  for (let i = w; i >= 0; i -= k) p.push([i - w / 2, h / 2 + r()]);
  for (let i = h; i >= 0; i -= k) p.push([-w / 2 + r() * 0.35, i - h / 2]);
  return 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
}
function folha(x, y, w, h, giro, cor, semente, dentro = '') {
  const linhas = []; for (let l = -h / 2 + h * 0.3; l < h / 2 - 5; l += h * 0.13) linhas.push(`M${-w * 0.34} ${l}h${w * (0.45 + ((semente * 7 + linhas.length * 5) % 4) * 0.075)}`);
  return `<g transform="translate(${x} ${y}) rotate(${giro})"><path d="${papel(w, h, semente)}" transform="translate(3 4)" fill="#0e1f63" opacity=".55"/><path d="${papel(w, h, semente)}" fill="${cor}"/><path d="M${-w * 0.34} ${-h / 2 + h * 0.16}h${w * 0.5}" stroke="#1b1815" stroke-width="${h * 0.055}"/><path d="${linhas.join('')}" stroke="#1b1815" stroke-width="1.4" opacity=".6"/>${dentro}</g>`;
}
// No celular o desenho é refeito numa caixa menor, para o texto não encolher junto.
const estreito = matchMedia('(max-width:560px)');
function desenhar() {
  const m = estreito.matches, W = m ? 350 : 1100, H = m ? 350 : 470, x0 = m ? 34 : 74, passo = m ? 29.2 : 96.6;
  const base = H - 38, X = (a) => x0 + (a - 2014) * passo;
  $('#fio').setAttribute('viewBox', `0 0 ${W} ${H}`);
  const ano = +$('#ano').value; $('#ano-v').textContent = ano;
  const v = CITA.filter((c) => c.ano <= ano), ret = ano >= 2018, ultimo = v[v.length - 1], meio = base * 0.52;
  const w = m ? 32 : 62, h = m ? 42 : 80, ow = m ? 58 : 118, oh = m ? 78 : 156;
  let s = `<path d="M${X(2014)} ${base}H${X(2024)}" stroke="#fbf5e6" stroke-width="1.5"/>`, rot = '', fios = '';
  for (let a = 2014; a <= 2024; a++) s += `<path d="M${X(a)} ${base}v${a === ano ? -14 : -7}" stroke="#fbf5e6" stroke-width="1.5"/>` + (a % 2 === 0 ? `<text class="ano" x="${X(a)}" y="${H - 8}" text-anchor="middle" opacity="${a <= ano ? 1 : 0.75}">${a}</text>` : '');
  if (ret) s += `<path d="M${X(2018)} ${m ? 28 : 42}V${base}" stroke="#f0a626" stroke-width="2.5" stroke-dasharray="3 7"/><text x="${X(2018)}" y="${m ? 16 : 26}" text-anchor="middle">${L('retratação publicada', 'retraction published')}</text>`;
  for (const [i, c] of v.entries()) {
    const x = X(c.ano), y = (!m && c.tipo === 'semtexto' ? 0.59 : c.y) * base + (m ? 6 : 0), forte = c.tipo === 'usa', q = x0 + (x - x0) * 0.5;
    fios += `<path d="M${x0 + ow * 0.3} ${meio}C${q} ${meio} ${q} ${y} ${x - w * 0.3} ${y}" fill="none" stroke="${forte ? '#ff6a4d' : '#fbf5e6'}" stroke-width="${forte ? 5 : 2}" ${c.tipo === 'semtexto' ? 'stroke-dasharray="3 7"' : ''}/>`;
    const marca = c.tipo === 'reconhece' ? `<path d="M${-w * 0.2} ${h * 0.12}l${w * 0.16} ${h * 0.14}l${w * 0.34} ${-h * 0.34}" fill="none" stroke="#2448c7" stroke-width="${m ? 4 : 6}"/>` : c.tipo === 'semtexto' ? `<text class="ano" text-anchor="middle" y="${h * 0.3}" style="fill:#1b1815;font-size:${h * 0.62}px">?</text>` : forte ? `<path d="M${-w * 0.36} ${h * 0.02}h${w * 0.7}M${-w * 0.36} ${h * 0.16}h${w * 0.6}" stroke="#e5402a" stroke-width="${m ? 4 : 7}" opacity=".85"/>` : '';
    rot += folha(x, y, w, h, c.g, forte ? '#f0a626' : '#f6eedd', i + 3, marca);
    const fala = L(...FALA[c.tipo]);
    if (m) { if (c === ultimo || forte) rot += `<text x="${Math.min(Math.max(x, 52), 262) + (forte ? 10 : 0)}" y="${forte || c.y > 0.7 || c.ano === 2021 ? y + h / 2 + 16 : y - h / 2 - 8}" text-anchor="middle">${fala}</text>`; }
    else if (c.tipo !== 'antes' || !ret) rot += `<text x="${x + w / 2 + 10}" y="${y + 5}">${fala}</text>`;
  }
  const t1 = L('RETRATADO', 'RETRACTED'), cs = m ? 11.5 : 21, cw = cs * 6.9;
  const car = ret ? `<g transform="rotate(-14)"><rect x="${-cw / 2}" y="${-cs * 0.9}" width="${cw}" height="${cs * 1.75}" fill="#f6eedd" fill-opacity=".72" stroke="#e5402a" stroke-width="${m ? 2 : 3.5}"/><text class="car" text-anchor="middle" y="${cs * 0.3}" style="font-size:${cs}px">${t1}</text></g>` : '';
  $('#fio-g').innerHTML = s + fios + folha(x0, meio, ow, oh, -2, '#f6eedd', 2, car) + rot;
  const dep = v.filter((c) => c.ano > 2018), usa = dep.some((c) => c.tipo === 'usa'), sem = dep.some((c) => c.tipo === 'semtexto');
  let t;
  if (!ret) t = L('Até aqui, o artigo vale. ', 'So far, the paper stands. ') + (v.length ? L(...POR_EXTENSO[v.length]) + L(', e não há nada para revisar.', ', and there is nothing to review.') : L('Ninguém o citou ainda.', 'Nobody has cited it yet.'));
  else if (!dep.length) t = L('O artigo é retratado. Dois trabalhos já o tinham citado, e ninguém avisou os autores.', 'The paper is retracted. Two works had already cited it, and nobody told their authors.');
  else if (!usa) t = L('Um trabalho novo cita o artigo e reconhece a retratação. Nada a fazer.', 'A new work cites the paper and acknowledges the retraction. Nothing to do.');
  else t = L('Um trabalho cita o artigo como se ele ainda valesse. Esse vai para a fila de revisão.', 'One work cites the paper as if it still stood. That one goes to the review queue.') + (sem ? L(' Outro não tem texto aberto, e a página vai dizer que não sabe.', ' Another has no open text, and the page will say it does not know.') : '');
  $('#ver').textContent = t; $('#fio-t').textContent = t;
}
$('#ano').addEventListener('input', desenhar);
estreito.addEventListener('change', desenhar);
redesenhar.push(desenhar);

aplicarIdioma(inicial);
