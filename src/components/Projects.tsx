import { ExternalLink, Globe } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      name: 'Pipare Sapan Horisontal',
      url: 'piparesapanhorisontal.com',
      description: 'A modern and responsive website showcasing professional services with clean design and intuitive navigation.',
      tags: ['React', 'Tailwind', 'Responsive'],
    },
    {
      name: 'Personal Portfolio',
      url: 'ramarayyan.my.id',
      description: 'My personal portfolio website featuring my projects, skills, and contact information with a beautiful modern design.',
      tags: ['React', 'JavaScript', 'CSS'],
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <Globe className="w-20 h-20 text-white opacity-80 group-hover:scale-110 transition-transform duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{project.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={`https://${project.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Visit Site
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
