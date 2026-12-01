// RoboPad – Web Bluetooth controller (Nordic UART Service, cocok untuk micro:bit/MakeCode & ESP32)
const UART_SERVICE = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const UART_RX      = '6e400002-b5a3-f393-e0a9-e50e24dcca9e'; // web -> robot (write)

const COMMANDS = {
  forward:  { code: 'F', label: 'Maju' },
  backward: { code: 'B', label: 'Mundur' },
  left:     { code: 'L', label: 'Kiri' },
  right:    { code: 'R', label: 'Kanan' },
  stop:     { code: 'S', label: 'Stop' },
};
const KEYMAP = { ArrowUp:'forward', w:'forward', ArrowDown:'backward', s:'backward',
                 ArrowLeft:'left', a:'left', ArrowRight:'right', d:'right', ' ':'stop' };

const $ = (id) => document.getElementById(id);
const dot = $('dot'), statusText = $('statusText'), deviceName = $('deviceName');
const btnConnect = $('btnConnect'), btnDisconnect = $('btnDisconnect');
const alertBox = $('alert'), lastCmd = $('lastCmd'), logEl = $('log'), holdMode = $('holdMode');
const moveKeys = document.querySelectorAll('.key:not(.stop)');

let device = null, rx = null, busy = false, lastSent = { code: '', t: 0 };

function log(msg, isErr = false) {
  const li = document.createElement('li');
  li.textContent = `${new Date().toLocaleTimeString('id-ID')}  ${msg}`;
  if (isErr) li.className = 'err';
  logEl.prepend(li);
  while (logEl.children.length > 30) logEl.lastChild.remove();
}
function showAlert(msg) { alertBox.textContent = msg; alertBox.hidden = !msg; }

function setUI(state, name = 'Tidak ada perangkat') {
  const on = state === 'on';
  dot.className = 'dot ' + (state === 'wait' ? 'wait' : on ? 'on' : 'off');
  statusText.textContent = { on: 'Terhubung', wait: 'Menghubungkan…', off: 'Belum terhubung' }[state];
  deviceName.textContent = name;
  btnConnect.disabled = state !== 'off';
  btnDisconnect.disabled = !on;
  moveKeys.forEach((k) => (k.disabled = !on)); // tombol arah mati saat belum terhubung
}

async function connect() {
  if (!navigator.bluetooth) {
    showAlert('Browser tidak mendukung Web Bluetooth. Gunakan Chrome/Edge lewat HTTPS atau localhost.');
    return;
  }
  try {
    setUI('wait'); showAlert('');
    device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true, optionalServices: [UART_SERVICE],
    });
    device.addEventListener('gattserverdisconnected', onDisconnected);
    const server = await device.gatt.connect();
    const service = await server.getPrimaryService(UART_SERVICE);
    rx = await service.getCharacteristic(UART_RX);
    setUI('on', device.name || 'Perangkat tanpa nama');
    log(`Terhubung ke ${device.name || 'perangkat'}`);
  } catch (err) {
    rx = null; setUI('off');
    if (err.name === 'NotFoundError') { log('Pemilihan perangkat dibatalkan.'); return; }
    showAlert('Gagal terhubung: ' + err.message + ' (pastikan robot menyala & Bluetooth aktif).');
    log('Error koneksi: ' + err.message, true);
  }
}

function disconnect() {
  if (device && device.gatt.connected) { send('stop').finally(() => device.gatt.disconnect()); }
}

function onDisconnected() {
  rx = null; setUI('off');
  showAlert('Koneksi Bluetooth terputus! Robot akan berhenti otomatis. Tekan Connect untuk menyambung lagi.');
  log('Koneksi terputus.', true);
}

async function send(key) {
  const cmd = COMMANDS[key];
  if (!rx || !device?.gatt.connected) {            // guard: belum terhubung
    showAlert('Perintah ditolak: robot belum terhubung.');
    log(`Perintah ${cmd.label} ditolak (belum terhubung)`, true);
    return;
  }
  const now = Date.now();
  if (key !== 'stop' && (busy || (cmd.code === lastSent.code && now - lastSent.t < 200))) return; // anti kirim berulang
  busy = true;
  try {
    const data = new TextEncoder().encode(cmd.code + '\n');
    rx.writeValueWithoutResponse ? await rx.writeValueWithoutResponse(data) : await rx.writeValue(data);
    lastSent = { code: cmd.code, t: now };
    lastCmd.textContent = `${cmd.label} (${cmd.code})`;
    showAlert(''); log(`Terkirim: ${cmd.label} → "${cmd.code}"`);
  } catch (err) {
    showAlert('Gagal mengirim perintah: ' + err.message);
    log('Error kirim: ' + err.message, true);
  } finally { busy = false; }
}

// Tombol di layar
document.querySelectorAll('.key').forEach((btn) => {
  const key = btn.dataset.cmd;
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); send(key); });
  const release = () => { if (holdMode.checked && key !== 'stop') send('stop'); };
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, release));
});

// Keyboard (e.repeat diabaikan agar tidak mengirim berulang)
document.addEventListener('keydown', (e) => {
  const key = KEYMAP[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (!key || e.repeat) return;
  e.preventDefault(); send(key);
});
document.addEventListener('keyup', (e) => {
  const key = KEYMAP[e.key.length === 1 ? e.key.toLowerCase() : e.key];
  if (key && key !== 'stop' && holdMode.checked) send('stop');
});

btnConnect.addEventListener('click', connect);
btnDisconnect.addEventListener('click', disconnect);
setUI('off');
