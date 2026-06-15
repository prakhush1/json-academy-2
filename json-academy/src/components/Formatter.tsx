'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { parseJSON, prettyJSON, sortKeys, countKeys, downloadBlob, SAMPLE } from '@/lib/utils'
import { highlight } from '@/lib/highlight'

function useToast() {
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null)
  const show = useCallback((msg: string, ok = true) => {
    setToast({ msg, ok })
    setTimeout(() => setToast(null), 2200)
  }, [])
  return { toast, show }
}

type Indent  = '2' | '4' | '1' | '\t'
type SortDir = 'none' | 'asc' | 'desc'
type Status  = 'idle' | 'valid' | 'invalid'

function LineNumbers({ text }: { text: string }) {
  const count = text ? text.split('\n').length : 1
  return (
    <div className="ln" aria-hidden>
      {Array.from({ length: count }, (_, i) => <div key={i}>{i + 1}</div>)}
    </div>
  )
}

function HighlightPane({ code }: { code: string }) {
  return (
    <div className="flex flex-1 min-h-0 overflow-auto">
      <LineNumbers text={code} />
      <div
        className="flex-1 font-mono text-[11.5px] leading-relaxed p-4 whitespace-pre overflow-auto text-ink"
        dangerouslySetInnerHTML={{ __html: highlight(code) }}
      />
    </div>
  )
}

function ErrorPane({ error, line }: { error: string; line?: number }) {
  return (
    <div className="flex-1 p-5 space-y-3 overflow-auto">
      <div className="flex items-center gap-2 text-red-600 font-semibold text-xs">
        <span className="w-5 h-5 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-[10px] font-bold">✕</span>
        Invalid JSON — fix the errors below
      </div>
      <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 font-mono text-[11px] text-red-700 leading-relaxed">
        {error}
        {line && <div className="mt-1.5 text-red-400 font-sans">↳ Near line {line}</div>}
      </div>
      <div className="bg-zinc-50 border border-border rounded-lg p-3.5 text-xs text-inkSub">
        <p className="font-semibold text-inkSub mb-2">Common causes:</p>
        <ul className="space-y-1 text-inkMuted list-disc list-inside">
          <li>Trailing comma before <code className="font-mono bg-bg px-1 rounded">{'}'}</code> or <code className="font-mono bg-bg px-1 rounded">{']'}</code></li>
          <li>Single quotes instead of double quotes</li>
          <li>Unquoted property keys</li>
          <li>Missing or extra brackets / braces</li>
        </ul>
      </div>
    </div>
  )
}

function EmptyPane() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center select-none p-8">
      <div className="w-14 h-14 rounded-2xl bg-bg border border-border flex items-center justify-center mb-4 shadow-card">
        <span className="text-2xl font-mono text-inkFaint">{'{}'}</span>
      </div>
      <p className="text-xs font-semibold text-inkMuted">Output appears here</p>
      <p className="text-[11px] text-inkFaint mt-1">Press <span className="font-mono bg-bg border border-border rounded px-1">Ctrl+Enter</span> or click Format</p>
    </div>
  )
}

export default function Formatter() {
  const [input,    setInput]    = useState('')
  const [output,   setOutput]   = useState('')
  const [parseErr, setParseErr] = useState<{ msg: string; line?: number } | null>(null)
  const [status,   setStatus]   = useState<Status>('idle')
  const [indent,   setIndent]   = useState<Indent>('2')
  const [sortDir,  setSortDir]  = useState<SortDir>('none')
  const { toast, show } = useToast()
  const taRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!input.trim()) { setStatus('idle'); return }
    setStatus(parseJSON(input).ok ? 'valid' : 'invalid')
  }, [input])

  const indentVal = (i: Indent) => i === '\t' ? '\t' : parseInt(i)

  const format = useCallback(() => {
    if (!input.trim()) { show('Paste some JSON first', false); return }
    const r = parseJSON(input)
    if (!r.ok) { setParseErr({ msg: r.error, line: r.line }); setOutput(''); return }
    let data = r.data
    if (sortDir !== 'none') data = sortKeys(data, sortDir)
    setOutput(prettyJSON(data, indentVal(indent)))
    setParseErr(null)
    show('Formatted successfully')
  }, [input, indent, sortDir, show])

  const minify = useCallback(() => {
    if (!input.trim()) return
    const r = parseJSON(input)
    if (!r.ok) { setParseErr({ msg: r.error, line: r.line }); setOutput(''); return }
    setOutput(JSON.stringify(r.data))
    setParseErr(null)
    show('Minified successfully')
  }, [input, show])

  const clear = () => { setInput(''); setOutput(''); setParseErr(null); setStatus('idle') }

  const copyOutput = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    show('Copied to clipboard')
  }

  const upload = () => {
    const inp = document.createElement('input')
    inp.type = 'file'; inp.accept = '.json,.txt'
    inp.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = ev => setInput(ev.target?.result as string ?? '')
      reader.readAsText(file)
    }
    inp.click()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); format() }
    if ((e.ctrlKey || e.metaKey) && e.key === 'm')     { e.preventDefault(); minify() }
    if (e.key === 'Tab') {
      e.preventDefault()
      const ta = taRef.current!
      const start = ta.selectionStart, end = ta.selectionEnd
      const next = input.slice(0, start) + '  ' + input.slice(end)
      setInput(next)
      requestAnimationFrame(() => { ta.selectionStart = ta.selectionEnd = start + 2 })
    }
  }

  const stats = output
    ? {
        chars: output.length,
        lines: output.split('\n').length,
        keys: countKeys(parseJSON(input).ok ? (parseJSON(input) as { ok: true; data: unknown }).data : null)
      }
    : null

  const statusColor = status === 'valid' ? 'bg-emerald-500' : status === 'invalid' ? 'bg-red-500' : 'bg-zinc-300'
  const statusLabel = status === 'valid' ? 'Valid JSON' : status === 'invalid' ? 'Invalid JSON' : 'Ready'

  return (
    <div className="flex flex-col h-full min-h-0">

      {/* ── Toolbar ── */}
      <div className="toolbar">
        {/* Primary actions */}
        <button onClick={format}  className="btn-primary gap-1.5">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 4h12M2 8h8M2 12h10"/>
          </svg>
          Format
        </button>
        <button onClick={minify}  className="btn-secondary">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8h10M8 3l5 5-5 5"/>
          </svg>
          Minify
        </button>

        <div className="divider" />

        {/* Options */}
        <label className="text-[11px] text-inkFaint font-medium">Indent</label>
        <select value={indent} onChange={e => setIndent(e.target.value as Indent)} className="select-ctrl">
          <option value="2">2 spaces</option>
          <option value="4">4 spaces</option>
          <option value="1">1 space</option>
          <option value="\t">Tab</option>
        </select>

        <label className="text-[11px] text-inkFaint font-medium">Sort</label>
        <select value={sortDir} onChange={e => setSortDir(e.target.value as SortDir)} className="select-ctrl">
          <option value="none">As-is</option>
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>

        <div className="divider" />

        <button onClick={() => setInput(SAMPLE)} className="btn-secondary">Sample</button>
        <button onClick={upload}                 className="btn-secondary">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 1v9M4 5l4-4 4 4M2 12v2a1 1 0 001 1h10a1 1 0 001-1v-2"/>
          </svg>
          Upload
        </button>
        <button onClick={clear} className="btn-ghost">✕ Clear</button>

        {output && (
          <>
            <div className="divider" />
            <button onClick={copyOutput} className="btn-success">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="5" y="5" width="9" height="9" rx="1"/><path d="M3 11H2a1 1 0 01-1-1V2a1 1 0 011-1h8a1 1 0 011 1v1"/>
              </svg>
              Copy
            </button>
            <button onClick={() => downloadBlob(output, 'formatted.json', 'application/json')} className="btn-secondary">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 1v9M4 11l4 4 4-4M2 14h12"/>
              </svg>
              Download
            </button>
          </>
        )}
      </div>

      {/* ── Panels ── */}
      <div className="flex flex-1 gap-3 p-3 min-h-0 overflow-hidden">

        {/* Input panel */}
        <div className="panel flex-1 min-w-0">
          <div className="panel-header">
            <div className="w-2 h-2 rounded-full bg-zinc-400" />
            <span className="flex-1 text-inkSub">Input</span>
            <span className="text-[10px] text-inkFaint font-normal">Paste or upload JSON</span>
          </div>
          <div className="flex flex-1 min-h-0 overflow-hidden">
            <LineNumbers text={input} />
            <textarea
              ref={taRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={'Paste your JSON here…\n\nExample:\n{\n  "name": "Alice",\n  "age": 30\n}'}
              className="editor"
              spellCheck={false}
              aria-label="JSON input"
            />
          </div>
          <div className="statusbar">
            <span className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${statusColor}`} />
              <span className="font-medium">{statusLabel}</span>
            </span>
            {input && <span>{input.length.toLocaleString()} chars</span>}
            {input && <span>{input.split('\n').length} lines</span>}
            <span className="ml-auto text-[10px]">UTF-8</span>
          </div>
        </div>

        {/* Output panel */}
        <div className="panel flex-1 min-w-0">
          <div className="panel-header">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="flex-1 text-inkSub">Output</span>
            {output && (
              <button onClick={copyOutput} className="btn-success py-0.5 px-2 text-[10px] shadow-none">
                Copy
              </button>
            )}
          </div>

          {parseErr
            ? <ErrorPane error={parseErr.msg} line={parseErr.line} />
            : output
            ? <HighlightPane code={output} />
            : <EmptyPane />
          }

          <div className="statusbar">
            {stats ? (
              <>
                <span>{stats.chars.toLocaleString()} chars</span>
                <span>{stats.lines} lines</span>
                <span>{stats.keys} keys</span>
                {output.length < input.length && (
                  <span className="text-emerald-600 font-semibold">
                    −{Math.round((1 - output.length / input.length) * 100)}% minified
                  </span>
                )}
              </>
            ) : <span>—</span>}
            <button
              onClick={() => downloadBlob(output || '', 'formatted.json', 'application/json')}
              disabled={!output}
              className="ml-auto text-[10px] text-inkFaint hover:text-ink disabled:opacity-30 transition-colors"
            >
              ↓ .json
            </button>
          </div>
        </div>
      </div>

      {/* ── Toast ── */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5
                         rounded-xl text-white text-xs font-semibold shadow-lg animate-fade-in
                         ${toast.ok ? 'bg-ink' : 'bg-red-600'}`}
             style={{ animation: 'fadeIn 0.2s ease-out' }}>
          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold
                            ${toast.ok ? 'bg-white/20' : 'bg-white/20'}`}>
            {toast.ok ? '✓' : '✕'}
          </span>
          {toast.msg}
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}
