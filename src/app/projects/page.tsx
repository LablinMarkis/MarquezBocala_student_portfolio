import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Student Attendance System",
      description: "A web-based system to manage student attendance and generate reports.",
      tech: "HTML, CSS, JavaScript, PHP, MySQL",
      image: "/project1.jpg"
    },
    {
      title: "E-Commerce Website",
      description: "Online store with product listings, cart, and checkout functionality.",
      tech: "React, Node.js, Express",
      image: "/project2.jpg"
    },
    {
      title: "Personal Portfolio Website",
      description: "Responsive portfolio built with modern Next.js and Tailwind CSS.",
      tech: "Next.js, TypeScript, Tailwind CSS",
      image: "/project3.jpg"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-12">Our Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            <Image
              src={project.image}
              alt={project.title}
              width={500}
              height={280}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <p className="text-sm font-medium text-blue-600">Technologies: {project.tech}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}