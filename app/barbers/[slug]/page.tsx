import { notFound } from "next/navigation";
import "@fontsource/anton/latin-400.css";
import { barbers } from "../../../data/barbers";
import Icon from "../Icon";
import styles from "./profile.module.css";

type Props = { params: Promise<{ slug: string }> };

async function getBarber(params: Props["params"]) {
  const { slug } = await params;
  return barbers.find(barber => barber.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const barber = await getBarber(params);
  return { title: `${barber.name} · ${barber.neighborhood} | Northline` };
}

export default async function Profile({ params }: Props) {
  const { name, neighborhood, slug, services, bio, recentWork, sampleStrip } = await getBarber(params);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="/barbers" className={styles.logo}>Northline</a>
        <span>The multi-barber marketplace<br />in Hamburg</span>
        <a href="/barbers" className={styles.back}>← Explore barbers</a>
        <a href="/barbers#area" aria-label="Find a barber"><Icon name="search" /></a>
      </header>
      <main className={styles.profile}>
        <div className={styles.portrait} data-slug={slug} role="img" aria-label={name} />
        <div className={styles.content}>
          <div className={styles.intro}>
            <div>
              <h1>{name}</h1>
              <div className={styles.location}><Icon name="pin" />{neighborhood}, Hamburg</div>
            </div>
            <button disabled><Icon name="calendar" />Booking coming soon</button>
          </div>
          <dl className={styles.services} aria-label="Services and prices">
            {services.map(service => (
              <div key={service.name}>
                <dt><Icon name="scissors" />{service.name}</dt>
                <dd>€{service.price}</dd>
              </div>
            ))}
          </dl>
          <section>
            <h2>About {name.split(" ")[0]}</h2>
            <p>{bio}</p>
          </section>
          <section>
            <h2>Recent work</h2>
            <div className={styles.gallery}>
              {recentWork.length ? recentWork.map(description => (
                <div key={description} className={sampleStrip ? styles.sample : styles.work}
                  style={sampleStrip ? { backgroundImage: `url(${sampleStrip})` } : undefined}
                  role="img" aria-label={description} />
              )) : (
                <div className={styles.placeholder}><Icon name="scissors" />Portfolio photos coming soon</div>
              )}
            </div>
            {sampleStrip && <small className={styles.note}>AI-generated style samples</small>}
          </section>
        </div>
      </main>
    </div>
  );
}
