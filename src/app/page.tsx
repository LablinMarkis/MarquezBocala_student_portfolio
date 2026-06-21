import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-10">
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Hi, We are <span className="text-black-600">Francine Mae B. Bocala & Lovelyn T. Marquez</span></h1>
        <p className="text-xl mb-6">Student | Aspiring Web Developer</p>
        <p className="text-gray-600 mb-8 max-w-xl">
          We build modern, responsive websites and applications. Passionate about coding, learning new technologies, and solving real-world problems.
        </p>
        <div className="space-x-4">
          <Link href="/projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">View My Work</Link>
          <Link href="/contact" className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-100 transition">Contact Me</Link>
        </div>
      </div>
      <div className="flex-1">
        <Image
          src="/profile.jpg" 
          alt="My Profile Photo"
          width={350}
          height={350}
          className="rounded-full shadow-xl border-4 border-blue-100 mx-auto"
          priority
        />
      </div>
    </section>
  );
};