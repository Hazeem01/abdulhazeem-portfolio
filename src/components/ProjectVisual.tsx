import { PendPayPreview } from "./PendPayGallery";
import type { Study } from "@/data/work";

const sequence = (length: number) => Array.from({ length }, (_, i) => i);

function Intervals() {
  return <>
    {[0, 1].map(group => (
      <g key={group} stroke={group ? "#a13c1c" : "#342c28"} strokeWidth="1.55">
        {sequence(40).map(i => <ellipse key={i} cx={group ? 495 : 305} cy="250" rx="93" ry="189"
          transform={`rotate(${(group ? -1 : 1) * (i * 2.25 - 10)} ${group ? 495 : 305} 250)`} />)}
      </g>
    ))}
  </>;
}

function Paths() {
  return <>
    {["#222f40", "#506683", "#8d3e1c", "#274f50"].map((stroke, i) => (
      <g key={stroke} stroke={stroke} strokeWidth="2">
        {sequence(12).map(k => {
          const y = 55 + i * 114 + k * 3.6;
          const mid = 145 + i * 56 + k * 3.6;
          return <path key={k} d={`M-10 ${y} H90 Q135 ${y} 180 ${mid} H${390+k*3} C${500+k*3} ${mid} ${475+k*4} ${440-y} 650 ${440-y} H810`} />;
        })}
        <circle cx={225 + 48 * i} cy={165 + i * 56} r="11" fill="#eeeae0" strokeWidth="4" />
      </g>
    ))}
  </>;
}

export default function ProjectVisual({ item, priority = false }: { item: Study; priority?: boolean }) {
  if (item.id === "pendpay") return <PendPayPreview />;
  if (item.id === "parcsal") return (
    <div className="art parcsal">
      <img width={1440} height={780} loading={priority ? "eager" : "lazy"} decoding="async"
        src="/images/parcsal/for-senders-600.webp"
        srcSet="/images/parcsal/for-senders-600.webp 600w, /images/parcsal/for-senders-1200.webp 1200w, /images/parcsal/for-senders.webp 1440w"
        sizes="(max-width: 740px) 100vw, (max-width: 1280px) 50vw, 1188px" alt={item.subject} />
    </div>
  );
  return (
    <div className={"art " + item.id}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" fill="none" role="img" aria-label={item.subject}>
        {item.id === "bunitas" ? <Intervals /> : <Paths />}
      </svg>
      <span>Concept illustration</span>
    </div>
  );
}
