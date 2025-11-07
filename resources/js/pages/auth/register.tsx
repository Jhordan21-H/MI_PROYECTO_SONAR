import { login } from '@/routes';
import { store } from '@/routes/register';
import { Form, Head, Link } from '@inertiajs/react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

export default function Register() {
  return (
    <>
      <Head title="Register" />

      {/* Lienzo con fondo y overlay */}
      <div className="relative min-h-screen bg-black text-white">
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
        <div className="absolute inset-0 -z-10 bg-black/55"></div>

        {/* Topbar con logo + nombre */}
        <header className="relative z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <img src="/images/aura.png" alt="Aura" className="h-10 w-auto" />
              <span className="hidden sm:inline-block text-lg sm:text-xl font-semibold tracking-wide">
                Aura <span className="text-red-500">Systems</span>
              </span>
            </Link>
            <TextLink
              href={login()}
              className="hidden sm:inline text-sm hover:text-amber-300"
            >
              ¿Ya tienes cuenta? Inicia sesión
            </TextLink>
          </div>
        </header>

        {/* Contenido */}
        <main className="relative z-10 mx-auto flex min-h-[calc(100vh-72px)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
          {/* Tarjeta estilo glass */}
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Crea tu cuenta
              </h1>
              <p className="mt-2 text-sm text-gray-300">
                Ingresa tus datos para registrarte.
              </p>
            </div>

            <Form
              {...store.form()}
              resetOnSuccess={['password', 'password_confirmation']}
              disableWhileProcessing
              className="flex flex-col gap-6"
            >
              {({ processing, errors }) => (
                <>
                  <div className="grid gap-5">
                    {/* Nombre */}
                    <div className="grid gap-2">
                      <Label htmlFor="name">Nombre completo</Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        autoFocus
                        tabIndex={1}
                        autoComplete="name"
                        name="name"
                        placeholder="Nombre y apellidos"
                        className="bg-black/30 border-white/15 text-white placeholder:text-white/40"
                      />
                      <InputError message={errors.name} className="mt-1" />
                    </div>

                    {/* Email */}
                    <div className="grid gap-2">
                      <Label htmlFor="email">Correo electrónico</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        tabIndex={2}
                        autoComplete="email"
                        name="email"
                        placeholder="email@example.com"
                        className="bg-black/30 border-white/15 text-white placeholder:text-white/40"
                      />
                      <InputError message={errors.email} />
                    </div>

                    {/* Password */}
                    <div className="grid gap-2">
                      <Label htmlFor="password">Contraseña</Label>
                      <Input
                        id="password"
                        type="password"
                        required
                        tabIndex={3}
                        autoComplete="new-password"
                        name="password"
                        placeholder="••••••••"
                        className="bg-black/30 border-white/15 text-white placeholder:text-white/40"
                      />
                      <InputError message={errors.password} />
                    </div>

                    {/* Confirmación */}
                    <div className="grid gap-2">
                      <Label htmlFor="password_confirmation">Confirmar contraseña</Label>
                      <Input
                        id="password_confirmation"
                        type="password"
                        required
                        tabIndex={4}
                        autoComplete="new-password"
                        name="password_confirmation"
                        placeholder="••••••••"
                        className="bg-black/30 border-white/15 text-white placeholder:text-white/40"
                      />
                      <InputError message={errors.password_confirmation} />
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      className="mt-2 w-full rounded-xl bg-red-600 text-white hover:bg-red-700 active:scale-[0.99] shadow-lg shadow-red-900/30"
                      tabIndex={5}
                      data-test="register-user-button"
                    >
                      {processing && <Spinner />}
                      Crear cuenta
                    </Button>
                  </div>

                  {/* Enlace a login (mobile y desktop) */}
                  <div className="text-center text-sm text-gray-300">
                    ¿Ya tienes una cuenta?{' '}
                    <TextLink href={login()} tabIndex={6} className="text-amber-300">
                      Inicia sesión
                    </TextLink>
                  </div>
                </>
              )}
            </Form>
          </div>
        </main>
      </div>
    </>
  );
}
