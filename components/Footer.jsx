import Image from "next/image";
import Link from "next/link";
import { FaYoutube, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const links = [
  { href: "/", name: "Home" },
  { href: "/", name: "Explore" },
  { href: "/", name: "About" },
  { href: "/", name: "Menu" },
  { href: "/", name: "Contact" },
];

const socials = [
  { name: "YouTube", Icon: FaYoutube },
  { name: "Facebook", Icon: FaFacebookF },
  { name: "X", Icon: FaXTwitter },
  { name: "Instagram", Icon: FaInstagram },
];

const Footer = () => {
  return (
    <footer className="bg-footer bg-cover bg-no-repeat pt-16 pb-8 relative text-white">
      {/* overlay */}
      <div className="absolute w-full h-full bg-black/[0.90] z-10 top-0"></div>

      <div className="container mx-auto z-20 relative">
        <div className="flex flex-col items-center justify-center gap-14">
          {/* logo */}
          <Link href="/" className="relative w-[120px] h-[50px] mx-auto">
            <Image src="/assets/logo.svg" fill alt="Zenbrew" className="object-contain" />
          </Link>

          {/* nav */}
          <nav className="flex flex-col lg:flex-row gap-8 lg:gap-12 justify-center items-center text-sm font-semibold uppercase tracking-widest">
            {links.map((link, index) => (
              <Link href={link.href} key={index} className="hover:text-accent transition-all">
                {link.name}
              </Link>
            ))}
          </nav>

          {/* social icons */}
          <div className="flex gap-6">
            {socials.map(({ name, Icon }) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* copyright */}
        <div className="border-t border-white/10 mt-14 pt-8 text-center text-sm text-white/60">
          &copy; 2026 Zenbrew. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;