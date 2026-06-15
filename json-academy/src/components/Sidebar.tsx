interface NavItem { id: string; icon: string; label: string; badge?: string }

const ITEMS: NavItem[] = [
  { id: 'formatter', icon: '⊟', label: 'Formatter', badge: 'Active' },
]

const COMING: NavItem[] = [
  { id: 'validator',  icon: '✔', label: 'Validator'    },
  { id: 'viewer',     icon: '⊕', label: 'Tree Viewer'  },
  { id: 'compare',    icon: '⊜', label: 'Diff Compare' },
  { id: 'yaml',       icon: '⇅', label: 'JSON ↔ YAML'  },
  { id: 'csv',        icon: '⊞', label: 'JSON ↔ CSV'   },
  { id: 'typescript', icon: '⟨⟩', label: '→ TypeScript' },
  { id: 'python',     icon: '⌥', label: '→ Python'     },
  { id: 'sql',        icon: '⊗', label: '→ SQL'        },
  { id: 'jwt',        icon: '⚿', label: 'JWT Decoder'  },
]

export default function Sidebar() {
  return (
    <aside className="w-52 flex-shrink-0 bg-surface border-r border-border flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
        <div className="w-8 h-8 bg-ink rounded-lg flex items-center justify-center flex-shrink-0 shadow-btn">
          <span className="text-white font-bold text-[13px] font-mono leading-none">{'{}'}</span>
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold text-ink leading-none tracking-tight">JSON Academy</div>
          <div className="text-[10px] text-inkFaint mt-0.5 font-medium">Developer Toolkit</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        <div>
          <div className="sec-label">Tools</div>
          {ITEMS.map(item => (
            <button key={item.id} className="navitem active w-full text-left">
              <span className="text-sm w-4 text-center leading-none">{item.icon}</span>
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="text-[9px] bg-white/20 text-white font-bold px-1.5 py-0.5 rounded border border-white/20">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div>
          <div className="sec-label">Coming Soon</div>
          <div className="space-y-0.5">
            {COMING.map(item => (
              <div key={item.id} className="navitem opacity-40 cursor-not-allowed">
                <span className="text-sm w-4 text-center leading-none">{item.icon}</span>
                <span className="flex-1 truncate">{item.label}</span>
                <span className="text-[8px] border border-border rounded px-1 py-0.5 text-inkFaint">soon</span>
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border bg-bg">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
          <span className="text-[10px] font-semibold text-inkSub">100% client-side</span>
        </div>
        <p className="text-[10px] text-inkFaint leading-relaxed">
          Your JSON never leaves your browser. Zero data sent to servers.
        </p>
      </div>
    </aside>
  )
}
