import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="hairlines">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Grand Royale"
          cta={{
            text: "Reserve Your Stay",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="hairlines">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Grand Royale"
          email="stay@grandroyalehotel.com"
          address={[
            "450 Park Avenue",
            "New York, NY 10022"
          ]}
          columns={[
            {
              title: "Experience",
              links: [
                {
                  text: "Suites & Rooms",
                  href: "#pricing"
                },
                {
                  text: "Wellness & Spa",
                  href: "#services"
                },
                {
                  text: "Gourmet Dining",
                  href: "#services"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "Our Heritage",
                  href: "#about"
                },
                {
                  text: "Pre-Arrival FAQ",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Concierge Contact",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Direct Inquiry",
                  href: "#contact-plum-form"
                }
              ]
            }
          ]}
          legal="Grand Royale © 2026. All rights reserved."
          toTopText="Back to top"
          phone=""
        />
      </footer>
    </div>
  );
}
