'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button className="counterButton" onClick={() => setCount(count + 1)}>
      Кликов: {count}
    </button>
  );
}
