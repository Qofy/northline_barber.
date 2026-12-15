"use client";

import { useState } from "react";
import "@fontsource/anton/latin-400.css";
import { barbers } from "../../data/barbers";
import BarberCard from "./BarberCard";
import Icon from "./Icon";
import styles from "./explore.module.css";

const filters = [
  { key: "area", label: "Neighborhood", icon: "pin", initial: "Hamburg",
    options: barbers.map(b => b.neighborhood) },
  { key: "service", label: "Service", icon: "scissors", initial: "All services",
    options: barbers.flatMap(b => b.services.map(s => s.name)) },
  { key: "day", label: "Date", icon: "calendar", initial: "Any date",
    options: barbers.flatMap(b => b.availability.map(slot => slot.day)) },
] as const;

const defaults = { area: "", service: "", day: "" };

export default function Explore() {
  const [values, setValues] = useState(defaults);
  const { area, service, day } = values;
  const results = barbers.flatMap(barber => {
    if (area && barber.neighborhood !== area) return [];
    if (service && !barber.services.some(s => s.name === service)) return [];
    const slot = barber.availability.find(s => !day || s.day === day);
    return slot ? [<BarberCard key={barber.slug} barber={barber} slot={slot} />] : [];
  });

  return (
    <div className={styles.explore}>
      <header className={styles.header}>
        <a href="/" className={styles.brand}>Northline</a>
        <a href="/barbers" aria-current="page">Explore barbers</a>
        <span>How it works</span>
        <span>For barbers</span>
        <a href="#area" aria-label="Find a barber"><Icon name="search" /></a>
        <span>Log in</span>
        <span className={styles.signup}>Sign up</span>
      </header>
      <main className={styles.main}>
        <h1>Explore barbers in Hamburg</h1>
        <div className={styles.filters}>
          {filters.map(({ key, label, icon, initial, options }) => (
            <label key={key}>
              <Icon name={icon} />
              <select id={key} aria-label={label} value={values[key]}
                onChange={event => setValues({ ...values, [key]: event.target.value })}>
                <option value="">{initial}</option>
                {[...new Set(options)].map(value => <option key={value}>{value}</option>)}
              </select>
            </label>
          ))}
          {(area || service || day) && (
            <button onClick={() => setValues(defaults)}>Reset filters</button>
          )}
        </div>
        <section className={styles.grid} aria-label="Barbers" aria-live="polite">
          {results.length ? results : (
            <div className={styles.empty}>
              <h2>No barbers found</h2>
              <p>Try a different neighborhood, service or date, or reset the filters.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
