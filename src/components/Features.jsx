const features = [
  {
    title: 'Invoice finance',
    description: 'Unlock working capital by financing unpaid invoices with flexible terms and low fees.'
  },
  {
    title: 'Supply chain lending',
    description: 'Guarantee supplier payments to help your vendors deliver faster and scale reliably.'
  },
  {
    title: 'Quick onboarding',
    description: 'Get approved in minutes with a fully digital process and API-enabled setup.'
  }
];

export default function Features() {
  return (
    <section id="features" className="container py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold">What Qualoan offers</h2>
        <p className="mt-4 text-slate-600">End-to-end supply chain finance solutions to keep your business cash-positive.</p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {features.map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-800">{item.title}</h3>
            <p className="mt-3 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
      <section id="about" className="mt-14 rounded-2xl border border-slate-200 bg-white p-8">
        <h3 className="text-2xl font-semibold">How it works</h3>
        <ol className="mt-4 space-y-3 text-slate-600">
          <li>1. Register your business and connect invoices</li>
          <li>2. Choose financing and terms that fit your cash flow</li>
          <li>3. Receive funds within 24 hours</li>
          <li>4. Repay automatically when invoices are collected</li>
        </ol>
      </section>
    </section>
  );
}
