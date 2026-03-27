import MarketingLayout from '../layouts/MarketingLayout';

const repayVideo = '/static/media/WhatsApp%20Video%202026-03-27%20at%2012.27.54%20PM.mp4';

export default function RepayPage() {
  return (
    <MarketingLayout>
      <section className="mx-auto w-full max-w-[720px] px-5 py-14 lg:px-8">
        <video
          src={repayVideo}
          className="mb-8 w-full rounded-3xl"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
          <h1 className="text-4xl font-bold text-slate-900">Repay Now</h1>
          <p className="mt-4 text-slate-600">Enter your loan details and complete repayment securely.</p>

          <form className="mt-8 grid gap-4">
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Loan Account Number" />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Registered Mobile Number" />
            <input className="rounded-xl border border-slate-300 p-3" placeholder="Repayment Amount (INR)" />
            <select className="rounded-xl border border-slate-300 p-3">
              <option>Choose Payment Method</option>
              <option>UPI</option>
              <option>Net Banking</option>
              <option>Debit Card</option>
            </select>
            <button className="rounded-xl bg-[#f26d21] px-6 py-3 font-semibold text-white hover:bg-[#dd5d14]">
              Pay Securely
            </button>
          </form>
        </div>
      </section>
    </MarketingLayout>
  );
}
