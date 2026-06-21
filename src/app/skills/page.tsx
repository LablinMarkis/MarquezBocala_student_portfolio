export default function Skills() {

  const programmingLanguages = [
    '✅ JavaScript / TypeScript',
    '✅ Python',
    '✅ Java',
    '✅ PHP',
  ]
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-12">My Skills</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Programming Languages */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Programming Languages</h3>
          <ul className="space-y-2">
            {programmingLanguages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </div>

        {/* Frameworks & Libraries */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Frameworks & Libraries</h3>
          <ul className="space-y-2">
            <li>✅ Next.js / React</li>
            <li>✅ Tailwind CSS</li>
            <li>✅ Node.js / Express</li>
            <li>✅ Bootstrap</li>
          </ul>
        </div>

        {/* Databases */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Databases</h3>
          <ul className="space-y-2">
            <li>✅ MySQL</li>
            <li>✅ SQLite</li>
          </ul>
        </div>

        {/* Tools */}
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold mb-4 text-blue-600">Development Tools</h3>
          <ul className="space-y-2">
            <li>✅ Git & GitHub</li>
            <li>✅ VS Code</li>
            <li>✅ Docker</li>
            <li>✅ Postman</li>
          </ul>
        </div>
      </div>
    </section>
  );
};