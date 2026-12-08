export default function SectionHeading({ eyebrow, title, description }) {
  return <div className="mb-12 max-w-2xl"><p className="section-kicker">{eyebrow}</p><h2 className="section-title">{title}</h2>{description && <p className="mt-4 leading-7 text-slate-400">{description}</p>}</div>
}
