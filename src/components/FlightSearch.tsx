import { useState } from 'react';
import type { AviationstackFlight } from '@/types';
import styles from './FlightSearch.module.css';

export default function FlightSearch({ onData }: { onData: (data: AviationstackFlight | null, error: string | null) => void }) {
  const [flightIata, setFlightIata] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flightIata.trim()) return;

    setLoading(true);
    onData(null, null);

    try {
      const res = await fetch(`/api/flights?flight_iata=${encodeURIComponent(flightIata)}`);
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to search flights');
      
      if (data.data && data.data.length > 0) {
        onData(data.data[0], null); 
      } else {
        onData(null, 'No flights found for this query');
      }
    } catch (err: any) {
      onData(null, err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={`glass-panel ${styles.searchForm}`} onSubmit={handleSearch}>
      <h2>Find a Flight</h2>
      <div className={styles.inputGroup}>
        <input 
          type="text" 
          value={flightIata} 
          onChange={(e) => setFlightIata(e.target.value)} 
          placeholder="e.g. DL2379 or 2379" 
          className={styles.input}
          required
        />
        <button type="submit" disabled={loading} className={styles.button}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  );
}
