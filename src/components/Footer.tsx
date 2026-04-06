"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 text-lg font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-black text-white">
                A
              </span>
              <span>
                AutoMate <span className="text-orange-500">AI</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {t.footer.description}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              {t.footer.servicesTitle}
            </h4>
            <ul className="mt-4 space-y-3">
              {t.services.items.slice(0, 4).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-zinc-500 transition-colors hover:text-orange-400">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              {t.footer.companyTitle}
            </h4>
            <ul className="mt-4 space-y-3">
              {t.footer.company.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-500 transition-colors hover:text-orange-400">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              {t.footer.legalTitle}
            </h4>
            <ul className="mt-4 space-y-3">
              {t.footer.legal.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-500 transition-colors hover:text-orange-400">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 sm:flex-row">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} AutoMate AI Agency. {t.footer.rights}
          </p>
          <div className="flex gap-4">
            {["X", "LinkedIn", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-zinc-500 transition-colors hover:text-orange-400"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
