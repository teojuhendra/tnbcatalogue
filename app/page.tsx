import Navbar from "@/app/components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";

export default function HomePage() {
  return (
    <main className="scroll-smooth">
      <Navbar />
      <Hero />
      <Categories />

      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6"
      >
        {/* Background Blur */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-200/40 blur-3xl" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 shadow-sm">
            Modern Digital Solution
          </div>

          {/* Heading */}
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-black md:text-7xl">
            Build Modern
            <span className="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}
              Digital Experience
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-500">
            We help businesses create scalable, modern, and high-performance
            digital products with clean design and powerful technology.
          </p>

          {/* CTA */}
          <div className="mt-10 flex items-center gap-4">
            <button className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:scale-105">
              Get Started
            </button>

            <button className="rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-100">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="flex h-screen items-center justify-center bg-white"
      >
        <h1 className="text-5xl font-bold">About</h1>
      </section>

      <section
        id="services"
        className="flex h-screen items-center justify-center bg-gray-100"
      >
        <h1 className="text-5xl font-bold">Services</h1>
      </section>

      <section
        id="contact"
        className="flex h-screen items-center justify-center bg-white"
      >
        <h1 className="text-5xl font-bold">Contact</h1>
      </section>
    </main>
  );
}
