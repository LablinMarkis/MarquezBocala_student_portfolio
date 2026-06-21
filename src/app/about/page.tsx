export default function About() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-10">About Us</h2>
      <div className="bg-white p-8 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold mb-3">Personal Background</h3>
        <p className="mb-6 text-gray-700">
          We are a dedicated Computer Science student from Filamer Christian University Inc. We love creating functional and beautiful web solutions and continuously improving my development skills.
        </p>

        <h3 className="text-xl font-semibold mb-3">Educational Background</h3>
        <ul className="list-disc pl-5 mb-6 text-gray-700">
          <li>Bachelor of Science in Computer Science</li>
          <li>Current Year Level: 3rd Year</li>
          <li>University/College: Filamer Christian University Inc.</li>
        </ul>

        <h3 className="text-xl font-semibold mb-3">Career Goals</h3>
        <p className="mb-6 text-gray-700">
          To become a full-stack developer, contribute to meaningful projects, and build solutions that help businesses and communities grow.
        </p>

        <h3 className="text-xl font-semibold mb-3">Interests & Hobbies</h3>
        <p className="text-gray-700">
          Coding, learning new frameworks, playing strategy games, watching tech tutorials, and contributing to open-source projects.
        </p>
      </div>
    </section>
  );
};