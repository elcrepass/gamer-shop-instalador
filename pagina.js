// Pone primero la descarga del equipo que visita y muestra la versión publicada en GitHub.
// Sin JavaScript, o si GitHub no responde, los enlaces del HTML siguen funcionando.
const ULTIMA = 'https://api.github.com/repos/elcrepass/gamer-shop-instalador/releases/latest';

export function equipo(agente) {
  if (/android/i.test(agente)) return 'android';
  if (/iphone|ipad|ipod/i.test(agente)) return 'iphone';
  return /windows/i.test(agente) ? 'windows' : '';
}

export function leer(entrega) {
  const tamano = nombre => {
    const archivo = entrega.assets.find(a => a.name === nombre);
    if (!archivo) return null;
    const mb = archivo.size / 1048576;
    return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
  };
  return { version: entrega.tag_name.replace(/^v/, ''), android: tamano('GamerShop.apk'), windows: tamano('Instalar-GamerShop.exe') };
}

function ordenar(cual) {
  const fila = document.getElementById(cual);
  if (cual === 'iphone') fila.hidden = false;
  if (!fila?.matches('li')) return;
  fila.parentElement.prepend(fila);
  fila.classList.add('este');
  fila.querySelector('details').open = true;
}

function mostrar({ version, ...tamanos }) {
  document.getElementById('version').textContent = `Versión ${version}`;
  for (const [cual, tamano] of Object.entries(tamanos)) {
    const fila = document.getElementById(cual);
    if (tamano) fila.querySelector('.tamano').textContent = `, ${tamano}`;
    else {
      const aviso = document.createElement('span');
      aviso.className = 'boton pronto';
      aviso.textContent = 'Disponible pronto';
      fila.querySelector('.boton').replaceWith(aviso);
      fila.querySelector('details').hidden = true;
    }
  }
}

if (globalThis.document) {
  ordenar(equipo(navigator.userAgent));
  fetch(ULTIMA).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(leer).then(mostrar).catch(() => {});
}
