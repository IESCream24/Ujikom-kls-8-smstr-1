// Login sederhana di sisi klien (untuk keperluan ujian/demo, bukan keamanan sungguhan).
const USERS = { admin: 'robot123', siswa: 'ujikom2026' };
const SESSION_KEY = 'robopad_user';

const form = document.getElementById('loginForm');
if (form) {
  if (sessionStorage.getItem(SESSION_KEY)) location.replace('dashboard.html');
  const err = document.getElementById('formError');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = form.username.value.trim(), p = form.password.value;
    if (!u || !p) { err.textContent = 'Isi nama pengguna dan kata sandi.'; err.hidden = false; return; }
    if (USERS[u] !== p) { err.textContent = 'Nama pengguna atau kata sandi salah.'; err.hidden = false; form.password.select(); return; }
    sessionStorage.setItem(SESSION_KEY, u);
    location.replace('dashboard.html');
  });
} else {
  const user = sessionStorage.getItem(SESSION_KEY);
  if (!user) location.replace('login.html');           // halaman dashboard hanya untuk yang sudah login
  document.getElementById('userName').textContent = user;
  document.getElementById('btnLogout').addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    location.replace('login.html');
  });
}
