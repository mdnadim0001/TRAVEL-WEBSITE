import { Plane, Globe, MessageCircle, X } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 px-6 py-12 text-gray-400">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-2xl font-bold text-white">
              <Plane />
              Wanderly
            </div>

            <p className="mt-5 max-w-md leading-7">
              Helping travelers discover beautiful places and create
              unforgettable memories around the world.
            </p>

            <div className="mt-6 flex gap-3">
              <a href="#" className="rounded-full bg-gray-800 p-3 hover:bg-gray-700">
                <Globe size={18} />
              </a>

              <a href="#" className="rounded-full bg-gray-800 p-3 hover:bg-gray-700">
                <MessageCircle size={18} />
              </a>

              <a href="#" className="rounded-full bg-gray-800 p-3 hover:bg-gray-700">
                <X size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Explore</h3>

            <div className="mt-5 flex flex-col gap-3">
              <a href="#destinations">Destinations</a>
              <a href="#packages">Packages</a>
              <a href="#reviews">Reviews</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Support</h3>

            <div className="mt-5 flex flex-col gap-3">
              <a href="#contact">Contact Us</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
          © 2026 Wanderly. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
