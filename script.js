// Toggle Dark Mode
const toggle = document.getElementById('darkModeToggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        toggle.textContent = '☀️ Light Mode';
    } else {
        toggle.textContent = '🌙 Dark Mode';
    }
});

// Validasi Form
document.getElementById('contactForm').addEventListener('submit', function(event) {
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    if (nama === '' || email === '' || pesan === '') {
        alert('Semua kolom wajib diisi!');
        event.preventDefault();
    } else {
        alert(`Terima kasih, ${nama}! Pesan kamu sudah terkirim.`);
    }
});
