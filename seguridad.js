/* ═══════════════════════════════════════════════════════════
   DELIZIA — seguridad.js
   Cifrado de contraseñas con SHA-256 (implementado en JS puro para
   que funcione también al abrir el sistema con doble clic, sin servidor)
═══════════════════════════════════════════════════════════ */
'use strict';

const sha256 = (() => {
  // Constantes del estándar: raíces de los primeros números primos
  const primos = [];
  for (let n = 2; primos.length < 64; n++) if (primos.every(p => n % p)) primos.push(n);
  const frac = x => ((x - Math.floor(x)) * 0x100000000) >>> 0;
  const K  = primos.map(p => frac(Math.cbrt(p)));
  const H0 = primos.slice(0, 8).map(p => frac(Math.sqrt(p)));
  const ror = (x, n) => (x >>> n) | (x << (32 - n));

  return texto => {
    const bytes = new TextEncoder().encode(texto);
    const largo = ((bytes.length + 9 + 63) >> 6) << 6;
    const m = new Uint8Array(largo);
    m.set(bytes);
    m[bytes.length] = 0x80;
    const dv = new DataView(m.buffer);
    const bits = bytes.length * 8;
    dv.setUint32(largo - 8, Math.floor(bits / 0x100000000));
    dv.setUint32(largo - 4, bits >>> 0);

    const H = H0.slice();
    const w = new Uint32Array(64);
    for (let i = 0; i < largo; i += 64) {
      for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) {
        const s0 = ror(w[t - 15], 7) ^ ror(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = ror(w[t - 2], 17) ^ ror(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + w[t]) >>> 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      [a, b, c, d, e, f, g, h].forEach((v, k) => { H[k] = (H[k] + v) >>> 0; });
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  };
})();

// La contraseña se guarda como "sha256$<hash>". El correo del usuario se usa
// como sal, así dos usuarios con la misma clave no tienen el mismo hash.
function hashPassword(usuario, password) {
  return 'sha256$' + sha256(`delizia|${String(usuario).toLowerCase()}|${password}`);
}

function esHash(guardada) {
  return typeof guardada === 'string' && guardada.startsWith('sha256$');
}

// Acepta también contraseñas antiguas sin cifrar, para poder migrarlas al ingresar
function verificarPassword(user, password) {
  if (!user || typeof user.password !== 'string') return false;
  return esHash(user.password)
    ? user.password === hashPassword(user.usuario, password)
    : user.password === password;
}

// Cifra las contraseñas que todavía estén en texto plano; devuelve true si cambió algo
function migrarPasswords(users) {
  let cambio = false;
  users.forEach(u => {
    if (typeof u.password === 'string' && !esHash(u.password)) {
      u.password = hashPassword(u.usuario, u.password);
      cambio = true;
    }
  });
  return cambio;
}
