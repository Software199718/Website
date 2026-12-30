"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

const REDIRECT_SECONDS = 5;

export default function ThankYouRedirect() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    const redirect = setTimeout(() => router.replace("/"), REDIRECT_SECONDS * 1000);
    const timer = setInterval(() => {
      setSeconds(remaining => Math.max(0, remaining - 1));
    }, 1000);
    return () => {
      clearTimeout(redirect);
      clearInterval(timer);
    };
  }, [router]);

  return (
    <p className={styles.countdown} role="timer">
      {seconds > 0
        ? <>Returning home in <strong>{seconds}</strong> {seconds === 1 ? "second" : "seconds"}.</>
        : "Returning home…"}
    </p>
  );
}
