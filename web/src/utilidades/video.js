const patronesYoutube = [/youtube\.com\/watch\?v=([\w-]{11})/, /youtu\.be\/([\w-]{11})/, /youtube\.com\/embed\/([\w-]{11})/];

export function obtenerVideoIncrustado(url) {
  if (!url) return null;
  for (const patron of patronesYoutube) {
    const coincidencia = url.match(patron);
    if (coincidencia) return `https://www.youtube-nocookie.com/embed/${coincidencia[1]}`;
  }
  return null;
}
