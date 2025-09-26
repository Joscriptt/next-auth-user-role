// import { SiteFooter } from "@/components/layout/site-footer";
// import { NavMobile } from "@/components/layout/mobile-nav";
import { NavMobile } from "@/components/layout/mobile-nav";
import Navbar from "@/components/layout/navbar";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <NavMobile />
      <Navbar scroll={true} />
      <main className="flex-1">{children}</main>
      {/* <SiteFooter /> */}
    </div>
  );
}
