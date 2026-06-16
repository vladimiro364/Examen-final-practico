// Función para el submenú de Software
function toggleSoftwareMenu(event) {
    event.preventDefault();
    const submenu = event.target.nextElementSibling;
    submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
}

// Cerrar submenú al hacer clic fuera
document.addEventListener('click', function(event) {
    const dropdowns = document.querySelectorAll('.submenu');
    dropdowns.forEach(function(dropdown) {
        if (!dropdown.parentElement.contains(event.target)) {
            dropdown.style.display = 'none';
        }
    });
});

// Si se hace clic en una opción del submenú, cerrar el submenú
const submenuLinks = document.querySelectorAll('.submenu a');
submenuLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        const submenu = this.closest('.submenu');
        if (submenu) {
            submenu.style.display = 'none';
        }
    });
});