import { Clock, Star, ArrowRight } from "lucide-react";

const packages = [
  {
    title: "Bali Paradise",
    location: "Bali, Indonesia",
    days: "7 Days / 6 Nights",
    price: "$899",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Swiss Adventure",
    location: "Interlaken, Switzerland",
    days: "8 Days / 7 Nights",
    price: "$1,499",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Maldives Escape",
    location: "Maldives",
    days: "5 Days / 4 Nights",
    price: "$1,199",
    rating: "5.0",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function Packages() {
  return (
    <section id="packages" className="bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="font-semibold text-blue-600">BEST TRAVEL PACKAGES</p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            Choose your perfect trip
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Carefully designed travel packages to make your next adventure
            simple and unforgettable.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {packages.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />

                <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-2 text-sm font-semibold">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  {item.rating}
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm font-medium text-blue-600">{item.location}</p>

                <h3 className="mt-2 text-2xl font-bold text-gray-900">{item.title}</h3>

                <div className="mt-4 flex items-center gap-2 text-gray-500">
                  <Clock size={18} />
                  {item.days}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Starting from</p>
                    <p className="text-2xl font-bold text-gray-900">{item.price}</p>
                  </div>

                  <button className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
                    View
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
