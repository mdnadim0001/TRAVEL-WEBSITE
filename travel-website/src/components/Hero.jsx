import { Search, MapPin, CalendarDays } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2000&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/45"></div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-24 text-center">
        <p className="mb-5 text-lg font-medium text-blue-200">
          EXPLORE THE WORLD
        </p>

        <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight text-white md:text-7xl">
          Discover Your Next
          <span className="block text-blue-300">Adventure</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-200">
          Discover breathtaking destinations, unforgettable experiences,
          and beautiful places around the world.
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 rounded-3xl bg-white p-3 shadow-2xl md:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl px-5 py-4">
            <MapPin className="text-blue-600" />
            <div className="text-left">
              <p className="text-xs text-gray-500">Destination</p>
              <p className="font-semibold text-gray-800">
                Where do you want to go?
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl px-5 py-4">
            <CalendarDays className="text-blue-600" />
            <div className="text-left">
              <p className="text-xs text-gray-500">Travel Date</p>
              <p className="font-semibold text-gray-800">
                Select your date
              </p>
            </div>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700">
            <Search size={20} />
            Search Trips
          </button>
        </div>
      </div>
    </section>
  );
}
