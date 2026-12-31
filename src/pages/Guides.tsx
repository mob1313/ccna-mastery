import { NavLink, useParams } from 'react-router-dom'
import { domains } from '../data/blueprint'
import { guideByLabId, guides } from '../data/guides'
import { labById } from '../data/labs'

export function GuidesPage() {
  return (
    <div>
      <h1>Packet Tracer and CML guides</h1>
      <p className="lede">Every lab has a build-and-verify guide. Packet Tracer is the usual practice tool. CML notes call out where a real IOS image behaves differently.</p>
      <div className="grid cards">
        {guides.map((guide) => (
          <NavLink key={guide.id} to={`/guides/${guide.labId}`} className="card">
            <span className="pill">{domains.find((d) => d.id === guide.domain)?.name ?? guide.domain}</span>
            <h3>{guide.title}</h3>
            <p className="muted">{labById[guide.labId]?.kind === 'troubleshoot' ? 'Break-fix lab' : 'Build lab'}</p>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export function GuidePage() {
  const { labId = '' } = useParams()
  const guide = guideByLabId[labId]
  const lab = labById[labId]
  if (!guide || !lab) {
    return (
      <div className="card">
        <h1>Guide not found</h1>
        <NavLink className="btn primary" to="/guides">Back to guides</NavLink>
      </div>
    )
  }
  return (
    <article>
      <div className="kicker">{lab.kind === 'troubleshoot' ? 'Break-fix' : 'Build'} · Packet Tracer and CML</div>
      <h1>{guide.title}</h1>
      <p className="lede">{guide.topology}</p>
      <p><NavLink className="btn" to={`/labs/${lab.id}`}>Open the simulator lab</NavLink></p>
      <div className="card" style={{ overflowX: 'auto' }}>
        <h2>Addressing</h2>
        <table>
          <thead><tr><th>Device</th><th>Interface</th><th>Address</th></tr></thead>
          <tbody>
            {guide.addressing.map((row) => (
              <tr key={`${row.device}-${row.iface}-${row.address}`}><td>{row.device}</td><td>{row.iface}</td><td className="mono">{row.address}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h2>Packet Tracer steps</h2>
        <ol>{guide.packetTracer.map((step) => <li key={step} style={{ whiteSpace: 'pre-wrap' }}>{step}</li>)}</ol>
      </div>
      <div className="card">
        <h2>Verification</h2>
        <ul>{guide.verify.map((step) => <li key={step} className="mono">{step}</li>)}</ul>
      </div>
      <div className="card">
        <h2>CML differences</h2>
        <ul>{guide.cml.map((step) => <li key={step}>{step}</li>)}</ul>
      </div>
    </article>
  )
}
