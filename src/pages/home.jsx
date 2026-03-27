// src/pages/Home.jsx
import Header from '../components/Header';

export default function Home() {
  return (
    <div className="w-full">
      <Header />
      {/* Other sections like Features, Pricing, etc., go here */}
      <section className="py-20 bg-slate-50">
          <h2 className="text-center text-2xl font-bold text-slate-800">Trusted by developers </h2>
      </section>
    </div>
  );
}