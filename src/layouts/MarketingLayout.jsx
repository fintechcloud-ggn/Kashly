import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="pt-[96px]">{children}</main>
      <SiteFooter />
    </div>
  );
}
