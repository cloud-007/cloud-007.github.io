import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";

const talk = "/talks/from-engineer-to-student-in-germany/";

export function Talks() {
  return (
    <section className="section page-width" id="talks" aria-labelledby="talks-heading">
      <div className="section-heading">
        <h2 id="talks-heading">Talks &amp; Webinars</h2>
      </div>
      <article className="work-item talk">
        <a href={talk + "#duration"} className="talk-preview" aria-label="Go to slide 17, my 879-day visa timeline">
          <Image src={talk + "timeline.jpg"} alt="831 days before submission, 20 until my passport came back and 28 until Frankfurt" width={1280} height={720} />
        </a>
        <div className="work-copy">
          <p className="work-category">Leading University · Alumni Series 02 · <time dateTime="2026-12-18">18 Dec 2026</time></p>
          <h3><a href={talk}>From software engineer to student in Germany</a></h3>
          <p className="work-summary">
            I spoke with students at Leading University about why I left LII Lab for a master’s in computer science,
            how I corrected the grading sheet that got my application rejected, and what took 879 days.
          </p>
          <div className="talk-links">
            <a className="text-link" href={talk}>View 36 slides <ArrowRight size={16} aria-hidden /></a>
            <a className="text-link" href={talk + "guide/"}><BookOpen size={16} aria-hidden /> Study guide</a>
          </div>
        </div>
      </article>
    </section>
  );
}
