export function accordion() {
    document.querySelectorAll('.accordion').forEach(accordionContainer => {
        const headers = accordionContainer.querySelectorAll('.accordion__header');
        const items = accordionContainer.querySelectorAll('.accordion__item');

        headers.forEach(button => {
            button.addEventListener('click', () => {
                const parentItem = button.closest('.accordion__item');
                if (!parentItem) return;

                const isActive = parentItem.classList.contains('_active');

                if (isActive) {
                    parentItem.classList.remove('_active');
                } else {
                    parentItem.classList.add('_active');
                }
            });
        });
    });
}
