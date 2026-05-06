import Hero from "@/src/components/home/Hero";
import Beers from "@/src/components/home/sections/Beers";

    export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <main className="flex-grow">
        <Hero />
        <Beers />
      </main>
    </div>
  );
}