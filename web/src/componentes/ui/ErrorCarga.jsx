import Alerta from './Alerta.jsx';
import Boton from './Boton.jsx';

export default function ErrorCarga({ error, alReintentar }) {
  return (
    <div className="space-y-3">
      <Alerta>{error.message}</Alerta>
      {alReintentar && (
        <Boton variante="secundario" onClick={alReintentar}>
          Reintentar
        </Boton>
      )}
    </div>
  );
}
