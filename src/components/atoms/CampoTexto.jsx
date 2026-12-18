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
              : 'text-xs font-bold text-slate-700 tracking-wide'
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
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
        {...props}
      />
    </div>
  );
}
