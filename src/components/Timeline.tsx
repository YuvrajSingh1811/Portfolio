type Node = { year: string; title: string; place: string };

const nodes: Node[] = [
  { year: "2021", title: "B.Tech Computer Science", place: "Chandigarh Group of Colleges, Mohali" },
  { year: "2023", title: "AWS Academy Cloud Architecting", place: "Amazon Web Services" },
  { year: "2024", title: "Frontend Development", place: "Completion certificate" },
  { year: "Now", title: "Full Stack Developer", place: "Viithiisys Technologies" },
];

export default function Timeline() {
  return (
    <div className="timeline">
      <svg className="timeline-path" viewBox="0 0 1200 140" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
        <path d="M 0 96 C 180 96 190 34 360 34 C 540 34 560 108 740 108 C 900 108 930 44 1100 44 C 1160 44 1180 60 1200 66" strokeDasharray="3 5" />
        {[60, 330, 620, 900, 1140].map((x, i) => (
          <circle key={i} cx={x} cy={i % 2 === 0 ? 96 : 40} r={3} fill="currentColor" stroke="none" />
        ))}
      </svg>
      <ol className="timeline-list">
        {nodes.map((n) => (
          <li key={n.title} className="timeline-item">
            <span className="label timeline-year">{n.year}</span>
            <span className="timeline-title">{n.title}</span>
            <span className="timeline-place">{n.place}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
