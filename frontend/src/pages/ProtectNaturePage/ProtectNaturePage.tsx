import './ProtectNaturePage.css'

function ProtectNaturePage() {
  return (
    <section className="protect-page" id="protect-nature" aria-labelledby="protect-title">
      <div className="protect-content">
        <p className="eyebrow">Protect Nature</p>
        <h1 id="protect-title">The Lands Council</h1>
        <p>
          The Lands Council works to preserve and revitalize Inland Northwest
          forests, water, and wildlife through advocacy, education, effective
          action, and community engagement.
        </p>
        <a href="https://landscouncil.org/" target="_blank" rel="noopener noreferrer">
          Visit The Lands Council <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}

export default ProtectNaturePage
