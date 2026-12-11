import Image from "next/image";
import {
  SiInstagram,
  SiFacebook,
  SiX,
  SiYoutube,
  SiTelegram,
} from "react-icons/si";

const socials = [
  { label: "Instagram", glyph: <SiInstagram /> },
  { label: "Facebook", glyph: <SiFacebook /> },
  { label: "X", glyph: <SiX /> },
  { label: "YouTube", glyph: <SiYoutube /> },
  { label: "Telegram", glyph: <SiTelegram /> },
];

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#" },
  { label: "Sign Up", href: "#" },
];

const helpLinks = [
  { label: "API", href: "#" },
  { label: "Payment Method", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Tutorial Video", href: "#" },
];

const serviceLinks = [
  "Facebook SMM Panel",
  "YouTube SMM Channel",
  "TikTok SMM Channel",
  "X(Twitter) SMM Channel",
  "Telegram SMM Channel",
  "Spotify SMM Channel",
];

const serviceAreas = [
  "SMM Panel BD",
  "SMM Panel UK",
  "SMM Panel India",
  "SMM Panel Indonesia",
  "SMM Panel Thailand",
  "SMM Panel Pakistan",
];

function ColumnHeading({ children }: { children: string }) {
  return (
    <h3 className="text-sm font-semibold text-accent">{children}</h3>
  );
}

function LinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="mt-3 space-y-2.5 text-xs text-white/60">
      {links.map((link) => (
        <li key={link.label}>
          <a className="transition-colors hover:text-accent" href={link.href}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5 text-xs text-white/60">
      {items.map((item) => (
        <li key={item}>
          <a className="transition-colors hover:text-accent" href="#">
            {item}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink font-display text-white">
      <div
        aria-hidden="true"
        className="footer-ambient pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Image
              alt="Inforisen"
              className="h-9 w-auto"
              height={53}
              src="/footer-logo.png"
              width={280}
            />
            <p className="mt-3 text-xs leading-relaxed text-white/60">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:mt-3 md:items-end">
            <p className="text-xs font-semibold text-accent">
              Follow Us On Social Media
            </p>
            <ul className="flex items-center gap-1.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    aria-label={social.label}
                    className="flex size-7 items-center justify-center rounded-lg border border-stone-600/70 bg-stone-900 text-white transition-colors hover:border-accent/60 hover:text-accent"
                    href="#"
                  >
                    {social.glyph}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-accent/20" />

        <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:flex lg:items-start lg:justify-between">
          <div className="lg:max-w-48">
            <ColumnHeading>Address</ColumnHeading>
            <p className="mt-3 text-[10px] leading-6 text-white/60">
              Dakkhin Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
            </p>
            <h3 className="mt-4 text-sm font-semibold text-accent">Email</h3>
            <a
              className="mt-2 block text-[10px] text-white/60 transition-colors hover:text-accent"
              href="mailto:info@dummy.com"
            >
              info@dummy.com
            </a>
          </div>

          <div>
            <ColumnHeading>Quick Links</ColumnHeading>
            <LinkList links={quickLinks} />
          </div>

          <div>
            <ColumnHeading>Help</ColumnHeading>
            <LinkList links={helpLinks} />
          </div>

          <div>
            <ColumnHeading>Our Services</ColumnHeading>
            <TextList items={serviceLinks} />
          </div>

          <div>
            <ColumnHeading>Service Area</ColumnHeading>
            <TextList items={serviceAreas} />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 text-[10px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © Copyright 2026 Inforisen | Owned and Operated by IT OMM | Trade
            License: TRAD/DSCC/010015/2020
          </p>
          <ul className="flex items-center gap-6">
            <li>
              <a className="transition-colors hover:text-accent" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-accent" href="#">
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div className="relative z-10 px-6 pt-9">
          <Image
            alt=""
            aria-hidden="true"
            className="mx-auto block h-auto w-[57vw] select-none"
            height={207}
            src="/footer-bottom.png"
            width={1111}
          />
        </div>
        <Image
          alt=""
          aria-hidden="true"
          className="footer-glass pointer-events-none relative z-0 mt-[3.65vw] block h-auto w-full select-none"
          height={240}
          sizes="100vw"
          src="/glass effect.png"
          width={1920}
        />
      </div>
    </footer>
  );
}
