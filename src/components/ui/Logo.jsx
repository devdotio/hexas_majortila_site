export default function Logo({ light = false, onHome }) {
  return <button className={`brand ${light ? 'brand-light' : ''}`} onClick={onHome} aria-label="Hexa's Majortila home"><img src="/images/hexas-majortila-logo.png" alt="" width="64" height="64"/></button>
}
