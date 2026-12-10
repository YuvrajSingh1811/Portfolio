import { useState } from "react";

/**
 * Photo slot for the hero. Drop a real headshot at public/headshot.jpg and it
 * appears here with no code change. Until then this renders nothing, so the
 * layout reads as complete on its own.
 */
export default function Headshot({ className = "" }: { className?: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className={`headshot ${className}`.trim()}>
      <img
        src="/headshot.jpg"
        alt="Yuvraj Singh"
        onError={() => setOk(false)}
        loading="eager"
      />
    </div>
  );
}
