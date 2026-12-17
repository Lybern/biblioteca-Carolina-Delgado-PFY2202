// ---------------------------------------------------------------------------
// Componente raíz inicial — será reemplazado en commits posteriores por el
// enrutamiento declarativo con react-router v7 y Layout Route (<Outlet />).
// ---------------------------------------------------------------------------
export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-6">
      <main className="max-w-lg text-center">
        <h1 className="text-2xl font-extrabold text-indigo-950">
          Lecturas para Todos
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Base del proyecto inicializada con React, Vite y Tailwind CSS.
        </p>
      </main>
    </div>
  );
}
