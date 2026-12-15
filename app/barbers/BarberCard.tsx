import type { Barber } from "../../data/barbers";
import Icon from "./Icon";
import styles from "./explore.module.css";

type Props = { barber: Barber; slot: Barber["availability"][number] };

export default function BarberCard({ barber, slot }: Props) {
  const { name, slug, neighborhood, services } = barber;
  const price = Math.min(...services.map(service => service.price));

  return (
    <article className={styles.card}>
      <div className={styles.photo} data-barber={slug} />
      <div className={styles.details}>
        <div className={styles.price}>From<strong>€{price}</strong></div>
        <h2>{name}</h2>
        <div className={styles.location}><Icon name="pin" />{neighborhood}</div>
        <div className={styles.slot}>
          <Icon name="calendar" />
          <div>Next appointment<strong>{slot.day}, {slot.time}</strong></div>
        </div>
        <div className={styles.actions}>
          <button disabled title="Booking coming soon">Booking coming soon</button>
          <a href={`/barbers/${slug}`} aria-label={`View profile for ${name}`}>View profile</a>
        </div>
      </div>
    </article>
  );
}
