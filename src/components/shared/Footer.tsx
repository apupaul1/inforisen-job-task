import Image from "next/image";
import { LogoTelegram } from "@gravity-ui/icons";

function InstagramGlyph() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
    >
      <defs>
        <linearGradient id="footer-instagram" x1="4" x2="20" y1="20" y2="4">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="35%" stopColor="#fa7e1e" />
          <stop offset="65%" stopColor="#d62976" />
          <stop offset="100%" stopColor="#962fbf" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" fill="url(#footer-instagram)" r="10" />
      <rect
        height="9"
        rx="2.6"
        stroke="#fff"
        strokeWidth="1.5"
        width="9"
        x="7.5"
        y="7.5"
      />
      <circle cx="12" cy="12" r="2.2" stroke="#fff" strokeWidth="1.5" />
      <circle cx="15.4" cy="8.7" fill="#fff" r="0.9" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
      <circle cx="12" cy="12" fill="#1877f2" r="10" />
      <path
        d="M13.6 21v-7h2.3l.4-2.8h-2.7V9.5c0-.8.2-1.4 1.4-1.4h1.5V5.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.9H8.2V14h2.4v7h3Z"
        fill="#fff"
      />
    </svg>
  );
}

function XGlyph() {
  return (
    <svg aria-hidden="true" className="size-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2l7.3-8.3L2 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.2h1.7L7.5 4.7H5.7l10.9 14.5Z" />
    </svg>
  );
}

function YoutubeGlyph() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
      <circle cx="12" cy="12" fill="#f5f5f4" r="10" />
      <path d="M10 8.2v7.6l6.2-3.8L10 8.2Z" fill="#1c1917" />
    </svg>
  );
}

function TelegramGlyph() {
  return (
    <span className="flex size-5 items-center justify-center rounded-full bg-linear-to-br from-sky-600 to-sky-400 text-white">
      <LogoTelegram className="size-4" />
    </span>
  );
}

const socials = [
  { label: "Instagram", glyph: <InstagramGlyph /> },
  { label: "Facebook", glyph: <FacebookGlyph /> },
  { label: "X", glyph: <XGlyph /> },
  { label: "YouTube", glyph: <YoutubeGlyph /> },
  { label: "Telegram", glyph: <TelegramGlyph /> },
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
          className="footer-glass pointer-events-none relative z-0 -mt-[3.65vw] block h-auto w-full select-none"
          height={240}
          sizes="100vw"
          src="/glass effect.png"
          width={1920}
        />
      </div>
    </footer>
  );
}
