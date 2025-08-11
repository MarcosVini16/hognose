import './Header.css'

export function Header() {
  return (
    <div className="header">
      <h1>Hognose</h1>
      <h4>A Python playground</h4>
      <img src="/src/assets/hognose-icon.png" alt="Hognose Icon" className="logo" />
    </div>
  )
}