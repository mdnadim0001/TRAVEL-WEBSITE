import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Traveler",
    text: "Wanderly made our trip incredibly easy. Everything was perfectly organized and the experience was amazing!",
  },
  {
    name: "Daniel Lee",
    role: "Adventure Lover",
    text: "The destinations were beautiful and the service was excellent. I would definitely travel with Wanderly again.",
  },
  {
    name: "Emma Wilson",
    role: "Frequent Traveler",
    text: "A fantastic travel experience from start to finish. The booking process was simple and stress-free.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold text-blue-600">TRAVELER REVIEWS</p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            What travelers say
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-3xl border border-gray-100 bg-gray-50 p-8"
            >
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-6 leading-7 text-gray-600">"{review.text}"</p>

              <div className="mt-6">
                <p className="font-bold text-gray-900">{review.name}</p>

                <p className="text-sm text-gray-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
