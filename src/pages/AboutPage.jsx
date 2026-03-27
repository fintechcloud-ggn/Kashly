import MarketingLayout from '../layouts/MarketingLayout';
import heroImage from '../assets/loan-approved-hero.svg';

const points = [
  {
    title: 'Instant Eligibility Check',
    text: 'Know your approved credit limit in minutes with digital checks and smart risk scoring.'
  },
  {
    title: 'Paperless KYC',
    text: 'Complete verification online using PAN, Aadhaar, and business details in one flow.'
  },
  {
    title: 'Fast Disbursal',
    text: 'Approved loans are disbursed quickly so your business does not lose momentum.'
  }
];

export default function AboutPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto w-full max-w-[1280px] px-5 py-14 lg:px-8">
        <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12">
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">About QUA</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
            QUA stands for Quick Urgent Assured. We help businesses access working capital through a digital-first
            lending platform designed for speed, transparency, and trust.
          </p>
          <div className="mt-8 overflow-hidden rounded-3xl bg-[#fff5ef] p-6 md:p-8">
            <img
              src={heroImage}
              alt="Digital lending illustration"
              className="animate-driftX mx-auto w-full max-w-xl object-contain"
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {points.map((item) => (
              <article key={item.title} className="animate-floatY rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-xl font-semibold text-slate-900">{item.title}</h2>
                <p className="mt-3 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
