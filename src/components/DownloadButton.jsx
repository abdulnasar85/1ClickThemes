import { useEffect, useRef, useState } from 'react';

export default function DownloadButton({ label, busyLabel = 'Packing…', task, ...rest }) {
  const [state, setState] = useState('idle');
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const run = async () => {
    setState('busy');
    try {
      await task();
      if (mounted.current) setState('idle');
    } catch (error) {
      console.error(error);
      if (mounted.current) setState('error');
    }
  };

  return (
    <button type="button" onClick={run} disabled={state === 'busy'} {...rest}>
      {state === 'busy' ? busyLabel : state === 'error' ? 'Failed — retry' : label}
    </button>
  );
}
