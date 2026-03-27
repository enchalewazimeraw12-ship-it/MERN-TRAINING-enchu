import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm ">
      <Link to="/" className="text-4xl font-black text-inSnow tracking-tighter" class=""><h2 className="text-3xl md:text-5xl font-extrabold">Learning Management System (LMS)</h2></Link>
      <div className="space-x-8 font-medium text-slate-600 flex items-center flex flex-col sm:flex-row gap-4">
        <Link to="/" className="hover:text-indigo-600 transition" class="nav">Home</Link>
        <Link to="/login" className="hover:text-indigo-600 transition" class="nav">Login</Link>
        <Link to="/register" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition" class="nav">Get Started</Link>
      </div>
    </nav>
  );
}