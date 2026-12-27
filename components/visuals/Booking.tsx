import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { after } from "./delay";

// My Accountant: 1. a client books and the booking waits, 2. the accountant
// confirms it, 3. the card moves aside and the private chat opens.
export default function Booking() {
  const { lang, t } = useLanguage();
  const v = t.visuals;
  // "Booked by Sara · Thursday 10:00" on two lines.
  const [who, when] = v.bookingWho.split(" · ");
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <>
      <div className="sheet-card booking-card" dir={dir}>
        <div className="flex items-center gap-[.8em]">
          <span className="avatar text-[1.3em]">S</span>
          <b className="text-[1.2em] leading-tight">{v.bookingTitle}</b>
        </div>
        <p className="mt-[.7em]">{who}</p>
        <p className="font-semibold">{when}</p>
        <div className="status tap" style={after(0.3)}>
          <span className="status-wait s1" style={after(0.4)}>{t.visuals.quote.waiting}</span>
          <span className="status-ok rise s2" style={after(0.9)}>
            <span className="tick">✓</span>
            {v.confirmed}
          </span>
        </div>
      </div>

      <div className="sheet-card live-chat s3" style={after(0.4)} dir={dir}>
        <div className="chat-head">
          <span className="avatar">K</span>
          <span className="leading-tight">
            {v.chatWith}
            <small className="block text-[.85em] font-normal">● {v.online}</small>
          </span>
        </div>
        <div className="chat-list">
          <p className="bubble bubble-me s3" style={after(1.4)}>{v.chatLine}</p>
          <p className="s3 flex items-center gap-[.6em]" style={after(2.4)}>
            {v.typing}
            <span className="dots"><i /><i /><i /></span>
          </p>
        </div>
      </div>
    </>
  );
}
