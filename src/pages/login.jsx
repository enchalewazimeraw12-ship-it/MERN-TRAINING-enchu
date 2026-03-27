import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back</h2>
      <p className="text-slate-500 mb-8">Please enter your details to sign in.</p>
      
      <form className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Email Address</label>
          <input type="email" className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Password</label>
          <input type="password" className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="••••••••" />
        </div>
        <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition shadow-md">Sign In</button>
      </form>
      
      <p className="mt-8 text-center text-slate-600 text-sm">
        Don't have an account? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Sign up</Link>
      </p>
    </div>
  );
}