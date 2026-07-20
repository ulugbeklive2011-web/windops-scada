type SectionPlaceholderProps = {
  title: string
  description: string
}

function SectionPlaceholder({
  title,
  description,
}: SectionPlaceholderProps) {
  return (
    <section className="section-placeholder page-enter">
      <div className="section-placeholder-glow" />

      <span className="section-eyebrow">WINDOPS SCADA</span>
      <h2>{title}</h2>
      <p>{description}</p>

      <div className="placeholder-grid">
        <div className="placeholder-panel" />
        <div className="placeholder-panel" />
        <div className="placeholder-panel placeholder-panel-wide" />
      </div>
    </section>
  )
}

export default SectionPlaceholder