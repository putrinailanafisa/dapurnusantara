"use client";
import { useEffect, useRef, useState } from "react";

export function Foto({ src, ikon, kelas = "" }) {
  const ref = useRef(null);
  const [ada, setAda] = useState(true);
  useEffect(() => {
    const i = ref.current;
    if (i && i.complete && i.naturalWidth === 0) setAda(false);
  }, []);
  return (
    <div className={`foto ${kelas}`}>
      <span className="ikon">{ikon}</span>
      {ada && <img ref={ref} src={src} alt="" onError={() => setAda(false)} />}
    </div>
  );
}