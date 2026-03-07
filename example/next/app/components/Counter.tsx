'use client';

import { useState } from 'react';

export default function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <button onClick={() => setCount((c) => c + 1)}>
        {label.replace('{count}', String(count))}
      </button>
    </div>
  );
}
