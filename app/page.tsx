import Image from "next/image";
import Link from "next/link";

export default function Home() {

    const services = [
    "Web Development",
    "Mobile Development",
    "UI/UX Design",
    "Logo Designing",
    "SEO/SMO",
    "Animations",
  ];

  const tech = [
    "React",
    "Angular",
    "Vue.js",
    "Node.js",
    "Next.js",
    "WordPress",
    "Laravel",
    "Django",
  ];

  return (
    <main className="min-h-screen bg-white">


        <div className="bg-gray-900 text-white py-2 px-4 text-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex gap-6">
          <a href="mailto:admin@rivuletduo.com" className="hover:text-cyan-400">
            admin@rivuletduo.com
          </a>
          <a href="tel:+917676316124" className="hover:text-cyan-400">
            +91 7676316124
          </a>
        </div>
        <div className="hidden md:block text-gray-400">
          Web Design and Development Made Easy
        </div>
      </div>
    </div>


 <nav className="sticky top-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        <Image
          src="/logo.png"
          alt="Rivuletduo"
          width={140}
          height={60}
          className="object-contain"
        />

        <div className="hidden lg:flex gap-8 items-center">
          <Link href="#home">Home</Link>
          <Link href="#about">About</Link>
          <Link href="#services">Services</Link>
          <Link
            href="#quote"
            className="px-6 py-2 bg-gradient-to-r from-teal-600 to-emerald-700 text-white rounded-full"
          >
            Get A Quote
          </Link>
          <Link href="#contact">Contact</Link>
        </div>
      </div>
    </nav>

    <section
      id="home"
      className="bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 py-24"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-4">
        <div>
          <h1 className="text-6xl font-semibold leading-tight">
            To Grow{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
              Digitally
            </span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg">
            Rivulet Duo is delighted to welcome you...
          </p>
        </div>

        <Image
          src="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab"
          alt="Team"
          width={600}
          height={400}
          className="rounded-2xl shadow-xl"
        />
      </div>
    </section>



    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-cyan-600 text-sm tracking-wider uppercase mb-4">
            // about company
          </div>

          <h2 className="text-4xl md:text-5xl mb-6">
            Making waves on the{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Internet
            </span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            We at Rivulet Duo are a team of young, vibrant experts delivering creative web solutions by merging technology and creativity.
          </p>

          <a
            href="#about"
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full inline-flex items-center gap-2"
          >
            LEARN MORE ABOUT US →
          </a>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl mb-4">
              Most preferred Web designing company
            </h3>
          </div>

          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-8 rounded-2xl text-white shadow-lg">
            <h3 className="text-2xl">Happy Customers</h3>
          </div>
        </div>
      </div>
    </section>

<section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s) => (
          <div key={s} className="p-8 rounded-2xl shadow-lg border">
            <h3 className="text-xl mb-3">{s}</h3>
            <p className="text-gray-600">
              Professional solutions for {s}.
            </p>
          </div>
        ))}
      </div>
    </section>

     <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white text-center">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-cyan-400 text-sm uppercase mb-4">
          // We Carry more Than Just Good Coding Skills
        </div>
        <h2 className="text-4xl md:text-5xl mb-8">Let's Build Your Website!</h2>
        <a
          href="#contact"
          className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
        >
          CONTACT US →
        </a>
      </div>
    </section>


     <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={`https://picsum.photos/600/400?random=${i}`}
              className="w-full"
              alt="project"
            />
            <div className="p-6">
              <h3 className="text-xl">Project {i}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>


 <section id="technology" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {tech.map((t) => (
          <div key={t} className="p-6 border rounded-xl shadow">
            {t}
          </div>
        ))}
      </div>
    </section>

      <section id="quote" className="py-20 bg-gray-100">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-2xl">
        <h2 className="text-4xl text-center mb-8">Request A Quote</h2>

        <form className="space-y-6">
          <input className="w-full border px-4 py-3 rounded-lg" placeholder="Your Name" />
          <input className="w-full border px-4 py-3 rounded-lg" placeholder="Your Email" />
          <textarea
            rows={5}
            className="w-full border px-4 py-3 rounded-lg"
            placeholder="Project Details"
          />
          <button className="w-full py-4 bg-cyan-600 text-white rounded-full">
            Submit Request
          </button>
        </form>
      </div>
    </section>

     <footer id="contact" className="bg-gray-900 text-gray-400 py-16 text-center">
      <p>Copyright © 2022 Rivuletduo All Rights Reserved.</p>
    </footer>

    </main>
  );
}
