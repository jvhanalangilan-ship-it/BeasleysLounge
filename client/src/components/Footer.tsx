import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const socialLinks = [
  { icon: SiFacebook, href: "#", label: "Facebook" },
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiX, href: "#", label: "X (Twitter)" },
];

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <button
              onClick={() => scrollToSection("#")}
              className="inline-block"
              data-testid="link-footer-home"
            >
              <span className="font-serif text-2xl font-bold">Beasley's</span>
            </button>
            <p className="mt-4 text-background/70 max-w-md leading-relaxed">
              Where Indian spices meet classic comfort. Join us for an
              unforgettable dining experience in our cozy lounge atmosphere.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-background/70 hover:text-background transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Hours</h4>
            <ul className="space-y-2 text-background/70 text-sm">
              <li className="flex justify-between gap-4">
                <span>Mon</span>
                <span>Closed</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Tue-Wed</span>
                <span>4PM-10PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Thu</span>
                <span>4PM-11PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Fri-Sat</span>
                <span>4PM-12AM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sun</span>
                <span>12PM-9PM</span>
              </li>
            </ul>
            <div className="mt-6 text-sm text-background/70">
              <p>123 Main Street</p>
              <p>Downtown District, NY 10001</p>
              <p className="mt-2">(123) 456-7890</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 text-center text-background/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Beasley's Lounge &amp; Grill. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
