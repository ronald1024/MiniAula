import { useState } from 'react';

export default function Portada({ url, className = '' }) {
  const [fallo, setFallo] = useState(false);

  if (!url || fallo) return <div className={`bg-slate-200 ${className}`} aria-hidden="true" />;
  return <img src={url} alt="" loading="lazy" className={`object-cover ${className}`} onError={() => setFallo(true)} />;
}
