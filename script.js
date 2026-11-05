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
}