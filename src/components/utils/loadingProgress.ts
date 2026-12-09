export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 6);
      percent = Math.min(50, percent + rand);
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = Math.min(92, percent + Math.round(Math.random()));
        setLoading(percent);
        if (percent >= 92) {
          clearInterval(interval);
        }
      }, 1500);
    }
  }, 80);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + 4);
          setLoading(percent);
        } else {
          clearInterval(interval);
          resolve(percent);
        }
      }, 12);
    });
  }

  return { loaded, percent, clear };
};
