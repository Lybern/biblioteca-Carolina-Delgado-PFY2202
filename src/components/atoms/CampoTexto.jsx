// ---------------------------------------------------------------------------
// Átomo: Campo de texto accesible con etiqueta asociada y soporte de búsqueda.
// ---------------------------------------------------------------------------

export default function CampoTexto({
  id,
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  ocultarLabel = false,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      {label && (
        <label
          htmlFor={id}
          className={
            ocultarLabel
              ? 'sr-only'
              : 'text-sm font-semibold text-[#3B2E28]'
          }
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#DDD1C4] bg-[#FCFBF9] px-3.5 py-2.5 text-sm text-[#2C221E] placeholder:text-[#A39389] transition-colors focus:border-[#9A4D30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9A4D30]/20"
        {...props}
      />
    </div>
  );
}
