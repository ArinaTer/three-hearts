export function tabs() {
    document.querySelectorAll('.tabs').forEach(tabsContainer => {
        const controls = tabsContainer.querySelectorAll('.tabs__control');
        const contents = tabsContainer.querySelectorAll('.tabs__content');

        controls.forEach(control => {
            control.addEventListener('click', () => {
                const target = control.dataset.tab;

                if (!target) return;

                controls.forEach(c =>
                    c.classList.remove('tabs__control--active')
                );
                contents.forEach(c =>
                    c.classList.remove('tabs__content--active')
                );

                control.classList.add('tabs__control--active');
                const targetContent = tabsContainer.querySelector(`[data-content="${target}"]`);
                if (targetContent) {
                    targetContent.classList.add('tabs__content--active');
                }
            });
        });
    });
}
