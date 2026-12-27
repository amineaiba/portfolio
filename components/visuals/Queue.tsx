import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { after } from "./delay";

// NextUp: 1. you join the line and get number 4, 2. the staff call 2, then 3,
// 3. your phone turns yellow: it is your turn. Yellow only means "called now".
//
// New text covers the old text (class `rise`), so nothing has to be removed.
export default function Queue() {
  const { lang, t } = useLanguage();
  const q = t.visuals.queue;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <>
      <div className="phone queue-phone" dir={dir}>
        <div className="queue-screen">
          <PhoneTop />
          <div className="s1" style={after(0.2)}>
            <div className="phrases">
              <p>{q.ahead2}</p>
              <p className="rise s2" style={after(1)}>{q.ahead1}</p>
              <p className="rise s2" style={after(2.8)}>{q.next}</p>
            </div>
            {/* The tall mark is you. One small mark per person ahead. */}
            <div className="marks">
              <i />
              <i className="out2" style={after(2.8)} />
              <i className="out2" style={after(1)} />
            </div>
          </div>
        </div>
        <div className="queue-screen queue-called rise s3" style={after(0.9)}>
          <PhoneTop />
          <p className="queue-go">{q.go}</p>
        </div>
      </div>

      <div className="tv-side" dir={dir}>
        <p className="tv-label">{q.tv}</p>
        <div className="tv">
          <p className="tv-place">{q.place}</p>
          <p className="tv-sign">{q.service}</p>
          <div className="tv-bands">
            <TvBand number={1} />
            <TvBand number={2} className="rise s2" delay={0.5} />
            <TvBand number={3} className="rise s2" delay={2.3} />
            <TvBand number={4} className="rise s3" delay={0.3} />
          </div>
        </div>
        <div className="staff">
          <span className="text-[.9em] font-semibold">{q.staff}</span>
          <span className="app-button tap" style={{ "--taps": 2 } as React.CSSProperties}>
            {q.callNext}
          </span>
        </div>
      </div>
    </>
  );
}

// The same top on the white and on the yellow screen, so the 4 does not move.
function PhoneTop() {
  const { t } = useLanguage();
  const q = t.visuals.queue;

  return (
    <>
      <p className="truncate text-[.9em] font-semibold">{q.service}</p>
      <p className="mt-[.6em]">{q.yourNumber}</p>
      <p className="queue-number">4</p>
    </>
  );
}

function TvBand({ number, className = "", delay = 0 }: { number: number; className?: string; delay?: number }) {
  const { t } = useLanguage();

  return (
    <div className={`tv-band ${className}`} style={after(delay)}>
      <b>{number}</b>
      <span>{t.visuals.queue.room} 1</span>
    </div>
  );
}
