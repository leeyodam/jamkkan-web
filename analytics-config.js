/* Google Analytics 4 설정 (이전 방식, 현재 사용하지 않음)
 * 2026-12-23부터 GA4(G-2GG0FSG3K0)는 각 HTML 페이지 <head>의 표준 Google 태그(gtag.js)로 설치되어 있습니다.
 * 이 파일은 어떤 페이지에서도 불러오지 않습니다. 여기서 ID를 다시 넣고 페이지에 연결하면 GA4가 중복 집계되니 주의하세요.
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
