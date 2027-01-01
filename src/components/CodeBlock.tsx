import { useState } from 'react'

const KEYWORDS = /\b(enable|configure|terminal|interface|hostname|ip|ipv6|address|shutdown|no|router|ospf|network|area|vlan|switchport|mode|access|trunk|encapsulation|dot1q|native|channel-group|spanning-tree|standby|access-list|permit|deny|line|login|password|secret|username|crypto|key|transport|input|ssh|copy|running-config|startup-config|write|show|ping|traceroute|exit|end|description|bandwidth|clock|rate|ntp|server|logging|snmp-server|banner|motd|service|version)\b/gi

function highlight(code: string) {
  return code.split('\n').map((line, index) => {
    if (line.trim().startsWith('!')) return <div key={index} className="tok-comment">{line || ' '}</div>
    const parts: { text: string; kind: string }[] = []
    let cursor = 0
    const pattern = new RegExp(`${KEYWORDS.source}|\\b\\d{1,3}(?:\\.\\d{1,3}){3}(?:\\/\\d{1,2})?\\b|\\b(?:Gi|Fa|Se|Lo|Vl)\\d+(?:\\/\\d+)*\\b`, 'gi')
    for (const match of line.matchAll(pattern)) {
      const start = match.index ?? 0
      if (start > cursor) parts.push({ text: line.slice(cursor, start), kind: '' })
      const text = match[0]
      const kind = /^\d/.test(text) ? 'tok-ip' : /^(Gi|Fa|Se|Lo|Vl)/i.test(text) ? 'tok-if' : 'tok-kw'
      parts.push({ text, kind })
      cursor = start + text.length
    }
    if (cursor < line.length) parts.push({ text: line.slice(cursor), kind: '' })
    return (
      <div key={index}>
        {parts.length ? parts.map((part, partIndex) => <span key={partIndex} className={part.kind}>{part.text}</span>) : ' '}
      </div>
    )
  })
}

export function CodeBlock({ title, code }: { title?: string; code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="codeblock">
      <div className="codeblock-bar">
        <span>{title ?? 'IOS'}</span>
        <button
          className="btn"
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code)
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1400)
            } catch {
              setCopied(false)
            }
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="cli">{highlight(code)}</pre>
    </div>
  )
}
