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
  { ano: 2015, y: 0.21, tipo: 'antes' }, { ano: 2017, y: 0.77, tipo: 'antes' },
  { ano: 2019, y: 0.22, tipo: 'reconhece' }, { ano: 2020, y: 0.75, tipo: 'usa' },
  { ano: 2021, y: 0.36, tipo: 'reconhece' }, { ano: 2022, y: 0.62, tipo: 'semtexto' },
];
const FALA = {
  antes: ['citou antes', 'cited before'], reconhece: ['reconhece a retratação', 'acknowledges it'],
  usa: ['usa o resultado', 'uses the result'], semtexto: ['sem texto aberto', 'no open text'],
};
const POR_EXTENSO = [[], ['Um trabalho o citou', 'One work has cited it'], ['Dois trabalhos o citaram', 'Two works have cited it']];
// No celular o desenho é refeito numa caixa menor, para o texto não encolher junto.
const estreito = matchMedia('(max-width:560px)');
function desenhar() {
  const m = estreito.matches, W = m ? 350 : 1100, H = m ? 318 : 430, x0 = m ? 24 : 60, passo = m ? 30.2 : 98;
  const base = H - 38, r = m ? 9 : 13, X = (a) => x0 + (a - 2014) * passo;
  $('#fio').setAttribute('viewBox', `0 0 ${W} ${H}`);
  const ano = +$('#ano').value; $('#ano-v').textContent = ano;
  const v = CITA.filter((c) => c.ano <= ano), ret = ano >= 2018, ultimo = v[v.length - 1], meio = base * 0.535;
  let s = `<path d="M${x0} ${base}H${X(2024)}" stroke="#f6ead3" stroke-width="1.5"/>`, rot = '';
  for (let a = 2014; a <= 2024; a++) s += `<path d="M${X(a)} ${base}v${a === ano ? -14 : -7}" stroke="#f6ead3" stroke-width="1.5"/>` + (a % 2 === 0 ? `<text class="ano" x="${X(a)}" y="${H - 8}" text-anchor="middle" opacity="${a <= ano ? 1 : 0.72}">${a}</text>` : '');
  if (ret) s += `<path d="M${X(2018)} ${m ? 30 : 54}V${base}" stroke="#f6ead3" stroke-width="2" stroke-dasharray="2 6"/><text x="${X(2018)}" y="${m ? 18 : 38}" text-anchor="middle">${L('retratação publicada', 'retraction published')}</text>`;
  for (const c of v) {
    const x = X(c.ano), y = c.y * base + (m ? 6 : 0), forte = c.tipo === 'usa', h = x0 + (x - x0) * 0.5;
    s += `<path d="M${x0} ${meio}C${h} ${meio} ${h} ${y} ${x - r} ${y}" fill="none" stroke="${forte ? '#ffcf8a' : '#f6ead3'}" stroke-width="${forte ? 4 : 1.8}" ${c.tipo === 'semtexto' ? 'stroke-dasharray="3 7"' : ''} opacity="${forte ? 1 : 0.75}"/>`;
    s += `<rect x="${x - r}" y="${y - r * 1.3}" width="${r * 2}" height="${r * 2.6}" fill="${forte ? '#ffcf8a' : c.tipo === 'reconhece' ? '#f6ead3' : '#792d38'}" stroke="${forte ? '#ffcf8a' : '#f6ead3'}" stroke-width="2"/>`;
    const fala = L(...FALA[c.tipo]);
    if (m) { if (c === ultimo || forte) rot += `<text x="${Math.min(Math.max(x, 44), 270)}" y="${forte ? y + 32 : y - 20}" text-anchor="middle">${fala}</text>`; }
    else if (c.tipo !== 'antes' || !ret) rot += `<text x="${x + 22}" y="${y + 5}">${fala}</text>`;
  }
  const pw = m ? 15 : 20, ph = m ? 20 : 26;
  s += `<rect x="${x0 - pw}" y="${meio - ph}" width="${pw * 2}" height="${ph * 2}" fill="${ret ? '#291f1c' : '#f6ead3'}" stroke="#f6ead3" stroke-width="2"/>` + (ret ? `<path d="M${x0 - pw + 6} ${meio - ph + 6}L${x0 + pw - 6} ${meio + ph - 6}M${x0 + pw - 6} ${meio - ph + 6}L${x0 - pw + 6} ${meio + ph - 6}" stroke="#f6ead3" stroke-width="2.5"/>` : '');
  $('#fio-g').innerHTML = s + rot;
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
