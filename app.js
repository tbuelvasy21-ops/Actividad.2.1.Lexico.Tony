function verificarCorreo() {
  const val = document.getElementById('correo').value.trim();
  const regex1 = /^[a-z]+[0-9]{1,2}@curnvirtual\.edu\.co$/;
  const regex2 = /^[aeiou][a-zA-Z]*[._][a-zA-Z]+@curn\.edu\.co$/;
  mostrar('resCorreo', regex1.test(val) || regex2.test(val));
}
function verificarHex() {
  const val = document.getElementById('hexadecimal').value.trim();
  const regex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
  mostrar('resHex', regex.test(val));
}
function verificarDecimal() {
  const val = document.getElementById('decimal').value.trim();
  const regex = /^([0-4],[0-9]|5,0)$/;
  mostrar('resDecimal', regex.test(val));
}
function mostrar(id, ok) {
  const el = document.getElementById(id);
  el.textContent = ok ? 'Válido' : 'Inválido';
  el.className = 'result ' + (ok ? 'success' : 'fail');
}