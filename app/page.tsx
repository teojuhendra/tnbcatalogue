import Navbar from "@/app/components/Navbar";

export default function HomePage() {
  return (
    <main className="scroll-smooth">
      <Navbar />

      <section
        id="home"
        className="flex h-screen items-center justify-center bg-gray-100"
      >
        <h1 className="text-5xl font-bold">Home</h1>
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
