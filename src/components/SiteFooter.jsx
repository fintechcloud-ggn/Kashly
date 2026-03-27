export default function SiteFooter() {
  return (
    <footer className="mx-2 mb-2 mt-10 rounded-[28px] bg-[#393939] py-10 text-white">
      <div className="mx-auto flex w-full max-w-[980px] flex-col items-center gap-4 px-6 text-center">
        <p className="text-sm text-slate-200">Copyright {new Date().getFullYear()} Kashly. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-semibold">
          <a href="#" className="transition hover:text-[#f26a3e]">Privacy Policy</a>
          <a href="#" className="transition hover:text-[#f26a3e]">Terms & Conditions</a>
          <a href="#" className="transition hover:text-[#f26a3e]">Support</a>
        </div>
        <p className="text-sm text-slate-300">Need help? +91 74288 69656</p>
      </div>
    </footer>
  );
}
