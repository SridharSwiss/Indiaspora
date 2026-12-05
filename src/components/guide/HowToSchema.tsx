/** HowTo structured data for step-by-step guides (English text; schema only, nothing visible). */
export default function HowToSchema({ name, steps, totalTime }: { name: string; steps: { name: string; text: string; url?: string }[]; totalTime?: string }) {
  const ld = {
    "@context": "https://schema.org", "@type": "HowTo", name, ...(totalTime ? { totalTime } : {}),
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text, ...(s.url ? { url: s.url } : {}) })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />;
}
