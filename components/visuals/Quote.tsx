import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { after } from "./delay";

// Quotify: 1. a client asks and the quote waits for the owner, 2. the owner
// changes the price and sends it, 3. the page tears off, the client says ok,
// and the pink copy under it is the new order.
export default function Quote() {
  const { lang, t } = useLanguage();
  const q = t.visuals.quote;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <>
      <div className="phone quote-phone">
        <div className="chat-head">
          <span dir="auto">{q.shop}</span>
        </div>
        <div className="chat-list">
          <p className="bubble s1">Salam, 500 flyers A5 pour demain svp&nbsp;?</p>
          <p className="bubble bubble-me s3" style={after(0.8)}>
            <b>9&nbsp;000&nbsp;DA</b>
          </p>
          <p className="bubble bubble-ok s3" style={after(1.7)}>ok 👍</p>
        </div>
      </div>

      <div className="pad" dir={dir}>
        <div className="copy copy-yellow" />

        {/* The pink copy: hidden under the white page until step 3. */}
        <div className="copy copy-pink">
          <div className="s3 flex flex-1 flex-col" style={after(2.4)}>
            <b className="text-[1.35em] leading-tight">{q.order}</b>
            <span className="mt-[.5em]">{q.item}</span>
            <b className="num mt-auto self-start text-[1.9em] leading-tight">9 000 DA</b>
            <span className="mt-[.5em] flex items-center gap-[.5em] font-semibold">
              <span className="tick">✓</span>
              {q.confirmed}
            </span>
          </div>
        </div>

        <div className="stub">
          <span className="stub-wait">{q.waiting}</span>
          <span className="stub-sent rise s2" style={after(2.7)}>{q.sent}</span>
        </div>

        <div className="page">
          <b className="text-[1.25em]">{q.title}</b>
          <span className="mt-[.3em]">{q.item}</span>
          <span className="text-[.9em] text-[#56617f]">{q.qty}</span>
          <div className="price border-t border-[#cbd6ea]">
            <span className="absolute start-0 top-[1.9em]">{q.total}</span>
            <span className="price-old"><span className="num">9 500 DA</span></span>
            <span className="price-big num s2" style={after(1.1)}>9 000 DA</span>
          </div>
          <span className="app-button tap" style={after(2.2)}>{q.send}</span>
        </div>
      </div>
    </>
  );
}
