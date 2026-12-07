import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getJson<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard')
      .then((data) => { if (active) setEntries(data.leaderboard); })
      .catch(() => { if (active) setError('Unable to load leaderboard'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Leaderboard</h2>
        {loading && <p role="status">Loading leaderboard...</p>}
        {!loading && error && <p role="alert">{error}</p>}
        {!loading && !error && entries.length === 0 && <p>No leaderboard rankings found.</p>}
        {!loading && !error && entries.length > 0 && (
          <ol>
            {entries.map((entry) => (
              <li key={`${entry.teamName}-${entry.rank}`}>{entry.teamName}: {entry.totalPoints} points</li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
