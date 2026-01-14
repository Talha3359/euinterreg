import Link from "next/link";
import Image from "next/image";

const FOOTER_LINKS = [
  {
    title: "Products",
    items: [
      { href: "/cortex", label: "Cortex" },
      { href: "/rpc-api", label: "RPC API" },
      { href: "/smart-wallets", label: "Smart Wallets" },
      { href: "/rollups", label: "Rollups" },
      { href: "/nft-api", label: "NFT API" },
      { href: "/webhooks", label: "Webhooks" },
      { href: "/smart-websockets", label: "Websockets" },
      { href: "/transfers-api", label: "Transfers API" },
      { href: "/token-api", label: "Token API" },
      { href: "/bundler", label: "Bundler API" },
      { href: "/gas-manager", label: "Gas Manager API" },
    ],
  },
  {
    title: "Developers",
    items: [
      { href: "/signup", label: "Sign up" },
      { href: "/status", label: "Status" },
      { href: "/docs", label: "Docs" },
      { href: "/support", label: "Support" },
      { href: "/faucets", label: "Faucets" },
      { href: "/gwei-calculator", label: "Gwei Calculator" },
      { href: "/rpc", label: "Chain Resource Directory" },
      { href: "/chain-request", label: "Request a Chain" },
      { href: "/snapshots", label: "Snapshots" },
    ],
  },
  {
    title: "Community",
    items: [
      { href: "/university", label: "EUInterreg University" },
      { href: "/blog", label: "Blog" },
      { href: "/case-studies", label: "Case Studies" },
      { href: "/overviews", label: "Overviews" },
      { href: "/dapps", label: "Partner Directory" },
      { href: "/events", label: "Events" },
      { href: "/newsletter", label: "Newsletter" },
      { href: "/startup-program", label: "Startup Program" },
    ],
  },
  {
    title: "Company",
    items: [
      { href: "/company", label: "About" },
      { href: "/careers", label: "Careers" },
      { href: "/case-studies", label: "Customers" },
      { href: "/newsroom", label: "Newsroom" },
      { href: "/brand", label: "Press Kit" },
      { href: "/security", label: "Security" },
      { href: "/legal", label: "Legal" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-brand-navy">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <div className="relative h-12 w-12">
                <Image src="/logo.png" alt="EU Interreg" fill className="object-contain" />
              </div>
              <span className="text-sm font-semibold tracking-wide text-white">
                euinterreg.org
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-white/60">
              Whether you&apos;re a public institution or an innovation team, EUInterreg helps you plan, deliver, and report cross-border programs with confidence.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <div className="mt-4 flex flex-col gap-2">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm text-white/70 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} euinterreg.org. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/security" className="text-sm text-white/70 hover:text-white">
              Security
            </Link>
            <Link href="/legal" className="text-sm text-white/70 hover:text-white">
              Legal
            </Link>
            <Link href="/contact" className="text-sm text-white/70 hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
