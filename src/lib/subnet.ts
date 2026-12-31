import { broadcastAddress, formatIpv4, maskFromPrefix, networkAddress, parseIpv4, prefixFromMask } from './ip'

export interface SubnetProblem {
  id: string
  kind: 'network' | 'broadcast' | 'hosts' | 'mask' | 'prefix' | 'belong' | 'vlsm'
  prompt: string
  answer: string
  explain: string
  choices?: string[]
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pick<T>(items: T[]): T {
  return items[rand(0, items.length - 1)]
}

export function usableHosts(prefix: number): number {
  if (prefix >= 31) return prefix === 31 ? 2 : 1
  return 2 ** (32 - prefix) - 2
}

export function generateSubnetProblem(kind?: SubnetProblem['kind']): SubnetProblem {
  const selected = kind ?? pick(['network', 'broadcast', 'hosts', 'mask', 'prefix', 'belong', 'vlsm'] as const)
  const prefix = rand(16, 30)
  const mask = maskFromPrefix(prefix)
  const block = 2 ** (32 - prefix)
  const base = (parseIpv4('10.0.0.0')! + rand(0, 200) * 256 + rand(0, 200)) >>> 0
  const hostBits = rand(1, Math.max(1, 32 - prefix - 1))
  const ipNum = (base & (0xffffffff << (32 - prefix))) + hostBits
  const ip = formatIpv4(ipNum >>> 0)
  const network = networkAddress(ip, mask)!
  const broadcast = broadcastAddress(ip, mask)!
  const id = `${selected}-${Date.now()}-${rand(1000, 9999)}`

  if (selected === 'network') {
    return {
      id,
      kind: selected,
      prompt: `What is the network address of ${ip}/${prefix}?`,
      answer: network,
      explain: `A /${prefix} mask is ${mask}. The block size is ${block}. ${ip} falls in the subnet that starts at ${network}.`,
    }
  }
  if (selected === 'broadcast') {
    return {
      id,
      kind: selected,
      prompt: `What is the broadcast address of the subnet that contains ${ip}/${prefix}?`,
      answer: broadcast,
      explain: `The subnet is ${network}/${prefix}. The last address in a block of ${block} addresses is ${broadcast}.`,
    }
  }
  if (selected === 'hosts') {
    const hosts = String(usableHosts(prefix))
    return {
      id,
      kind: selected,
      prompt: `How many usable host addresses are in a /${prefix} subnet?`,
      answer: hosts,
      explain: `A /${prefix} has ${32 - prefix} host bits, so 2^${32 - prefix} = ${2 ** (32 - prefix)} addresses. Subtract the network and broadcast addresses to get ${hosts} usable hosts.`,
    }
  }
  if (selected === 'mask') {
    return {
      id,
      kind: selected,
      prompt: `What dotted-decimal mask corresponds to /${prefix}?`,
      answer: mask,
      explain: `/${prefix} means ${prefix} network bits. That mask is ${mask}.`,
    }
  }
  if (selected === 'prefix') {
    const p = prefixFromMask(mask)!
    return {
      id,
      kind: selected,
      prompt: `What prefix length is the mask ${mask}?`,
      answer: `/${p}`,
      explain: `${mask} has ${p} consecutive network bits, written /${p}.`,
    }
  }
  if (selected === 'belong') {
    const yes = Math.random() > 0.45
    const other = formatIpv4((parseIpv4(network)! + (yes ? rand(1, block - 2) : block + rand(1, 20))) >>> 0)
    return {
      id,
      kind: selected,
      prompt: `Does ${other} belong to the subnet ${network}/${prefix}? Answer yes or no.`,
      answer: yes ? 'yes' : 'no',
      explain: yes
        ? `${other} is between ${network} and ${broadcast}, so it is in ${network}/${prefix}.`
        : `${other} is outside ${network} through ${broadcast}, so it is not in that subnet.`,
    }
  }

  const need = pick([10, 25, 50, 100])
  let p = 30
  while (usableHosts(p) < need && p > 8) p--
  return {
    id,
    kind: 'vlsm',
    prompt: `A LAN needs at least ${need} usable host addresses. What is the longest prefix (smallest subnet) that still fits? Answer like /24.`,
    answer: `/${p}`,
    explain: `/${p} provides ${usableHosts(p)} usable hosts, which covers ${need}. The next longer prefix, /${p + 1}, provides only ${usableHosts(p + 1)}.`,
  }
}

export function answersMatch(given: string, expected: string): boolean {
  const a = given.trim().toLowerCase().replace(/\s+/g, '')
  const b = expected.trim().toLowerCase().replace(/\s+/g, '')
  if (a === b) return true
  if (a.replace(/^\//, '') === b.replace(/^\//, '')) return true
  return false
}
