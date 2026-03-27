import MarketingLayout from '../layouts/MarketingLayout';
import heroImage from '../assets/loan-approved-hero.svg';

export default function ContactPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto w-full max-w-[1280px] px-5 py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h1 className="text-4xl font-bold text-slate-900">Contact Us</h1>
            <p className="mt-4 text-slate-600">Start your loan application with our team.</p>

            <form className="mt-7 grid gap-4">
              <input className="rounded-xl border border-slate-300 p-3" placeholder="Full Name" />
              <input className="rounded-xl border border-slate-300 p-3" placeholder="Email Address" />
              <input className="rounded-xl border border-slate-300 p-3" placeholder="Mobile Number" />
              <input className="rounded-xl border border-slate-300 p-3" placeholder="Business Name" />
              <textarea className="rounded-xl border border-slate-300 p-3" rows="5" placeholder="How can we help?" />
              <button className="rounded-xl bg-[#f26d21] px-6 py-3 font-semibold text-white hover:bg-[#dd5d14]">
                Submit Request
              </button>
            </form>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Reach Us</h2>
            <div className="mt-6 overflow-hidden rounded-2xl bg-[#fff5ef] p-5">
              <img
                src={heroImage}
                alt="Support illustration"
                className="animate-floatY mx-auto w-full max-w-sm object-contain"
              />
            </div>
            <div className="mt-6 space-y-5 text-slate-600">
              <p>
                <strong>Phone:</strong> +91 98765 43210
              </p>
              <p>
                <strong>Email:</strong> support@qua.com
              </p>
              <p>
                <strong>Address:</strong> 5th Floor, Business Hub, MG Road, Bengaluru
              </p>
              <p>
                <strong>Working Hours:</strong> Monday to Saturday, 9:30 AM - 7:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
