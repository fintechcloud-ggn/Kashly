import MarketingLayout from '../layouts/MarketingLayout';

export default function LoginPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto w-full max-w-[540px] px-5 py-14 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-4xl font-bold text-slate-900">Login</h1>
          <p className="mt-3 text-slate-600">Access your loan dashboard.</p>
          <form className="mt-8 grid gap-4">
            <input type="email" className="rounded-xl border border-slate-300 p-3" placeholder="Email" />
            <input type="password" className="rounded-xl border border-slate-300 p-3" placeholder="Password" />
            <button className="rounded-xl bg-[#f26d21] px-6 py-3 font-semibold text-white hover:bg-[#dd5d14]">
              Login
            </button>
          </form>
        </div>
      </section>
    </MarketingLayout>
  );
}
