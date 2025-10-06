/* ========= Eliabricot — app.js (poèmes + likes + pluie + volume) ========= */

/* 1) TES POÈMES */
const POEMS = [
  {
    id: "amant-03",
    title: "L'amant de l'ombre",
    date: "2025-10-06",
    tags: ["amour", "rêve", "mémoire"],
    size: "md",
    body: `Quand la lumière s’invite au bord de ma mémoire,
Et que le vent s’apaise au détours de mes pas,
Le rêve me caresse, et soudain me déchire,
D’un feu léger, d’un nom que je ne connais pas.

Il est là mais son monde est de verre,
Ses mots sont un écho qui traversent l’écran,
Je tends mes bras tremblants, perdus, abandonnés,
Dans ce ciel suspendu qu’aucun pas ne libère.

Sa voix me fait frissonner, douce comme l’aurore,
Son rire fend le jour d’une clarté aguichante,
Mon cœur retient son pas, doux et incapable,
Craignant d’aimer encore celui que rien n’ignore.

— Yumeno`
  },
  {
    id: "maladie-04",
    title: "Maladie du rêve",
    date: "2025-10-06",
    tags: ["rêve", "nuit"],
    size: "sm",
    body: `je rêve,
je rêve trop,
mes songes me mangent tout entier,
je crois que je suis malade.

— Yumeno`
  }
];

/* 2) BOOTSTRAP */
const app = document.getElementById('app');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Fond depuis l’attribut du <body> */
(function applyBackground() {
  const bgAttr = document.body.getAttribute('data-background');
  if (bgAttr) document.documentElement.style.setProperty('--bg-image', `url('${bgAttr}')`);
})();

/* 3) LOCALSTORAGE */
const LS_VOTES_KEY = 'eliabricot_poem_votes';
const LS_COUNTS_KEY = 'eliabricot_poem_counts';
const votes  = loadJSON(LS_VOTES_KEY, {});           // { [id]: 'like' | 'dislike' }
const counts = loadJSON(LS_COUNTS_KEY, {});          // { [id]: {likes, dislikes} }
for (const p of POEMS) if (!counts[p.id]) counts[p.id] = { likes: 0, dislikes: 0 };

function loadJSON(k, fb) { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } }
function saveJSON(k, v)   { localStorage.setItem(k, JSON.stringify(v)); }

/* 4) RENDER DES POÈMES */
function renderPoemCard(poem) {
  const card = document.createElement('article');
  card.className = 'poem-card ' + (poem.size || 'md');
  card.innerHTML = `
    <h2 class="poem-title">${escapeHtml(poem.title)}</h2>
    <div class="poem-meta">${formatDate(poem.date)} · ${poem.tags.map(t => `#${escapeHtml(t)}`).join(' ')}</div>
    <div class="poem-body">${escapeHtml(poem.body)}</div>
    <div class="actions">
      <div class="vote-group">
        <button class="icon like" data-id="${poem.id}"><span>♡</span><span class="counter" data-like-count="${poem.id}">${counts[poem.id].likes}</span></button>
        <button class="icon dislike" data-id="${poem.id}"><span>✕</span><span class="counter" data-dislike-count="${poem.id}">${counts[poem.id].dislikes}</span></button>
      </div>
      <div class="util">
        <button class="icon copy" data-copy="${poem.id}" aria-label="Copier le poème"><span>✦</span><span>copier</span></button>
      </div>
    </div>
  `;

  const likeBtn = card.querySelector('.like');
  const dislikeBtn = card.querySelector('.dislike');
  const myVote = votes[poem.id];
  if (myVote === 'like') likeBtn.classList.add('active');
  if (myVote === 'dislike') dislikeBtn.classList.add('active');

  likeBtn.addEventListener('click', () => handleVote(poem.id, 'like', likeBtn, dislikeBtn));
  dislikeBtn.addEventListener('click', () => handleVote(poem.id, 'dislike', likeBtn, dislikeBtn));

  card.querySelector('.copy').addEventListener('click', async () => {
    const text = `${poem.title}\n${poem.body}\n— ${formatDate(poem.date)}`;
    try { await navigator.clipboard.writeText(text); toast('Poème copié !'); }
    catch { toast('Impossible de copier.'); }
  });

  return card;
}

function renderAll() {
  if (!app) return;
  app.innerHTML = '';
  POEMS.forEach(p => app.appendChild(renderPoemCard(p)));
}
renderAll();

/* 5) VOTES */
function handleVote(id, type, likeBtn, dislikeBtn) {
  const current = votes[id];
  if (current === type) {
    votes[id] = undefined;
    if (type === 'like') { counts[id].likes = Math.max(0, counts[id].likes - 1); likeBtn.classList.remove('active'); }
    else { counts[id].dislikes = Math.max(0, counts[id].dislikes - 1); dislikeBtn.classList.remove('active'); }
  } else {
    if (current === 'like') { counts[id].likes = Math.max(0, counts[id].likes - 1); likeBtn.classList.remove('active'); }
    if (current === 'dislike') { counts[id].dislikes = Math.max(0, counts[id].dislikes - 1); dislikeBtn.classList.remove('active'); }
    votes[id] = type;
    if (type === 'like') { counts[id].likes += 1; likeBtn.classList.add('active'); dislikeBtn.classList.remove('active'); }
    else { counts[id].dislikes += 1; dislikeBtn.classList.add('active'); likeBtn.classList.remove('active'); }
  }
  const likeEl = document.querySelector(`[data-like-count="${id}"]`);
  const dislikeEl = document.querySelector(`[data-dislike-count="${id}"]`);
  if (likeEl) likeEl.textContent = counts[id].likes;
  if (dislikeEl) dislikeEl.textContent = counts[id].dislikes;
  saveJSON(LS_VOTES_KEY, votes);
  saveJSON(LS_COUNTS_KEY, counts);
}

/* 6) OUTILS */
function formatDate(iso) {
  try { return new Date(iso).toLocaleDateString('fr-FR',{year:'numeric',month:'long',day:'numeric'}); }
  catch { return iso; }
}
function escapeHtml(str) {
  return String(str)
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#039;').replaceAll('\n','<br>');
}
let toastTimer;
function toast(msg){
  let el=document.getElementById('toast');
  if(!el){ el=document.createElement('div'); el.id='toast';
    Object.assign(el.style,{position:'fixed',left:'50%',bottom:'24px',transform:'translateX(-50%)',
    background:'rgba(0,0,0,.7)',color:'#fff',padding:'10px 14px',borderRadius:'10px',
    fontSize:'14px',zIndex:9999,boxShadow:'0 6px 24px rgba(0,0,0,.3)'}); document.body.appendChild(el);}
  el.textContent=msg; el.style.opacity='1'; clearTimeout(toastTimer); toastTimer=setTimeout(()=>{el.style.opacity='0';},1400);
}

// ========== 🌧️ PLUIE + SLIDER (fixe) ==========
const rainBtn = document.getElementById('rainToggle');
const rainAudio = document.getElementById('bgRain');
const rainRange = document.getElementById('rainRange');

if (rainBtn && rainAudio) {
  // volume par défaut
  let savedVol = localStorage.getItem('rainVol');
  rainAudio.volume = savedVol ? parseFloat(savedVol) : 0.3;
  if (rainRange) rainRange.value = rainAudio.volume;

  // on/off pluie
  rainBtn.addEventListener('click', async () => {
    if (rainAudio.paused) {
      try {
        await rainAudio.play();
        rainBtn.textContent = '🏮 pluie (on)';
      } catch (err) {
        console.warn("Lecture bloquée par le navigateur :", err);
      }
    } else {
      rainAudio.pause();
      rainBtn.textContent = '🏮 pluie';
    }
  });

  // changement du volume avec le slider
  if (rainRange) {
    rainRange.addEventListener('input', () => {
      rainAudio.volume = parseFloat(rainRange.value);
      localStorage.setItem('rainVol', rainAudio.volume);
    });
  }
}
