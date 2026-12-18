/* Google Analytics 4 설정
 * GA4 측정 ID(G-XXXXXXXXXX)를 아래 따옴표 안에 넣으면 모든 페이지에서 GA4가 로드됩니다.
 * 비워 두면 외부 추적 요청을 전혀 보내지 않습니다.
 */
window.JAMKKAN_GA4_ID = "";

(function () {
  var id = window.JAMKKAN_GA4_ID;
  if (typeof id !== "string" || !/^G-[A-Z0-9]+$/.test(id.trim())) return;
  id = id.trim();
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
})();
