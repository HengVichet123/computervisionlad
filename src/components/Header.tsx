import { asset } from '../videos'

export function Header() {
  return (
    <header className="header">
      <img src={asset('logo.png')} alt="ComputerVisionLad logo" />
      <div>
        <h1>ComputerVisionLad</h1>
        <p className="sub">Drafts</p>
      </div>
    </header>
  )
}
