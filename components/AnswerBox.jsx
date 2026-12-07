/**
 * AnswerBox — the visible "short answer" block used for AEO.
 *
 * A question-led heading, a 40–70 word direct answer and optional key facts.
 * The className `answer-box` is also referenced by the speakable schema, so
 * answer engines can target this block directly.
 */
export default function AnswerBox({ id = 'short-answer', question, answer, facts = [], note, className = '' }) {
  return (
    <section
      className={`answer-box rounded-4xl border border-brand-100 bg-brand-50/70 p-6 sm:p-8 lg:p-10 ${className}`}
      aria-labelledby={id}
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">The short answer</p>
      <h2 id={id} className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
        {question}
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">{answer}</p>

      {facts.length ? (
        <dl className="mt-6 grid gap-4 border-t border-brand-100 pt-5 sm:grid-cols-3">
          {facts.map((fact) => {
            const [label, value] = Array.isArray(fact) ? fact : [fact.label, fact.value]
            return (
              <div key={label}>
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{label}</dt>
                <dd className="mt-1 text-sm font-bold leading-snug text-ink">{value}</dd>
              </div>
            )
          })}
        </dl>
      ) : null}

      {note ? <p className="mt-5 text-xs leading-relaxed text-muted">{note}</p> : null}
    </section>
  )
}
