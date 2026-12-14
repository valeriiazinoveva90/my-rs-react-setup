import { useState } from 'react';

export function CrashButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test error from CrashButton');
  }

  return (
    <button type="button" onClick={() => setShouldCrash(true)}>
      Crash
    </button>
  );
}
