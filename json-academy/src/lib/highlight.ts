// Tokenise JSON string and return HTML with span colour classes
export function highlight(json: string): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  return json.replace(
    /("(?:\\.|[^"\\])*")\s*:|("(?:\\.|[^"\\])*")|(-?\d+\.?\d*(?:[eE][+-]?\d+)?)|(\btrue\b|\bfalse\b)|(\bnull\b)/g,
    (_, key, str, num, bool, nil) => {
      if (key)  return `<span class="sk">${esc(key)}</span>:`
      if (str)  return `<span class="ss">${esc(str)}</span>`
      if (num)  return `<span class="sn">${esc(num)}</span>`
      if (bool) return `<span class="sb">${esc(bool)}</span>`
      if (nil)  return `<span class="sl">${esc(nil)}</span>`
      return _
    }
  )
}
