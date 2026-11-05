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
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`
    );
    if (!response.ok) {
        message.textContent = 'Could not find ${name}.  Try another character.';
        return null;
    }
    return await response.json();

}

function addBattle(a,b) {
    const aTotal = total(a);
    const bTotal = total(b);
    const battle = document.createElement('article');
    battle.class = 'battle';
    const result = document.createElement('h2');
    result.textContent = aTotal === bTotal ? "It's a tie!!" :
