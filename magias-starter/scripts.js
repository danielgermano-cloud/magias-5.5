// Minimal starter: loads local YAML-like data (pre-parsed here as JS objects for simplicity).
// In a real project you'd fetch YAML/JSON files from /data/spells/*.yml and parse them.
const spells = [
  {
    id: "fireball",
    nome: "Bola de Fogo",
    nome_en: "Fireball",
    nivel: 3,
    escola: "Evocação",
    conjuradores: ["Mago","Feiticeiro"],
    tempo_conjuracao: "1 ação",
    alcance: "150 pés (45 m)",
    componentes: "V, S, M (uma pequena bola de guano e enxofre)",
    duracao: "Instantânea",
    concentracao: false,
    ritual: false,
    descricao: "Uma esfera explosiva de fogo que causa 8d6 de dano em uma área de 6 metros de raio. Dano aumenta 1d6 por nível acima do 3º.",
    fonte: "SRD 5.2.1",
    licenca: "CC-BY-4.0",
    language: "br"
  },
  {
    id: "guidance",
    nome: "Orientação",
    nome_en: "Guidance",
    nivel: 0,
    escola: "Encantamento",
    conjuradores: ["Clérigo","Druida"],
    tempo_conjuracao: "1 ação",
    alcance: "Toque",
    componentes: "V, S",
    duracao: "Concentração, até 1 minuto",
    concentracao: true,
    ritual: false,
    descricao: "Concede +1d4 a uma única rolagem de habilidade feita por um alvo tocado durante a duração.",
    fonte: "SRD 5.2.1",
    licenca: "CC-BY-4.0",
    language: "en"
  }
];

// Setup Fuse.js
const options = {
  keys: ["nome","nome_en","descricao","conjuradores","escola"],
  threshold: 0.4,
  includeMatches: true
};
const fuse = new Fuse(spells, options);

const resultsEl = document.getElementById('results');
const searchEl = document.getElementById('search');
const levelFilter = document.getElementById('levelFilter');

function render(list){
  resultsEl.innerHTML = '';
  if(list.length === 0){
    resultsEl.innerHTML = '<p>Nenhuma magia encontrada.</p>';
    return;
  }
  for(const s of list){
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<h3>${s.nome} <small>(${s.nome_en||''})</small></h3>
      <div>${s.descricao}</div>
      <div class="badges">
        <span class="badge">Nível ${s.nivel}</span>
        <span class="badge">${s.escola}</span>
        <span class="badge">${s.conjuradores.join(', ')}</span>
      </div>`;
    resultsEl.appendChild(div);
  }
}

function applyFiltersAndSearch(){
  const q = searchEl.value.trim();
  const lvl = levelFilter.value;
  let list = spells.slice();
  if(q){
    const res = fuse.search(q);
    list = res.map(r => r.item);
  }
  if(lvl !== ''){
    list = list.filter(s => String(s.nivel) === String(lvl));
  }
  render(list);
}

searchEl.addEventListener('input', applyFiltersAndSearch);
levelFilter.addEventListener('change', applyFiltersAndSearch);

// initial render
render(spells);
