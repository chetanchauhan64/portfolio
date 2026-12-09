import {
  memo,
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import Loading from "../components/Loading";
import { LoadingContext, LoadingType } from "./LoadingContext";

const MainContentShell = memo(({ children }: PropsWithChildren) => (
  <main className="main-body" id="main-content" tabIndex={-1}>
    {children}
  </main>
));

MainContentShell.displayName = "MainContentShell";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoadingState] = useState(0);

  const setLoading = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(100, value));
    setLoadingState((prev) => (clamped > prev ? clamped : prev));
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const safetyTimer = setTimeout(() => {
      setLoading(100);
    }, 4500);

    // Hard failsafe in case reveal transition stalls or is interrupted on cold loads.
    const hardExitTimer = setTimeout(() => {
      document.body.style.overflowY = "";
      document.documentElement.style.overflowY = "";
      setIsLoading(false);
    }, 7500);

    return () => {
      clearTimeout(safetyTimer);
      clearTimeout(hardExitTimer);
    };
  }, [isLoading, setLoading]);

  const value = useMemo<LoadingType>(
    () => ({
      isLoading,
      setIsLoading,
      setLoading,
    }),
    [isLoading, setLoading]
  );

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <MainContentShell>{children}</MainContentShell>
    </LoadingContext.Provider>
  );
};
