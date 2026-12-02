const meanings = [
  {
    letter: 'S',
    word: 'SYNERGY',
    description: 'Seamless collaboration and integration — design, engineering and strategy moving as one.',
  },
  {
    letter: 'E',
    word: 'ELITE',
    description: 'The best of the best. We accept only the work we can ship at the highest standard.',
  },
  {
    letter: 'T',
    word: 'TEAM',
    description: 'A close-knit group of programmers, designers and strategists behind every launch.',
  },
  {
    letter: 'A',
    word: 'AFFLUENT',
    description: 'High-value craft built to elevate brands and the businesses they serve.',
  },
  {
    letter: 'L',
    word: 'LUXURY',
    description: 'Premium positioning — the kind of work clients are proud to put their name on.',
  },
]

const studioStats = [
  { value: '2019', label: 'FOUNDED IN LAGOS' },
  { value: '5', label: 'CONTINENTS SERVED' },
  { value: '12', label: 'PROJECTS PER YEAR, BY CHOICE' },
]

export default function StudioMeaning() {
  return (
    <section className="studio-meaning" aria-labelledby="studio-meaning-title">
      <div className="studio-meaning-inner">
        <p className="studio-meaning-kicker">[ THE NAME ]</p>
        <h2 id="studio-meaning-title">What <em>SETAL</em> stands for.</h2>
        <div className="studio-meaning-grid">
          {meanings.map(({ letter, word, description }) => (
            <article className="studio-meaning-card" key={letter}>
              <span className="studio-meaning-letter" aria-hidden="true">{letter}</span>
              <h3>{word}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="studio-meaning-stats" aria-label="Studio facts">
          {studioStats.map(({ value, label }) => (
            <div className="studio-meaning-stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
