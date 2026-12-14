import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Mi Proyecto</title>
        <meta name="description" content="Página de inicio del proyecto corregido" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="flex min-h-screen flex-col items-center justify-center p-4">
        <h1 className="text-4xl font-bold mb-4">¡Bienvenido a Mi Proyecto!</h1>
        <p className="text-lg">Esta es una configuración mínima de Next.js que compila sin errores.</p>
      </main>
    </>
  );
}
