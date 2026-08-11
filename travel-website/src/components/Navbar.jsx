import { useState } from "react";
import { Menu, X, Plane } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-white">
          <Plane size={28} />
          Wanderly
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="text-white hover:text-blue-200">
            Home
          </a>

          <a href="#destinations" className="text-white hover:text-blue-200">
            Destinations
          </a>

          <a href="#packages" className="text-white hover:text-blue-200">
            Packages
          </a>

          <a href="#reviews" className="text-white hover:text-blue-200">
            Reviews
          </a>

          <a
            href="#contact"
            className="rounded-full bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Contact
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {open && (
        <div className="mx-4 rounded-2xl bg-white p-6 shadow-xl md:hidden">
          <div className="flex flex-col gap-5">
            <a href="#home" onClick={() => setOpen(false)}>
              Home
            </a>

            <a href="#destinations" onClick={() => setOpen(false)}>
              Destinations
            </a>

            <a href="#packages" onClick={() => setOpen(false)}>
              Packages
            </a>

            <a href="#reviews" onClick={() => setOpen(false)}>
              Reviews
            </a>

            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
