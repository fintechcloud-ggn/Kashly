export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-400 via-cyan-400 to-blue-500 text-white">
      <div className="container grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Digital lending for businesses that move fast
          </h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">
            Qualoan provides invoice financing, supply chain lending, and working capital solutions with realtime decisioning and lightning-fast disbursement.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 shadow hover:bg-slate-100"
            >
              Apply Now
            </a>
            <a
              href="#features"
              className="rounded-lg border border-white/70 px-6 py-3 font-semibold text-white hover:bg-white/20"
            >
              Learn More
            </a>
          </div>
        </div>
        <div className="rounded-3xl border border-white/30 bg-white/20 p-8 backdrop-blur backdrop-saturate-150">
          <h2 className="text-xl font-semibold">Quick Estimator</h2>
          <form className="mt-4 space-y-4 text-slate-800">
            <input className="w-full rounded-lg border border-white p-3" placeholder="Company name" />
            <input className="w-full rounded-lg border border-white p-3" placeholder="Invoice amount" />
            <button className="w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white hover:bg-blue-700">
              Estimate funding
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
