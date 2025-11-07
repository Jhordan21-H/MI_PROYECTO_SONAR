import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: dashboard().url },
];

export default function Dashboard() {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />

      <div className="flex h-full flex-1 flex-col gap-6 overflow-x-hidden p-4 md:p-6">
        {/* Header compacto con aura + saludo */}
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-black to-neutral-900 text-white">
          <div className="absolute inset-0 -z-10 opacity-10">
            <PlaceholderPattern className="absolute inset-0 size-full stroke-white/20" />
          </div>

          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/aura.png" alt="Aura" className="h-10 w-10" />
              <div>
                <h1 className="text-xl font-bold sm:text-2xl">Bienvenido de nuevo</h1>
                <p className="text-sm text-gray-300">
                  Resumen de órdenes, clientes e inventario.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button className="rounded-xl bg-red-600 hover:bg-red-700">
                Nueva Orden
              </Button>
              <Button variant="secondary" className="rounded-xl border border-amber-300/40 bg-amber-400/20 text-amber-200 hover:bg-amber-400/30">
                Registrar Cliente
              </Button>
              <Button variant="outline" className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10">
                Ver Inventario
              </Button>
            </div>
          </div>
        </section>

        {/* KPIs */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Órdenes activas"
            value="32"
            badge="Hoy"
            color="red"
            description="+4 vs. ayer"
            icon={
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 7h18M5 7l1 12h12l1-12M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>
              </svg>
            }
          />
          <KpiCard
            title="Ingresos (S/)"
            value="12,450"
            badge="Últimos 7 días"
            color="amber"
            description="+8% tendencia"
            icon={
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3v18h18M7 15l4-4 3 3 5-5" />
              </svg>
            }
          />
          <KpiCard
            title="Clientes nuevos"
            value="18"
            badge="Mes"
            color="red"
            description="+2 esta semana"
            icon={
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 11c1.657 0 3-1.79 3-4s-1.343-4-3-4-3 1.79-3 4 1.343 4 3 4ZM6 22v-2a4 4 0 0 1 4-4h4"/>
                <path d="M8 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"/>
              </svg>
            }
          />
          <KpiCard
            title="Stock bajo"
            value="7"
            badge="Alerta"
            color="amber"
            description="Revisar repuestos"
            icon={
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
            }
          />
        </section>

        {/* Gráficos + Actividad */}
        <section className="grid gap-6 lg:grid-cols-3">
          <ChartCard title="Órdenes por estado">
            <PlaceholderPattern className="absolute inset-0 size-full stroke-white/20" />
          </ChartCard>

          <ChartCard title="Ingresos - últimos 30 días">
            <PlaceholderPattern className="absolute inset-0 size-full stroke-white/20" />
          </ChartCard>

          {/* Actividad reciente */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Actividad reciente</h3>
              <Link href="#" className="text-sm text-amber-300 hover:underline">
                Ver todo
              </Link>
            </div>
            <ul className="space-y-4 text-sm text-gray-200">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                <div>
                  <p><b>Orden #A-1042</b> — Cambio de aceite asignada a <b>Juan</b>.</p>
                  <p className="text-xs text-gray-400">Hace 12 min</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                <div>
                  <p><b>Inventario</b> — Stock bajo: filtro de aire (SKU FA-201).</p>
                  <p className="text-xs text-gray-400">Hace 38 min</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                <div>
                  <p><b>Pago</b> — S/ 320 registrado para <b>Orden #A-1037</b>.</p>
                  <p className="text-xs text-gray-400">Hace 1 h</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Tabla / Tareas */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Tareas pendientes</h3>
            <div className="flex items-center gap-2">
              <Button className="rounded-xl bg-red-600 hover:bg-red-700">Nueva tarea</Button>
              <Button variant="outline" className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10">
                Exportar
              </Button>
            </div>
          </div>

          <div className="relative min-h-[240px] overflow-hidden rounded-xl border border-white/10">
            <PlaceholderPattern className="absolute inset-0 size-full stroke-white/20" />
            {/* Aquí puedes renderizar tu tabla real (DataTable) */}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}

/* ---------- Subcomponentes ---------- */

type KpiCardProps = {
  title: string;
  value: string;
  description?: string;
  badge?: string;
  color?: 'red' | 'amber';
  icon?: React.ReactNode;
};

function KpiCard({ title, value, description, badge, color = 'red', icon }: KpiCardProps) {
  const badgeClasses =
    color === 'red'
      ? 'bg-red-600 text-white'
      : 'bg-amber-400 text-white';
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white backdrop-blur-sm transition-all hover:shadow-[0_20px_45px_-10px_rgba(0,0,0,0.6)]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${badgeClasses} shadow-lg`}
          >
            {icon}
          </span>
          <div>
            <p className="text-sm text-gray-300">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        </div>
        {badge && (
          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-gray-200">
            {badge}
          </span>
        )}
      </div>
      {description && <p className="mt-3 text-xs text-gray-400">{description}</p>}
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/5 p-5 text-white backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button variant="outline" className="rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10">
          Detalles
        </Button>
      </div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-white/10">
        {children}
      </div>
    </div>
  );
}
