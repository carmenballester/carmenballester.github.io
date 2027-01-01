// Arrows, counter and captions for projects with several videos (projects.html).
// Without it, the videos still slide by swiping or scrolling, and all the captions show.
document.querySelectorAll('.plate').forEach((plate) => {
    const slides = plate.querySelector('.slides');
    const turn = plate.querySelector('.turn');
    const captions = plate.querySelectorAll('figcaption span');
    const total = slides.children.length;
    if (!turn || total < 2) return;

    const [previous, next] = turn.querySelectorAll('button');
    const count = turn.querySelector('.count');
    let current = -1;

    function update() {
        const index = Math.min(total - 1, Math.max(0, Math.round(slides.scrollLeft / slides.clientWidth)));
        if (index === current) return;
        current = index;
        count.textContent = `${index + 1} / ${total}`;
        captions.forEach((caption, i) => caption.classList.toggle('active', i === index));
        // Not "disabled": that would drop the keyboard focus at the last video
        previous.setAttribute('aria-disabled', index === 0);
        next.setAttribute('aria-disabled', index === total - 1);
    }

    const go = (step) => slides.scrollTo({ left: (current + step) * slides.clientWidth });
    previous.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    slides.addEventListener('scroll', update, { passive: true });

    plate.classList.add('turns');
    turn.hidden = false;
    update();
});
