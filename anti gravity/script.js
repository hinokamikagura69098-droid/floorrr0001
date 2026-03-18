document.addEventListener('DOMContentLoaded', () => {
    // Horizontal scroll for projects
    const scrollContainer = document.querySelector('.scroll-container');

    if (scrollContainer) {
        scrollContainer.addEventListener('wheel', (evt) => {
            // Only capture vertical wheel scroll and translate to horizontal
            if (evt.deltaY !== 0) {
                evt.preventDefault();
                scrollContainer.scrollLeft += evt.deltaY * 1.5;
            }
        });
    }

    // Cursor hover glow effect for service cards
    const cards = document.querySelectorAll('.service-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const glow = card.querySelector('.hover-glow');
            if(glow) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left - 100; // 100 is half the width/height of glow
                const y = e.clientY - rect.top - 100;
                glow.style.transform = `translate(${x}px, ${y}px)`;
            }
        });
    });
});
