import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-16 text-center md:px-16">
        <p className="font-semibold text-blue-200">STAY CONNECTED</p>

        <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">
          Ready for your next adventure?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Subscribe to receive travel inspiration, special offers and
          exclusive destinations.
        </p>

        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 rounded-full px-6 py-4 outline-none"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-blue-600 hover:bg-blue-50"
          >
            Subscribe
            <Send size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
