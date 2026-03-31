'use client';

import { useState } from 'react';
import FlightSearch from '@/components/FlightSearch';
import FlightCard from '@/components/FlightCard';
import type { AviationstackFlight } from '@/types';
import styles from './page.module.css';

export default function Home() {
  const [flightConfig, setFlightConfig] = useState<{
    flight: AviationstackFlight | null;
    error: string | null;
  }>({ flight: null, error: null });

  const handleData = (flight: AviationstackFlight | null, error: string | null) => {
    setFlightConfig({ flight, error });
  };

  return (
    <div className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>AeroTracker</h1>
        <p className={styles.subtitle}>Look up real-time flight schedules smoothly and easily.</p>
      </header>

      <FlightSearch onData={handleData} />

      {flightConfig.error && (
        <div className={`glass-panel ${styles.errorPanel}`}>
          <p>{flightConfig.error}</p>
        </div>
      )}

      {flightConfig.flight && (
        <FlightCard flight={flightConfig.flight} />
      )}
    </div>
  );
}
