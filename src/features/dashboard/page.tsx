'use client';

import { useEffect, useState } from 'react';

type Stats = {
  users: number;
  revenue: number;
  growth: string;
};

export default function DashboardPage() {
  const [data, setData] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');

        if (!res.ok) {
          throw new Error('Failed to fetch stats');
        }

        const json = await res.json();
        setData(json);
      } catch (err) {
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!data) {
    return null;
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <ul>
        <li>👤 Users: {data.users}</li>
        <li>💰 Revenue: ${data.revenue}</li>
        <li>📈 Growth: {data.growth}</li>
      </ul>
    </div>
  );
}
