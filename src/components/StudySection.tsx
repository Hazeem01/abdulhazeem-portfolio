export function StudySection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="study-section split"><h2>{title}</h2><div className="prose-block">{children}</div></section>;
}
