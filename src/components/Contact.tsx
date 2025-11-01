import { Mail, Github, Heart } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Get In Touch
        </h2>

        <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a
            href="mailto:rama.rayyan@nusabs.sch.id"
            className="group p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Email</h3>
            <p className="text-blue-600 font-medium">rama.rayyan@nusabs.sch.id</p>
          </a>

          <a
            href="https://github.com/RamadhanRayyan"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Github className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">GitHub</h3>
            <p className="text-purple-600 font-medium">github.com/RamadhanRayyan</p>
          </a>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <p className="text-gray-600 flex items-center justify-center gap-2">
            Made with <Heart className="w-5 h-5 text-red-500 fill-current animate-pulse" /> by Muhammad Ramadhan Rayyan
          </p>
        </div>
      </div>
    </section>
  );
}
