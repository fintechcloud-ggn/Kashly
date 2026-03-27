export default function Contact() {
  return (
    <section id="contact" className="container py-20">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-bold">Talk to our team</h2>
        <p className="mt-3 text-slate-600">Start your application and get a tailored credit line for your business.</p>
        <form className="mt-6 grid gap-4 md:grid-cols-2">
          <input className="rounded-lg border border-slate-300 p-3" placeholder="Name" />
          <input className="rounded-lg border border-slate-300 p-3" placeholder="Email" />
          <input className="rounded-lg border border-slate-300 p-3" placeholder="Company" />
          <input className="rounded-lg border border-slate-300 p-3" placeholder="Phone" />
          <textarea className="md:col-span-2 rounded-lg border border-slate-300 p-3" rows="4" placeholder="Message" />
          <button className="md:col-span-2 rounded-lg bg-brand px-6 py-3 text-white hover:bg-blue-600">Submit</button>
        </form>
      </div>
    </section>
  );
}
