import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { after } from "./delay";

// Quotify: the agent does the work.
//   1. The client asks. The agent writes both items on the page. The number of
//      cards is missing: "?".
//   2. It prices the flyers, asks the client, and fills in the cards.
//   3. It sends the quote: the page tears off. The client says ok, and the
//      pink copy under it is the new order.
// The messages are in Derja in every language: that is how clients write.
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
          <p className="bubble s1">salam khouya, chhal 500 flyers A5 w cartes de visite&nbsp;?</p>
          <p className="bubble bubble-me s2" style={after(1.2)}>Chhal men carte t7eb&nbsp;?</p>
          <p className="bubble s2" style={after(2.2)}>200</p>
          <p className="bubble bubble-me s3" style={after(1.6)}>
            Total&nbsp;: <b>11&nbsp;100&nbsp;DA</b>
          </p>
          <p className="bubble s3" style={after(2.5)}>ok c bon, on y va</p>
        </div>
      </div>

      <div className="pad" dir={dir}>
        <div className="copy copy-yellow" />

        {/* The pink copy: hidden under the white page until step 3. */}
        <div className="copy copy-pink">
          <div className="s3 flex flex-1 flex-col" style={after(3.2)}>
            <b className="mb-[.5em] text-[1.35em] leading-tight">{q.order}</b>
            <span>{q.flyers} ×&nbsp;500</span>
            <span>{q.cards} ×&nbsp;200</span>
            <b className="num mt-auto self-start text-[1.9em] leading-tight">11 100 DA</b>
            <span className="mt-[.5em] flex items-center gap-[.5em] font-semibold">
              <span className="tick">✓</span>
              {q.confirmed}
            </span>
          </div>
        </div>

        <div className="stub">
          <span className="stub-working">
            {q.working}
            <span className="dots"><i /><i /><i /></span>
          </span>
          <span className="stub-sent rise s3" style={after(0.1)}>{q.sent}</span>
        </div>

        <div className="page">
          <b className="text-[1.25em]">{q.title}</b>

          <div className="line s1" style={after(1.2)}>
            <b>{q.flyers}</b>
            <b className="num s2" style={after(0.2)}>9 500 DA</b>
            <span className="num">
              <span className="qty">500</span> <span className="s2" style={after(0.2)}>× 19 DA</span>
            </span>
          </div>

          <div className="line s1" style={after(2)}>
            <b>{q.cards}</b>
            <b className="num s2" style={after(2.9)}>1 600 DA</b>
            <span className="num">
              {/* The answer of the client covers the question mark. */}
              <span className="qty qty-missing">
                ?<span className="qty rise s2" style={after(2.9)}>200</span>
              </span>{" "}
              <span className="s2" style={after(2.9)}>× 8 DA</span>
            </span>
          </div>

          <div className="total-line s2" style={after(3.4)}>
            <span>{q.total}</span>
            <b className="num">11 100 DA</b>
          </div>
        </div>
      </div>
    </>
  );
}
