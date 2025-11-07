import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {
  const { auth } = usePage<SharedData>().props;

  return (
    <>
      <Head title="Bienvenido - Sistema Aura">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link
          href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700"
          rel="stylesheet"
        />
      </Head>

      <div className="relative flex flex-col min-h-screen bg-black text-white">
        {/* HÉROE */}
        <section className="relative h-screen flex flex-col">
          {/* Fondo (con fallback de ruta) */}
          <img
            src="/images/fondo.png"
            alt="Fondo"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              if (!img.dataset.fallback) {
                img.dataset.fallback = '1';
                img.src = '/fondo.png';
              }
            }}
          />
          {/* Overlay para legibilidad (más suave para que se vea el fondo) */}
          <div className="absolute inset-0 -z-0 bg-black/55"></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 -z-0 bg-gradient-to-t from-black to-transparent"></div>

          {/* NAV */}
          <header className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <img
                  src="/images/aura.png"
                  alt="Logo Aura"
                  className="h-10 w-auto"
                />
                {/* Nombre visible */}
                <span className="hidden sm:inline-block text-lg sm:text-xl font-semibold tracking-wide">
                  Aura <span className="text-red-500">Motor</span> Sport
                </span>
              </Link>

              <div className="flex items-center gap-2 sm:gap-3">
                {auth.user ? (
                  <Link
                    href={dashboard()}
                    className="inline-block rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-red-700 transition-colors"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      href={login()}
                      className="inline-block rounded-xl border border-white/40 px-4 py-2 text-sm font-medium text-white/95 hover:bg-white/10 transition-colors"
                    >
                      Iniciar Sesión
                    </Link>
                    {canRegister && (
                      <Link
                        href={register()}
                        className="hidden sm:inline-block rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-md hover:bg-gray-200 transition-colors"
                      >
                        Registrarse
                      </Link>
                    )}
                  </>
                )}
              </div>
            </nav>
          </header>

          {/* HERO CONTENT */}
          <div className="relative z-10 flex-grow flex items-center justify-center text-center px-4 py-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-md">
                Sistema de gestión Automotriz
              </h1>
              <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-200 max-w-2xl mx-auto">
                Control total sobre tus órdenes de trabajo, clientes e inventario.
              </p>

              {!auth.user && (
                <div className="mt-8 sm:mt-10">
                  <Link
                    href={login()}
                    className="inline-block rounded-2xl bg-red-600 px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-red-900/30 hover:bg-red-700 active:scale-[0.99] transition-all"
                  >
                    Acceder al Sistema
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SERVICIOS (sin azul, look oscuro/neutral) */}
        <section className="bg-[#0b0b0b] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold">Nuestros Servicios</h2>
              <p className="mt-4 text-lg text-gray-300">
                Soluciones integrales para tu vehículo.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Card 1 */}
              <article className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] transition-all">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 shadow-lg">
                    {/* ícono */}
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M5 7l1 12h12l1-12M7 7V5a2 2 0 012-2h6a2 2 0 012 2v2" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">Mantenimiento General</h3>
                    <p className="mt-2 text-gray-300">
                      Cambios de aceite, filtros, revisión de frenos y afinamiento completo.
                    </p>
                  </div>
                </div>
              </article>

              {/* Card 2 */}
              <article className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] transition-all">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400 shadow-lg">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">Diagnóstico Electrónico</h3>
                    <p className="mt-2 text-gray-300">
                      Escáner avanzado, detección de fallas (Check Engine) y programación.
                    </p>
                  </div>
                </div>
              </article>

              {/* Card 3 */}
              <article className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)] transition-all">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 shadow-lg">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h6l3 8 3-16 3 8h3" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">Reparación de Motor</h3>
                    <p className="mt-2 text-gray-300">
                      Ajustes de motor, reparación de culatas y solución de calentamiento.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="w-full text-center text-gray-400 text-xs sm:text-sm px-4 py-8 bg-black border-t border-white/10">
          &copy; {new Date().getFullYear()} <span className="font-medium">Aura Motor Sport</span>. Todos los derechos reservados.
        </footer>
      </div>
    </>
  );
}
