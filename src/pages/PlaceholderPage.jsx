import { Link } from 'react-router-dom';

export default function PlaceholderPage({ title }) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        <p className="mt-4 text-slate-600">This route is ready. Tell me what content you want here and I will build it.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-[#f26d21] px-5 py-3 font-semibold text-white hover:bg-[#dd5d14]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
