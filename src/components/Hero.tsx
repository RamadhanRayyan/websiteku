import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-8 inline-block">
          <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-purple-500 p-1 shadow-2xl animate-float">
            <img
              src="/fotoku_11zon.jpg"
              alt="Muhammad Ramadhan Rayyan"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-in">
          Muhammad Ramadhan Rayyan
        </h1>

        <p className="text-xl md:text-2xl text-gray-700 mb-8 animate-fade-in-delay">
          Junior Front-End Developer | Turning Ideas into Beautiful Code
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-delay-2">
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-blue-600"
          >
            Contact Me
          </a>
        </div>

        <a href="#about" className="inline-block animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </a>
      </div>
    </section>
  );
}
