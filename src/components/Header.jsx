import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="relative bg-white overflow-hidden border-b border-slate-100">
      {/* Background Decoration: Subtle indigo glow in the top-right */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-indigo-50 rounded-full blur-3xl opacity-60" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center">
          {/* Main Title with Gradient Text */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
           Mern class one <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              well come!!!!
            </span>
          </h1>
          
          {/* Subtext */}
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
           The MERN stack is a popular, open-source JavaScript framework used for building dynamic, full-stack web applications. It comprises MongoDB (database), Express.js (backend framework), React (frontend library), and Node.js (server runtime).
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all text-lg"
            >
              Start Building Free
            </Link>
            <button onClick={() => window.open('/MERN Practice Exercise 1.pdf')} class="button" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all text-lg">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}