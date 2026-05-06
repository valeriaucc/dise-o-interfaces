import { NavBar } from "../src/components/NavBar";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <NavBar title="Apple" />
      <main className="flex flex-col w-full items-center">
        <section className="w-full text-center py-16 bg-white">
          <h1 className="text-4xl font-bold">iPhone</h1>
          <p className="text-lg">Dile hola a la nueva generación de iPhone.</p>
          <div className="flex justify-center gap-4 mt-4">
            <button className="px-6 py-2 bg-blue-500 text-white rounded-full">Más información</button>
            <button className="px-6 py-2 bg-gray-200 text-black rounded-full">Comprar</button>
          </div>
        </section>
        <section className="w-full text-center py-16 bg-gray-100">
          <h1 className="text-4xl font-bold">Apple Watch Series 11</h1>
          <p className="text-lg">Una gran forma de cuidar tu salud.</p>
          <div className="flex justify-center gap-4 mt-4">
            <button className="px-6 py-2 bg-blue-500 text-white rounded-full">Más información</button>
            <button className="px-6 py-2 bg-gray-200 text-black rounded-full">Comprar</button>
          </div>
        </section>
      </main>
    </div>
  );
}
