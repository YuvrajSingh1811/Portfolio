import DeskScene from "./DeskScene";
import Reveal from "./Reveal";

export default function Desk() {
  return (
    <section className="desk-band" aria-label="The desk">
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>The desk</span>
          <span>Built here</span>
        </div>
        <div className="hairline" />
      </div>

      <div className="desk-figure">
        <DeskScene />
      </div>

      <div className="shell">
        <Reveal>
          <p className="desk-line">
            Everything above was built at this desk. The mug does most of the work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
