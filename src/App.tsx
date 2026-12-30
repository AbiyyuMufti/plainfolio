import {
  earlierRoles,
  education,
  industry,
  profile,
  robotics,
  skills,
  smallerProjects,
  software,
  type Entry,
} from './content'

const NAV = [
  ['Robotics', 'robotics'],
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

function Project({ entry }: { entry: Entry }) {
  return (
    <article className="project">
      <h3>{entry.title}</h3>
      <p className="meta">{entry.when}</p>
      {entry.context && <p className="meta">{entry.context}</p>}
      <Details entry={entry} />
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

      <main id="main" className="wrap">
        <p className="interest">{profile.interest}</p>

        <section id="robotics">
          <h2>Robotics and control</h2>
          <div className="projects">
            {robotics.map((entry) => (
              <Project key={entry.title} entry={entry} />
            ))}
          </div>
          <h3 className="sub">Smaller projects</h3>
          <div className="projects small">
            {smallerProjects.map((entry) => (
              <Project key={entry.title} entry={entry} />
            ))}
          </div>
        </section>

        <section id="industry">
          <h2>Industrial IoT</h2>
          <p className="lead">
            Client projects as an IoT Application Engineer at CAD-IT Consultants, Bandung, since September 2022.
          </p>
          {industry.map((entry) => (
            <Row key={entry.title} entry={entry} />
          ))}
        </section>

        <section id="software">
          <h2>Software I made</h2>
          <div className="projects small">
            {software.map((entry) => (
              <Project key={entry.title} entry={entry} />
            ))}
          </div>
        </section>

        <section id="background">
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
