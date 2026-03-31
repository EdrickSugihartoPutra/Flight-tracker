import type { AviationstackFlight } from '@/types';
import styles from './FlightCard.module.css';

export default function FlightCard({ flight }: { flight: AviationstackFlight }) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className={`glass-panel ${styles.card}`}>
      <div className={styles.header}>
        <div className={styles.routeHeader}>
          <h3>{flight.airline?.name || 'Unknown Airline'} {flight.flight?.iata}</h3>
          <span className={`${styles.statusBadge} ${flight.flight_status === 'scheduled' ? styles.scheduled : ''} ${flight.flight_status === 'active' ? styles.active : ''}`}>
            {flight.flight_status}
          </span>
        </div>
      </div>

      <div className={styles.routeContainer}>
        <div className={styles.point}>
          <span className={styles.label}>Departure</span>
          <h4>{flight.departure?.iata || 'N/A'}</h4>
          <p className={styles.airport}>{flight.departure?.airport}</p>
          <p className={styles.time}>{formatDate(flight.departure?.scheduled)}</p>
          {flight.departure?.terminal && <p className={styles.meta}>Terminal {flight.departure.terminal}</p>}
        </div>

        <div className={styles.line}>
          <span className={styles.planeIcon}>✈</span>
        </div>

        <div className={styles.point}>
          <span className={styles.label}>Arrival</span>
          <h4>{flight.arrival?.iata || 'N/A'}</h4>
          <p className={styles.airport}>{flight.arrival?.airport}</p>
          <p className={styles.time}>{formatDate(flight.arrival?.scheduled)}</p>
          {flight.arrival?.terminal && <p className={styles.meta}>Terminal {flight.arrival.terminal}</p>}
          {flight.arrival?.gate && <p className={styles.meta}>Gate {flight.arrival.gate}</p>}
        </div>
      </div>
    </div>
  );
}
