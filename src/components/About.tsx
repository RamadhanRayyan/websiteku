import { Code2, Palette, Zap } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'React', icon: Code2, color: 'from-blue-400 to-blue-600' },
    { name: 'HTML', icon: Code2, color: 'from-orange-400 to-orange-600' },
    { name: 'CSS', icon: Palette, color: 'from-pink-400 to-pink-600' },
    { name: 'Tailwind', icon: Zap, color: 'from-cyan-400 to-cyan-600' },
    { name: 'JavaScript', icon: Code2, color: 'from-yellow-400 to-yellow-600' },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              Hi, I'm <span className="font-semibold text-blue-600">Muhammad Ramadhan Rayyan</span>,
              a 10th-grade student and Junior Front-End Developer passionate about building clean,
              interactive, and visually appealing websites.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I love working with modern web technologies to bring creative ideas to life.
              Every project is an opportunity to learn something new and push the boundaries
              of what's possible on the web.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-800">My Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="group p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-gray-800">{skill.name}</h4>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
