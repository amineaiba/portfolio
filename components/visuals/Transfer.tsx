import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { after } from "./delay";

const CODE = "4831220759";

// Foton: 1. the money leaves, 2. the receiver gets a 10-digit code by SMS,
// 3. the code pays out once. The second try with the same code is refused.
export default function Transfer() {
  const { lang, t } = useLanguage();
  const v = t.visuals;
  const dir = lang === "ar" ? "rtl" : "ltr";
  // "25 000 DA · to Yacine B." → the amount, and who it goes to.
  const [amount, receiver] = v.codeTo.split(" · ");

  return (
    <>
      <div className="route">
        <span className="avatar">A</span>
        <span className="avatar">Y</span>
        <span className="note" dir={dir}>
          <b className="text-[1.45em]">{amount}</b>
        </span>
        <span className="route-sent s1" style={after(1.2)} dir={dir}>✓ {v.sent}</span>
        <span className="route-to" dir={dir}>{receiver}</span>
      </div>

      <div className="sheet-card sms s2" dir={dir}>
        <span>{v.codeLabel}</span>
        <div className="digits" dir="ltr">
          {CODE.split("").map((digit, i) => (
            <span key={i}>
              <b className="s2" style={after(0.6 + i * 0.14)}>{digit}</b>
            </span>
          ))}
        </div>
      </div>

      <div className="tries">
        <div className="sheet-card s3" style={after(0.3)} dir={dir}>
          <span className="tick">✓</span>
          <span>
            <b className="block">{v.claimed}</b>
            <span className="num">4831 2207 59</span>
          </span>
        </div>
        <div className="sheet-card refused s3" style={after(1.7)} dir={dir}>
          <span className="tick">✕</span>
          <span>
            <b className="block">{v.refused}</b>
            <s className="num">4831 2207 59</s>
          </span>
        </div>
      </div>
    </>
  );
}
