import { useEffect, useState } from "react";

export interface Elapsed {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

/**
 * Live elapsed time since `birthDate`, broken into years / days / hh:mm:ss.
 * Years are calculated by calendar anniversary (not naive ms division).
 */
export function useElapsed(birthDate: string): Elapsed {
  const compute = (): Elapsed => {
    const birth = new Date(birthDate);
    const now = new Date();
    if (Number.isNaN(birth.getTime())) {
      return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
    }
    let years = now.getFullYear() - birth.getFullYear();
    let anniversary = new Date(
      birth.getFullYear() + years,
      birth.getMonth(),
      birth.getDate(),
      birth.getHours(),
      birth.getMinutes(),
      birth.getSeconds(),
    );
    if (anniversary.getTime() > now.getTime()) {
      years -= 1;
      anniversary = new Date(
        birth.getFullYear() + years,
        birth.getMonth(),
        birth.getDate(),
        birth.getHours(),
        birth.getMinutes(),
        birth.getSeconds(),
      );
    }
    const totalMs = now.getTime() - birth.getTime();
    const restMs = Math.max(0, now.getTime() - anniversary.getTime());
    const totalSec = Math.floor(restMs / 1000);
    return {
      years,
      days: Math.floor(totalSec / 86400),
      hours: Math.floor((totalSec % 86400) / 3600),
      minutes: Math.floor((totalSec % 3600) / 60),
      seconds: totalSec % 60,
      totalMs,
    };
  };

  const [state, setState] = useState<Elapsed>(compute);

  useEffect(() => {
    const id = window.setInterval(() => setState(compute()), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [birthDate]);

  return state;
}
