export default function AppLogo() {
  return (
    <>
      {/* Logo principal */}
      <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-amber-400 p-1 shadow-lg shadow-red-900/30">
        <img
          src="/images/aura.png"
          alt="Aura Systems"
          className="h-7 w-7 object-contain rounded-md"
        />
      </div>

      {/* Nombre de la app */}
      <div className="ml-2 grid flex-1 text-left text-sm">
        <span className="mb-0.5 truncate leading-tight font-semibold text-white">
          Aura <span className="text-red-400">Systems</span>
        </span>
        <span className="text-xs text-gray-400">Gestión Integral</span>
      </div>
    </>
  );
}
