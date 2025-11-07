import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { Form, Head, Link } from '@inertiajs/react';

interface LoginProps {
  status?: string;
  canResetPassword: boolean;
  canRegister: boolean;
}

export default function Login({ status, canResetPassword, canRegister }: LoginProps) {
  return (
    <>
      <Head title="Log in" />

      {/* Lienzo */}
      <div className="relative min-h-screen bg-black text-white">
        {/* Fondo con fallback */}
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
        {/* Overlay para legibilidad */}
        <div className="absolute inset-0 -z-10 bg-black/55"></div>

        {/* Topbar simple con logo + nombre */}
        <header className="relative z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <img src="/images/aura.png" alt="Aura" className="h-10 w-auto" />
              <span className="hidden sm:inline-block text-lg sm:text-xl font-semibold tracking-wide">
                Aura <span className="text-red-500">Systems</span>
              </span>
            </Link>
            {canRegister && (
              <TextLink
                href={register()}
                className="hidden sm:inline text-sm hover:text-amber-300"
              >
                Crear cuenta
              </TextLink>
            )}
          </div>
        </header>

        {/* Contenido */}
        <main className="relative z-10 mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
          {/* Tarjeta glass */}
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Inicia sesión en tu cuenta
              </h1>
              <p className="mt-2 text-sm text-gray-300">
                Ingresa tu correo y contraseña para continuar.
              </p>
            </div>

            {/* Formulario */}
            <Form {...store.form()} resetOnSuccess={['password']} className="flex flex-col gap-6">
              {({ processing, errors }) => (
                <>
                  <div className="grid gap-5">
                    {/* Email */}
                    <div className="grid gap-2">
                      <Label htmlFor="email">Correo electrónico</Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        required
                        autoFocus
                        tabIndex={1}
                        autoComplete="email"
                        placeholder="email@example.com"
                        className="bg-black/30 border-white/15 text-white placeholder:text-white/40"
                      />
                      <InputError message={errors.email} />
                    </div>

                    {/* Password */}
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Contraseña</Label>
                        {canResetPassword && (
                          <TextLink
                            href={request()}
                            className="ml-auto text-sm hover:text-amber-300"
                            tabIndex={5}
                          >
                            ¿Olvidaste tu contraseña?
                          </TextLink>
                        )}
                      </div>
                      <Input
                        id="password"
                        type="password"
                        name="password"
                        required
                        tabIndex={2}
                        autoComplete="current-password"
                        placeholder="••••••••"
                        className="bg-black/30 border-white/15 text-white placeholder:text-white/40"
                      />
                      <InputError message={errors.password} />
                    </div>

                    {/* Remember */}
                    <label className="flex items-center gap-3 text-sm">
                      <Checkbox id="remember" name="remember" tabIndex={3} />
                      <span>Recordarme</span>
                    </label>

                    {/* Submit */}
                    <Button
                      type="submit"
                      tabIndex={4}
                      disabled={processing}
                      data-test="login-button"
                      className="mt-2 w-full rounded-xl bg-red-600 text-white hover:bg-red-700 active:scale-[0.99] shadow-lg shadow-red-900/30"
                    >
                      {processing && <Spinner />}
                      Ingresar
                    </Button>
                  </div>

                  {/* Registro */}
                  {canRegister && (
                    <div className="text-center text-sm text-gray-300">
                      ¿No tienes una cuenta?{' '}
                      <TextLink href={register()} tabIndex={5} className="text-amber-300">
                        Regístrate
                      </TextLink>
                    </div>
                  )}
                </>
              )}
            </Form>

            {/* Mensaje de estado */}
            {status && (
              <div className="mt-4 text-center text-sm font-medium text-green-400">
                {status}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
