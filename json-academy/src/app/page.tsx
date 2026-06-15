import Sidebar from '@/components/Sidebar'
import Formatter from '@/components/Formatter'

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-bg">

      {/* ════════════════════════════════════════
          HEADER
      ════════════════════════════════════════ */}
      <header className="flex-shrink-0 bg-surface border-b border-border shadow-header z-30">
        <div className="flex items-center justify-between px-5 h-[54px]">

          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-ink rounded-lg flex items-center justify-center shadow-btn flex-shrink-0">
              <span className="text-white font-bold text-[12px] font-mono leading-none">{'{}'}</span>
            </div>
            <span className="text-[15px] font-bold text-ink tracking-tight">JSON Academy</span>
            <span className="hidden md:inline-flex items-center gap-1 ml-1 text-[10px] font-semibold
                             text-inkFaint border border-border rounded-full px-2 py-0.5 bg-bg">
              v1.0
            </span>
          </div>

          {/* Center: Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: 'Formatter', active: true },
              { label: 'Tools', badge: '8' },
              { label: 'Docs' },
              { label: 'Changelog' },
            ].map(item => (
              <a
                key={item.label}
                href="#"
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all
                  ${item.active
                    ? 'text-ink bg-bg border border-border shadow-btn'
                    : 'text-inkMuted hover:text-ink hover:bg-bg'
                  }`}
              >
                {item.label}
                {item.badge && (
                  <span className="text-[9px] font-bold bg-ink text-white px-1.5 py-0.5 rounded-full leading-none">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Right: Badges + CTA */}
          <div className="flex items-center gap-2.5">
            <span className="hidden lg:flex items-center gap-1.5 text-[11px] text-inkMuted
                             bg-bg border border-border rounded-lg px-2.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              No data sent to servers
            </span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-[12px] font-semibold text-inkSub
                         border border-border rounded-lg px-3 py-1.5 bg-surface hover:bg-bg
                         hover:text-ink transition-all shadow-btn"
            >
              {/* GitHub SVG icon */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483
                         0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608
                         1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338
                         -2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65
                         0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296
                         2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688
                         0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012
                         2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>

        {/* Sub-header strip */}
        <div className="flex items-center gap-3 px-5 py-1.5 bg-bg border-t border-border">
          <span className="text-[11px] font-semibold text-inkSub">JSON Formatter</span>
          <span className="text-inkFaint">·</span>
          <span className="text-[11px] text-inkMuted">Beautify · Minify · Sort Keys · Syntax Highlighting · Validate</span>
          <div className="ml-auto flex items-center gap-4 text-[10px] text-inkFaint">
            <span><kbd className="kbd">Ctrl+Enter</kbd> format</span>
            <span><kbd className="kbd">Ctrl+M</kbd> minify</span>
            <span className="hidden md:inline"><kbd className="kbd">Tab</kbd> indent</span>
          </div>
        </div>
      </header>

      {/* ════════════════════════════════════════
          BODY
      ════════════════════════════════════════ */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar />
        <main className="flex flex-col flex-1 min-w-0 overflow-hidden bg-bg">
          <Formatter />
        </main>
      </div>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer className="flex-shrink-0 bg-surface border-t border-border z-10">
        <div className="flex items-center justify-between px-5 py-2.5">

          {/* Left: brand */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-ink rounded flex items-center justify-center">
                <span className="text-white font-bold text-[9px] font-mono leading-none">{'{}'}</span>
              </div>
              <span className="text-[11px] font-semibold text-inkSub tracking-tight">JSON Academy</span>
            </div>
            <span className="hidden sm:inline text-inkFaint text-[10px]">—</span>
            <span className="hidden sm:inline text-[11px] text-inkFaint">
              Free JSON tools for developers
            </span>
          </div>

          {/* Center: links */}
          <div className="hidden md:flex items-center gap-4 text-[11px] text-inkMuted">
            {['Formatter', 'Docs', 'GitHub', 'Privacy'].map(link => (
              <a key={link} href="#" className="hover:text-ink transition-colors">{link}</a>
            ))}
          </div>

          {/* Right: status + copyright */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-inkFaint">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              All systems operational
            </div>
            <span className="text-[10px] text-inkFaint">
              © {new Date().getFullYear()} JSON Academy
            </span>
          </div>
        </div>
      </footer>

    </div>
  )
}
