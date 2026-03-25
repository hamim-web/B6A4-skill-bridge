import Link from "next/link";

const footerLinks = {
  platform: [
    { label: "Browse Tutors", href: "/tutors" },
    { label: "Become a Tutor", href: "/register" },
    { label: "Student Dashboard", href: "/dashboard" },
  ],
  support: [
    { label: "How it works", href: "/about" },
    { label: "Contact", href: "/about" },
    { label: "FAQ", href: "/about" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container grid gap-8 px-4 py-10 md:grid-cols-3 md:px-0">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-900">SkillBridge</h3>
          <p className="text-sm text-slate-600">
            Connect with expert tutors and grow your skills with confidence.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900">
            Platform
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            {footerLinks.platform.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-blue-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900">
            Support
          </h4>
          <ul className="space-y-2 text-sm text-slate-600">
            {footerLinks.support.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-blue-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} SkillBridge. All rights reserved.
      </div>
    </footer>
  );
}
