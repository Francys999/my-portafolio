"use client";

import { useEffect, useState } from "react";

/**
 * A live UTC clock.
 *
 * UTC rather than a location, because Francys hasn't told me where he is and
 * a portfolio should not invent a city. It still does the job: something on
 * the page is genuinely running.
 */
export function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        [now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds()]
          .map((part) => String(part).padStart(2, "0"))
          .join(":"),
      );
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="label-micro text-dust tabular-nums">
      UTC {time ?? "--:--:--"}
    </span>
  );
}
