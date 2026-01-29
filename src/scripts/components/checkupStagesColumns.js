let checkupStagesResizeBound = false;

export function checkupStagesColumns() {
    const container = document.querySelector('.checkup-stages__content');
    if (!container) return;

    const BREAKPOINT = 992;

    function update() {
        const isDesktop = window.innerWidth >= BREAKPOINT;
        const columns = container.querySelectorAll('.checkup-stages__column');

        if (!isDesktop) {
            if (columns.length) {
                columns.forEach(col => {
                    while (col.firstChild) {
                        container.appendChild(col.firstChild);
                    }
                    col.remove();
                });
            }
            return;
        }

        if (columns.length) return;

        const cards = Array.from(container.children).filter(el =>
            el.classList.contains('checkup-stages__card')
        );

        const leftColumn = document.createElement('div');
        leftColumn.className = 'checkup-stages__column checkup-stages__column-left';

        const rightColumn = document.createElement('div');
        rightColumn.className = 'checkup-stages__column checkup-stages__column-right';

        cards.forEach((card, index) => {
            if ((index + 1) % 2 !== 0) {
                leftColumn.appendChild(card);
            } else {
                rightColumn.appendChild(card);
            }
        });

        container.appendChild(leftColumn);
        container.appendChild(rightColumn);
    }

    update();

    if (!checkupStagesResizeBound) {
        window.addEventListener('resize', update);
        checkupStagesResizeBound = true;
    }
}
