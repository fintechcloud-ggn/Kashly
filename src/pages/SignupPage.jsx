import MarketingLayout from '../layouts/MarketingLayout';

export default function SignupPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto w-full max-w-[720px] px-5 py-14 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-4xl font-bold text-slate-900">Sign Up</h1>
          <p className="mt-3 text-slate-600">Create your account and get pre-approved quickly.</p>
          <form className="mt-8 grid gap-4 md:grid-cols-2">
            <input className="rounded-xl border border-slate-300 p-3" placeholder="First Name" />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Last Name" />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Email" />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Phone" />
            <input className="rounded-xl border border-slate-300 p-3 md:col-span-2" placeholder="Business Name" />
            <input type="password" className="rounded-xl border border-slate-300 p-3 md:col-span-2" placeholder="Create Password" />
            <button className="rounded-xl bg-[#f26d21] px-6 py-3 font-semibold text-white hover:bg-[#dd5d14] md:col-span-2">
              Create Account
            </button>
          </form>
        </div>
      </section>
    </MarketingLayout>
  );
}
