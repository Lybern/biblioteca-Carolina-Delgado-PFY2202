// ---------------------------------------------------------------------------
// Molécula: Indicador editorial sobrio para la franja de cifras en portada.
// ---------------------------------------------------------------------------

const TONOS = {
  espresso: 'text-[#1F1714]',
  emerald: 'text-[#1E462A]',
  terracota: 'text-[#7C361D]',
  stone: 'text-[#3B2E28]',
};

export default function TarjetaEstadistica({
  etiqueta,
  valor,
  detalle,
  tono = 'espresso',
  testId,
}) {
  const colorValor = TONOS[tono] || TONOS.espresso;

  return (
    <article
      data-testid={testId}
      className="px-5 py-5 sm:px-6 sm:py-6 flex flex-col justify-between"
    >
      <p className="text-sm font-semibold text-[#4A3B34] m-0">{etiqueta}</p>
      <p
        className={`mt-1.5 font-serif text-4xl font-bold tracking-tight m-0 ${colorValor}`}
      >
        {valor}
      </p>
      {detalle && (
        <p className="mt-1.5 text-sm text-[#57473E] leading-relaxed m-0">
          {detalle}
        </p>
      )}
    </article>
  );
}
