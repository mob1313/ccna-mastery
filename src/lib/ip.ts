export function parseIpv4(ip: string): number | null {
  const parts = ip.trim().split('.')
  if (parts.length !== 4) return null
  let n = 0
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null
    const v = Number(part)
    if (v > 255) return null
    n = (n << 8) + v
  }
  return n >>> 0
}

export function formatIpv4(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.')
}

export function maskFromPrefix(prefix: number): string {
  if (prefix < 0 || prefix > 32) return '0.0.0.0'
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0
  return formatIpv4(mask)
}

export function prefixFromMask(mask: string): number | null {
  const n = parseIpv4(mask)
  if (n === null) return null
  let bits = 0
  let seenZero = false
  for (let i = 31; i >= 0; i--) {
    const bit = (n >>> i) & 1
    if (bit === 1) {
      if (seenZero) return null
      bits++
    } else {
      seenZero = true
    }
  }
  return bits
}

export function wildcardFromMask(mask: string): string | null {
  const n = parseIpv4(mask)
  if (n === null) return null
  return formatIpv4((~n) >>> 0)
}

export function networkAddress(ip: string, mask: string): string | null {
  const a = parseIpv4(ip)
  const m = parseIpv4(mask)
  if (a === null || m === null) return null
  return formatIpv4((a & m) >>> 0)
}

export function broadcastAddress(ip: string, mask: string): string | null {
  const a = parseIpv4(ip)
  const m = parseIpv4(mask)
  if (a === null || m === null) return null
  return formatIpv4((a | (~m >>> 0)) >>> 0)
}

export function sameSubnet(a: string, b: string, mask: string): boolean {
  const na = networkAddress(a, mask)
  const nb = networkAddress(b, mask)
  return na !== null && na === nb
}

export function isPrivateIpv4(ip: string): boolean {
  const n = parseIpv4(ip)
  if (n === null) return false
  const a = (n >>> 24) & 255
  const b = (n >>> 16) & 255
  if (a === 10) return true
  if (a === 172 && b >= 16 && b <= 31) return true
  if (a === 192 && b === 168) return true
  return false
}

export function normalizeIface(name: string): string {
  const raw = name.trim().toLowerCase().replace(/\s+/g, '')
  const map: [RegExp, string][] = [
    [/^gigabitethernet/, 'Gi'],
    [/^gigabit/, 'Gi'],
    [/^gi/, 'Gi'],
    [/^g/, 'Gi'],
    [/^fastethernet/, 'Fa'],
    [/^fast/, 'Fa'],
    [/^fa/, 'Fa'],
    [/^f/, 'Fa'],
    [/^tengigabitethernet/, 'Te'],
    [/^te/, 'Te'],
    [/^serial/, 'Se'],
    [/^se/, 'Se'],
    [/^s/, 'Se'],
    [/^loopback/, 'Lo'],
    [/^lo/, 'Lo'],
    [/^vlan/, 'Vlan'],
    [/^port-channel/, 'Po'],
    [/^po/, 'Po'],
  ]
  for (const [re, prefix] of map) {
    if (re.test(raw)) {
      const rest = raw.replace(re, '')
      return prefix + rest
    }
  }
  return name
}

export function expandIpv6(addr: string): string | null {
  const clean = addr.trim().toLowerCase()
  if (!clean.includes(':')) return null
  const [head, tail] = clean.split('::')
  if (clean.split('::').length > 2) return null
  const left = head ? head.split(':') : []
  const right = tail !== undefined && clean.includes('::') ? (tail ? tail.split(':') : []) : []
  if (!clean.includes('::')) {
    const parts = clean.split(':')
    if (parts.length !== 8 || parts.some((p) => !/^[0-9a-f]{1,4}$/.test(p))) return null
    return parts.map((p) => p.padStart(4, '0')).join(':')
  }
  if ([...left, ...right].some((p) => !/^[0-9a-f]{1,4}$/.test(p))) return null
  const fill = 8 - left.length - right.length
  if (fill < 0) return null
  const parts = [...left, ...Array(fill).fill('0'), ...right]
  return parts.map((p) => p.padStart(4, '0')).join(':')
}

export function compressIpv6(addr: string): string {
  const full = expandIpv6(addr)
  if (!full) return addr
  const parts = full.split(':').map((p) => p.replace(/^0+/, '') || '0')
  let bestStart = -1
  let bestLen = 0
  let curStart = -1
  let curLen = 0
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === '0') {
      if (curStart < 0) curStart = i
      curLen++
      if (curLen > bestLen) {
        bestLen = curLen
        bestStart = curStart
      }
    } else {
      curStart = -1
      curLen = 0
    }
  }
  if (bestLen < 2) return parts.join(':')
  const left = parts.slice(0, bestStart).join(':')
  const right = parts.slice(bestStart + bestLen).join(':')
  return `${left}::${right}`
}

export function eui64(mac: string, prefix64: string): string | null {
  const hex = mac.replace(/[^0-9a-fA-F]/g, '')
  if (hex.length !== 12) return null
  const first = parseInt(hex.slice(0, 2), 16) ^ 0x02
  const iid = [
    first.toString(16).padStart(2, '0') + hex.slice(2, 4),
    hex.slice(4, 6) + 'ff',
    'fe' + hex.slice(6, 8),
    hex.slice(8, 12),
  ].join(':')
  const base = expandIpv6(prefix64.endsWith('::') ? prefix64 : `${prefix64}::`)
  if (!base) return null
  const net = base.split(':').slice(0, 4).join(':')
  return compressIpv6(`${net}:${iid}`)
}
