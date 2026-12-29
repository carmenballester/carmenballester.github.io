// Splits the list of doodles into rows that loop from right to left.
// Rows stop under the mouse or keyboard focus, and can be dragged.

const settings = {
    rows: 3,
    size: 150,  // maximum row height in px (smaller on phones and short windows, see style.css)
    speed: 40,  // px per second
    gap: 40,    // px between doodles
};

const ROW_SPEEDS = [1, 0.7, 1.25, 0.85, 1.1];  // so that rows don't move in sync
const TILTS = [-2, 1, -1, 2, 0, 1.5, -1.5];    // degrees
const DRAG_THRESHOLD = 6;                      // px before a press becomes a drag

// Without JavaScript the page shows a plain wrapped list; here it is swapped for the rows
const list = document.getElementById('doodles');
const items = [...list.children];
const container = document.createElement('div');
container.className = 'doodles moving';
list.replaceWith(container);

const pauseButton = document.getElementById('pause');
items.forEach((item, i) => {
    if (!item.style.getPropertyValue('--tilt')) {
        item.style.setProperty('--tilt', TILTS[i % TILTS.length] + 'deg');
    }
});

let rows = [];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
let pausedByUser = false;

function createRow(rowItems, index) {
    const el = document.createElement('div');
    el.className = 'row';
    const track = document.createElement('ul');
    track.className = 'track';
    track.append(...rowItems);
    el.append(track);

    const row = {
        el, track, items: rowItems, factor: ROW_SPEEDS[index % ROW_SPEEDS.length],
        x: 0, velocity: 0, loop: 1, hover: false, focus: false, drag: null, dragged: false,
    };

    el.addEventListener('pointerenter', (e) => { row.hover = e.pointerType === 'mouse'; });
    el.addEventListener('pointerleave', () => { row.hover = false; });

    el.addEventListener('focusin', (e) => {
        if (!e.target.matches(':focus-visible')) return;
        row.focus = true;
        el.scrollLeft = 0;  // focusing may scroll the row natively, on top of the transform
        // Bring the focused doodle into view
        const item = e.target.closest('li');
        row.x = item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2;
    });
    el.addEventListener('focusout', () => { row.focus = false; });

    el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        row.drag = { id: e.pointerId, startX: e.clientX, startOffset: row.x };
        row.dragged = false;
    });
    el.addEventListener('pointermove', (e) => {
        if (!row.drag || e.pointerId !== row.drag.id) return;
        const dx = e.clientX - row.drag.startX;
        if (!row.dragged && Math.abs(dx) > DRAG_THRESHOLD) {
            row.dragged = true;
            el.setPointerCapture(e.pointerId);
        }
        if (row.dragged) row.x = row.drag.startOffset - dx;
    });
    const endDrag = () => { row.drag = null; };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('pointerleave', () => { if (!row.dragged) endDrag(); });
    el.addEventListener('dragstart', (e) => e.preventDefault());
    // Dragging must not open the link under the pointer
    el.addEventListener('click', (e) => {
        if (row.dragged) e.preventDefault();
        row.dragged = false;
    }, true);

    return row;
}

// Repeats the doodles of a row until they cover the screen plus one full loop.
function fillRow(row) {
    row.track.replaceChildren(...row.items);
    const addCopy = () => row.items.forEach((item) => {
        const copy = item.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.querySelector('a').tabIndex = -1;
        row.track.append(copy);
    });
    addCopy();
    row.loop = row.track.children[row.items.length].offsetLeft - row.items[0].offsetLeft;
    const copies = Math.ceil((row.el.clientWidth + settings.gap) / row.loop);
    for (let i = 1; i < copies; i++) addCopy();
}

function applySettings() {
    container.style.setProperty('--max-size', settings.size + 'px');
    container.style.setProperty('--gap', settings.gap + 'px');
    if (rows.length !== settings.rows) {
        // Deal the doodles like cards, so that every row mixes topics
        const hands = Array.from({ length: settings.rows }, () => []);
        items.forEach((item, i) => hands[i % settings.rows].push(item));
        rows = hands.map(createRow);
        container.replaceChildren(...rows.map((row) => row.el));
    }
    rows.forEach(fillRow);
}

let last = performance.now();
function animate(now) {
    const dt = Math.min(Math.max(now - last, 0) / 1000, 0.1);
    last = now;
    for (const row of rows) {
        const stopped = paused || row.hover || row.focus || row.drag;
        const target = stopped ? 0 : settings.speed * row.factor;
        row.velocity += (target - row.velocity) * Math.min(1, dt * 6);
        if (!row.drag && !row.focus) row.x += row.velocity * dt;
        const x = ((row.x % row.loop) + row.loop) % row.loop;
        row.track.style.transform = `translateX(${-x}px)`;
    }
    requestAnimationFrame(animate);
}

function updatePauseButton() {
    pauseButton.classList.toggle('paused', paused);
    pauseButton.setAttribute('aria-label', paused ? translate('play', 'Play') : translate('pause', 'Pause'));
}
pauseButton.addEventListener('click', () => {
    paused = !paused;
    pausedByUser = paused;
    updatePauseButton();
});

// Follows the system setting while the page is open; a manual pause stays
reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches || pausedByUser;
    if (reducedMotion.matches) rows.forEach((row) => { row.velocity = 0; });
    updatePauseButton();
});

document.addEventListener('language', updatePauseButton);
updatePauseButton();
pauseButton.hidden = false;

window.addEventListener('resize', () => rows.forEach(fillRow));
applySettings();
requestAnimationFrame(animate);
