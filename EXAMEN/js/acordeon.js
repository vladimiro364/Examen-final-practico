// Función para el acordeón
function toggleAccordion(button) {
    const item = button.parentElement;
    const content = item.querySelector('.accordion-content');
    const icon = button.querySelector('.accordion-icon');

    // Cerrar otros items abiertos
    const allItems = document.querySelectorAll('.accordion-item');
    allItems.forEach(otherItem => {
        if (otherItem !== item) {
            const otherContent = otherItem.querySelector('.accordion-content');
            const otherIcon = otherItem.querySelector('.accordion-icon');
            otherContent.style.maxHeight = '0';
            otherIcon.textContent = '+';
        }
    });

    // Toggle el item actual
    if (content.style.maxHeight === '0px' || content.style.maxHeight === '') {
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.textContent = '-';
    } else {
        content.style.maxHeight = '0';
        icon.textContent = '+';
    }
}