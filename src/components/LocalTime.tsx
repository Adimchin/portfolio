"use client";

import { useEffect, useState } from "react";

/*
  Fortune's local time in Aba, ticking once a minute.
  It starts empty because the server does not know the visitor's
  clock; the effect fills it in after the page loads, so there is
  no hydration mismatch. "Africa/Lagos" pins it to his timezone
  no matter where the visitor is.
*/
export default function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Africa/Lagos",
        }).format(new Date()),
      );
    }
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return <span suppressHydrationWarning>{time ? `Aba, NG — ${time} WAT` : "Aba, NG"}</span>;
}
