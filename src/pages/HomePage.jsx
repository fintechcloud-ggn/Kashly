import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import MarketingLayout from '../layouts/MarketingLayout';

const heroVideo = '/static/media/WhatsApp%20Video%202026-03-27%20at%2012.27.54%20PM.mp4';

const testimonials = [
  {
    name: 'Aman Verma',
    text: 'Fast processing and transparent terms. Got the funds quickly for my business order.'
  },
  {
    name: 'Kavita Sharma',
    text: 'The digital flow was smooth from start to finish. No branch visits, no paperwork stress.'
  },
  {
    name: 'Rajat Singh',
    text: 'Support team was responsive and disbursal was on time. Exactly what I needed in urgency.'
  }
];

export default function HomePage() {
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Some browsers delay autoplay until enough data is buffered.
      });
    }
  }, []);

  return (
    <MarketingLayout>
      <section className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-5 pb-16 pt-10 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1">
          <video
            ref={heroVideoRef}
            src={heroVideo}
            className="w-full rounded-3xl object-cover shadow-[0_20px_35px_rgba(242,106,62,0.25)]"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>
        <div className="order-1 text-right lg:order-2">
          <h1 className="font-['Quando'] text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
            Fast Loans for Every Urgent Need
          </h1>
          <p className="ml-auto mt-5 max-w-xl text-lg text-slate-600 md:text-xl">
            Quick, digital, and secure loans with instant processing and no hidden surprises.
          </p>
          <Link
            to="/apply"
            className="mt-8 inline-block animate-pulse rounded-full bg-[#f26a3e] px-9 py-3 text-lg font-bold text-white transition hover:bg-[#d95a31]"
          >
            Apply Now
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 lg:px-8">
        <div className="rounded-[34px] bg-[#f26a3e] p-8 text-white md:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-['Quando'] text-3xl font-semibold md:text-4xl">Calculate Your EMI Instantly</h2>
              <p className="mt-4 max-w-lg text-lg text-orange-50">
                Check your estimated monthly repayment in seconds and choose a tenure that matches your budget.
              </p>
            </div>
            <div className="grid gap-4">
              <input className="rounded-lg border-0 p-3 text-slate-700" placeholder="Loan Amount" />
              <input className="rounded-lg border-0 p-3 text-slate-700" placeholder="Interest Rate" />
              <input className="rounded-lg border-0 p-3 text-slate-700" placeholder="Tenure in Months" />
              <Link
                to="/loan-calculator"
                className="rounded-lg bg-[#303030] px-5 py-3 text-center text-base font-semibold text-white hover:bg-black"
              >
                Open Loan Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-[1280px] px-5 lg:px-8">
        <div className="grid gap-6 rounded-[28px] bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)] md:grid-cols-2 md:p-10">
          <div>
            <h2 className="font-['Quando'] text-3xl text-[#f26a3e] md:text-4xl">Why Choose Kashly?</h2>
            <p className="mt-4 text-slate-600">
              We combine digital verification, transparent pricing, and quick support to make borrowing simple.
            </p>
          </div>
          <ul className="space-y-3 text-slate-700">
            <li>Instant eligibility checks and quick approval</li>
            <li>100% online process with paperless KYC</li>
            <li>Flexible repayment options and clear charges</li>
            <li>Dedicated support for every application stage</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-[1280px] px-5 lg:px-8">
        <div className="rounded-[24px] bg-[#f26a3e] p-8 text-center md:p-10">
          <h2 className="text-3xl font-semibold text-[#222] md:text-4xl">Trusted by Growing Businesses</h2>
          <p className="mx-auto mt-3 max-w-2xl text-orange-50">
            Flexible financial support that helps businesses move faster and manage cash flow confidently.
          </p>
          <div className="mt-7 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-bold text-[#222]">10,000+</p>
              <p className="text-sm text-orange-50">Loans Processed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#222]">INR 500 Cr+</p>
              <p className="text-sm text-orange-50">Disbursed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#222]">4.8/5</p>
              <p className="text-sm text-orange-50">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-[1280px] px-5 lg:px-8">
        <h2 className="text-center text-3xl font-semibold text-[#222] md:text-4xl">What Customers Say</h2>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[20px] bg-[#333] p-6 text-left text-white">
              <p className="text-xl font-semibold">{item.name}</p>
              <p className="mt-1 text-amber-400">★★★★★</p>
              <p className="mt-4 text-slate-200">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
