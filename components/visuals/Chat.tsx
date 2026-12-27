import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { after } from "./delay";

// EcomAssistant: 1. the customer asks, 2. the agent gives the total,
// 3. the customer says yes and the order card comes in.
// The messages are in Derja in every language: that is how customers write.
export default function Chat() {
  const { lang, t } = useLanguage();
  const v = t.visuals;

  return (
    <>
      <div className="phone chat-phone">
        <div className="chat-head">
          <span className="avatar">S</span>
          <span dir="auto">{v.shopAssistant}</span>
        </div>
        <div className="chat-list">
          <p className="bubble s1">nheb Nike wa7da</p>
          <p className="bubble bubble-me s1" style={after(1.3)}>
            Nike Air Max, 12&nbsp;000&nbsp;DA. Men ayya wilaya?
          </p>
          <p className="bubble s2" style={after(0.1)}>Oran, Es Senia</p>
          <p className="bubble bubble-me s2" style={after(1.4)}>
            Livraison 600&nbsp;DA, total <b>12&nbsp;600&nbsp;DA</b>. Nconfirmiw?
          </p>
          <p className="bubble s3" style={after(0.1)}>ih s7i7</p>
        </div>
      </div>

      <div className="sheet-card order-card s3" style={after(1.2)} dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="mb-[.7em] flex items-center gap-[.6em]">
          <span className="tick">✓</span>
          <b className="text-[1.15em] leading-tight">{v.orderTitle}</b>
        </div>
        <div className="row">
          <span>Nike Air Max</span>
          <span className="num">12 000 DA</span>
        </div>
        <div className="row">
          <span>{v.delivery}</span>
          <span className="num">600 DA</span>
        </div>
        <div className="row total">
          <span>{v.orderTotal}</span>
          <b className="num text-[1.5em] leading-none">12 600 DA</b>
        </div>
      </div>
    </>
  );
}
