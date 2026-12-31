import {
  earlierRoles,
  education,
  industry,
  featured,
  profile,
  skills,
  smallerProjects,
  software,
  type CaseStudy,
  type Entry,
} from './content'

const NAV = [
  ['Projects', 'projects'],
  ['Industry', 'industry'],
  ['Software', 'software'],
  ['Background', 'background'],
]

const asset = (path: string) => import.meta.env.BASE_URL + path

function Details({ entry }: { entry: Entry }) {
  return (
    <>
      <p>{entry.text}</p>
      {entry.part && (
        <p>
          <strong>My part:</strong> {entry.part}
        </p>
      )}
      {entry.images?.map((image) => (
        <img key={image.src} src={asset(image.src)} alt={image.alt} loading="lazy" />
      ))}
      <ul className="tags" aria-label="Tools used">
        {entry.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {entry.links && (
        <p className="links">
          {entry.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      )}
    </>
  )
}

function Feature({ entry }: { entry: CaseStudy }) {
  const { images = [], facts, story, video, ...rest } = entry
  const heading = (
    <div>
      <h2>{entry.title}</h2>
      <p className="meta">{entry.when}</p>
      {entry.context && <p className="meta">{entry.context}</p>}
    </div>
  )
  if (!story) {
    return (
      <article className={images.length ? 'feature' : 'feature text-only'}>
        {images.map((image) => (
          <img key={image.src} src={asset(image.src)} alt={image.alt} loading="lazy" />
        ))}
        {heading}
        <div>
          <Details entry={rest} />
        </div>
      </article>
    )
  }
  return (
    <article className="case">
      <div className="wrap">
        <div className="case-top">
          {heading}
          <div>
            <Details entry={rest} />
          </div>
        </div>
        {facts && (
          <dl className="facts">
            {facts.map(([value, label]) => (
              <div key={label}>
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="media">
          {video && (
            <video controls muted loop playsInline preload="none" poster={asset(video.poster)} aria-label={video.alt}>
              <source src={asset(video.src)} type="video/mp4" />
            </video>
          )}
          {images.map((image) => (
            <img key={image.src} src={asset(image.src)} alt={image.alt} loading="lazy" />
          ))}
        </div>
        <div className="story">
          {story.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

function Row({ entry }: { entry: Entry }) {
  return (
    <article className="row">
      <div>
        <h3>{entry.title}</h3>
        <p className="meta">{entry.when}</p>
        {entry.context && <p className="meta">{entry.context}</p>}
      </div>
      <div>
        <Details entry={entry} />
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="hero">
        <header className="wrap bar">
          <a className="brand" href="#top" id="top">
            {profile.shortName}
          </a>
          <nav aria-label="Sections">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </header>
        <div className="wrap hero-text">
          <div className="identity">
            <img src={asset(profile.photo.src)} alt={profile.photo.alt} width={112} height={112} />
            <p className="name">{profile.name}</p>
          </div>
          <h1>{profile.headline}</h1>
          <p className="intro">{profile.intro}</p>
          <p className="actions">
            {profile.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </div>

      <img className="cover" src={asset(profile.cover.src)} alt={profile.cover.alt} width={2000} height={1125} />

      <main id="main">
        <div id="projects">
          {featured.map((entry) =>
            entry.story ? (
              <Feature key={entry.title} entry={entry} />
            ) : (
              <div className="wrap" key={entry.title}>
                <Feature entry={entry} />
              </div>
            ),
          )}
        </div>

        <p className="wrap interest">{profile.interest}</p>

        <section id="industry" className="wrap">
          <h2>Industrial IoT</h2>
          <p className="lead">
            Client projects as an IoT Application Engineer at CAD-IT Consultants, Bandung, since September 2022.
          </p>
          {industry.map((entry) => (
            <Row key={entry.title} entry={entry} />
          ))}
        </section>

        <section id="software" className="wrap">
          <h2>Software I made</h2>
          {software.map((entry) => (
            <Row key={entry.title} entry={entry} />
          ))}
        </section>

        <section id="more" className="wrap">
          <h2>More projects</h2>
          {smallerProjects.map((entry) => (
            <Row key={entry.title} entry={entry} />
          ))}
        </section>

        <section id="background" className="wrap">
          <h2>Background</h2>
          <h3 className="sub">Education</h3>
          {education.map((item) => (
            <div className="row" key={item.title}>
              <div>
                <h4>{item.title}</h4>
                <p className="meta">{item.when}</p>
              </div>
              <p>{item.text}</p>
            </div>
          ))}
          <h3 className="sub">Earlier roles and teaching</h3>
          {earlierRoles.map((item) => (
            <div className="row" key={item.title}>
              <div>
                <h4>{item.title}</h4>
                <p className="meta">{item.when}</p>
              </div>
              <p>{item.text}</p>
            </div>
          ))}
          <h3 className="sub">Skills and languages</h3>
          <dl>
            {skills.map((skill) => (
              <div className="row" key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>The best way to reach me is LinkedIn.</p>
          <p className="actions">
            {profile.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </footer>
    </>
  )
}
