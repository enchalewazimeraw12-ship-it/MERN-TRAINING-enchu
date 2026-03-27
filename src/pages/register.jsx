import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100 my-10">
      <h2 className="text-3xl font-bold text-slate-900 mb-2">Create an account</h2>
      <p className="text-slate-500 mb-8">Join us to start managing your workflow today.</p>
      
      <form className="space-y-4">
        {/* Full Name Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700">Full Name</label>
          <input 
            type="text" 
            className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
            placeholder="enchu az" 
          />
        </div>
        {/* {gender} */}
        <div>
          <label className="block text-sm font-semibold text-slate-700">Gender</label>
          <select className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition">
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700">Email Address</label>
          <input 
            type="email" 
            className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
            placeholder="enchu@gmail.com" 
          />
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700">Password</label>
          <input 
            type="password" 
            className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
            placeholder="••••••••" 
          />
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-sm font-semibold text-slate-700">Confirm Password</label>
          <input 
            type="password" 
            className="w-full mt-2 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition" 
            placeholder="••••••••" 
          />
        </div>

        {/* Terms & Conditions */}
        <div className="flex items-center gap-2 py-2">
          <input type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500" />
          <span className="text-sm text-slate-600">I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a></span>
        </div>

        <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition shadow-md">
          Create Account
        </button>
      </form>
      
      <p className="mt-8 text-center text-slate-600 text-sm">
        Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Log in</Link>
      </p>
    </div>
  );
}