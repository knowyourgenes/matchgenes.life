import type { DifferenceFull } from "../sanity/fetch";
import { Heart } from "./Icons";

/**
 * The "one of you / the other of you / the sweet spot" body, repeated for
 * each comparison pair (most differences have one; thermostat+spice has two),
 * then the AEO one-line answer and the closing detail.
 */
export default function DifferenceBody({
  difference,
}: {
  difference: DifferenceFull;
}) {
  return (
    <div className="diff">
      {(difference.pairs ?? []).map((p, i) => (
        <div className="pair" key={i}>
          {p.moment ? (
            <p className="pair__moment">
              <span className="pair__moment-label">The two of you</span>
              {p.moment}
            </p>
          ) : null}

          <div className="sides">
            {p.oneOfYou ? (
              <div className="side side--one">
                <div className="side__label">One of you</div>
                <p className="side__body">{p.oneOfYou}</p>
              </div>
            ) : null}
            {p.theOtherOfYou ? (
              <div className="side side--other">
                <div className="side__label">The other of you</div>
                <p className="side__body">{p.theOtherOfYou}</p>
              </div>
            ) : null}
          </div>

          {p.sweetSpot ? (
            <div className="sweet">
              <span className="sweet__mark">
                <Heart size={18} />
              </span>
              <div>
                <div className="sweet__label">The sweet spot</div>
                <p className="sweet__body">{p.sweetSpot}</p>
              </div>
            </div>
          ) : null}
        </div>
      ))}

      {difference.oneLineAnswer ? (
        <div className="answer">
          <div className="answer__label">The one-line answer</div>
          <p className="answer__text">{difference.oneLineAnswer}</p>
        </div>
      ) : null}

      {difference.detail ? <p className="detail">{difference.detail}</p> : null}
    </div>
  );
}
