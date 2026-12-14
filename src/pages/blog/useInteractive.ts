import { useEffect, useState } from 'react';

// Static HTML can be visible while the blog bundle is still loading.
// Keep controls inert until React can respond to the first edit or click.
export function useInteractive() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
