import "@fontsource/anton/latin-400.css";
import styles from "./profile.module.css";

export default function MissingBarber() {
  return (
    <main className={styles.missing}>
      <h1>Barber not found</h1>
      <p>This profile is unavailable. Check the link or find another barber in Hamburg.</p>
      <a href="/barbers">← Back to Explore barbers</a>
    </main>
  );
}
