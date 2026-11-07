const form = document.querySelector('#battle-form');
const first = document.querySelector('#first');
const second = document.querySelector('#second');
const message = document.querySelector('#message');
const log = document.querySelector('#log');
const count = document.querySelector('#count');
const clear = document.querySelector('#clear');

function updateCount() {
    const n = log.children.length;
    count.textContent = `${n} ${n === 1 ? 'battle' : 'battles'}`;
};

async function getPokemon(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`
    );
    if (!response.ok) {
        message.textContent = `Could not find ${name}. Try another character.`
        return null;
    }
    return await response.json();

}
function total(data) {
  return data.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
}
function addBattle(a,b) {
    const aTotal = total(a);
    const bTotal = total(b);
    const battle = document.createElement('article');
    battle.className = 'battle';
    const result = document.createElement('h2');
    result.textContent = aTotal === bTotal ? "It's a tie!!" :
        `${aTotal > bTotal ? a.name : b.name} wins!!`;
    battle.appendChild(result);
    const fighters = document.createElement('div');
    fighters.className = 'fighters';
    for (const data of [a,b]) {
        const box = document.createElement('div');
        box.className = 'fighter';
        const picture = document.createElement('img');
        picture.setAttribute('src', data.sprites.front_default);
        picture.setAttribute('alt', data.name + ' front sprite');
        const name = document.createElement('h3');
        name.textContent = data.name;
        if ((data === a && aTotal > bTotal) || (data === b && bTotal > aTotal)) {
            name.style.color = 'green';
        }
        const types = document.createElement('p');
        types.textContent = 'Types: ' + data.types.map(item => item.type.name).join(', ');
        const stats = document.createElement('p');
        stats.textContent = 'Total Stats: ' + total(data);
        box.appendChild(picture);
        box.appendChild(name);
        box.appendChild(types);
        box.appendChild(stats);
        fighters.appendChild(box);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
  remove.textContent = 'Remove';
  remove.addEventListener('click', () => {
    battle.remove();
    updateCount();
  });
  battle.append(fighters, remove);
  log.appendChild(battle);
  updateCount();
}
 
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const aName = first.value.trim().toLowerCase();
  const bName = second.value.trim().toLowerCase();
  if (!aName || !bName) {
    message.textContent = 'Enter two Pokemon names. Spaces do not count.';
    return;
  }
  if (aName === bName) {
    message.textContent = 'Choose two different Pokemon names.';
    return;
  }
  first.value = '';
  second.value = '';
  message.textContent = '';
  try {
    const [a, b] = await Promise.all([
      getPokemon(aName), getPokemon(bName)
    ]);
    if (!a || !b) return;
    addBattle(a, b);
    message.textContent = '';
  } catch (error) {
    message.textContent = "PokeAPI couldn't be reached. Try again.";
    console.error(error);
  }
});
 
clear.addEventListener('click', () => {
  log.replaceChildren();
  message.textContent = '';
  updateCount();
});
