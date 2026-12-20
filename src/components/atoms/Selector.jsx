// ---------------------------------------------------------------------------
// Átomo: Selector nativo accesible para criterios de orden o estado.
// ---------------------------------------------------------------------------

export default function Selector({
  id,
  label,
  value,
  onChange,
  opciones = [],
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-[#3B2E28]"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-[#DDD1C4] bg-[#FCFBF9] px-3 py-2.5 text-sm text-[#2C221E] transition-colors focus:border-[#9A4D30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A4D30]/20"
        {...props}
      >
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.etiqueta}
          </option>
        ))}
      </select>
    </div>
  );
}
