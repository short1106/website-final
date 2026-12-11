/* Dulidan Studios · Einwilligung für Google Analytics (DSGVO / TDDDG § 25)
   Analytics wird erst geladen, wenn die Person aktiv zustimmt. Ohne GA_ID passiert gar nichts. */
(() => {
  const GA_ID = "G-4ZWJY4CQ96"; // Mess-ID aus Google Analytics eintragen, z. B. "G-ABC123XYZ"
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return;

  const KEY = "dd_consent_v1";
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch (e) { } };
  const lang = (() => { if (/^en/i.test(document.documentElement.lang)) return "en"; try { return localStorage.getItem("dd_lang") === "en" ? "en" : "de"; } catch (e) { return "de"; } })();
  const T = (de, en) => (lang === "en" ? en : de);

  let loaded = false;
  function loadGA() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }
  function clearGA() {
    const host = location.hostname, parts = host.split(".");
    const domains = ["", host, "." + host, "." + parts.slice(-2).join(".")];
    document.cookie.split(";").map(c => c.trim().split("=")[0]).filter(n => /^_ga/.test(n)).forEach(n => {
      domains.forEach(d => { document.cookie = n + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : ""); });
    });
  }

  const css = `
  .dd-consent{position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:440px;width:calc(100% - 32px);padding:20px 20px 18px;border-radius:14px;background:#0d0b14;color:#ebe8f3;border:1px solid rgba(192,32,184,.45);box-shadow:0 24px 60px -20px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.03);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  .dd-consent h2{font-size:16px;margin:0 0 6px;letter-spacing:-.01em}
  .dd-consent p{margin:0;color:#b9b4c9;font-size:14px}
  .dd-consent a{color:#e06ad9}
  .dd-consent .row{display:flex;gap:10px;margin-top:16px}
  .dd-consent button{flex:1;padding:11px 14px;border-radius:9px;font:600 14px/1 inherit;cursor:pointer;border:1px solid rgba(235,232,243,.25);background:transparent;color:#ebe8f3}
  .dd-consent button.yes{background:#c020b8;border-color:#c020b8;color:#fff}
  .dd-consent button:focus-visible{outline:2px solid #e06ad9;outline-offset:2px}
  [data-consent-open]{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px}`;

  let box = null;
  function show() {
    if (box) { box.querySelector("button").focus(); return; }
    if (!document.getElementById("dd-consent-css")) { const st = document.createElement("style"); st.id = "dd-consent-css"; st.textContent = css; document.head.appendChild(st); }
    box = document.createElement("section");
    box.className = "dd-consent"; box.setAttribute("role", "dialog"); box.setAttribute("aria-labelledby", "dd-consent-h");
    box.innerHTML = `<h2 id="dd-consent-h">${T("Darf ich mitzählen?", "Mind if I count visits?")}</h2>
      <p>${T("Mit deiner Erlaubnis nutze ich Google Analytics, um zu sehen, welche Seiten gelesen werden. Dabei werden Cookies gesetzt und Daten an Google übertragen, auch in die USA. Ohne Zustimmung wird nichts geladen. Du kannst deine Wahl jederzeit im Footer ändern.",
        "With your permission I use Google Analytics to see which pages get read. This sets cookies and sends data to Google, including to the USA. Nothing loads without your consent. You can change your choice any time in the footer.")}
      <a href="/datenschutz/#analytics">${T("Mehr in der Datenschutzerklärung", "More in the privacy policy")}</a></p>
      <div class="row"><button type="button" class="no">${T("Ablehnen", "Decline")}</button><button type="button" class="yes">${T("Zustimmen", "Accept")}</button></div>`;
    document.body.appendChild(box);
    box.querySelector(".no").addEventListener("click", () => decide("denied"));
    box.querySelector(".yes").addEventListener("click", () => decide("granted"));
  }
  function decide(v) {
    const was = get(); set(v);
    if (box) { box.remove(); box = null; }
    if (v === "granted") loadGA();
    else { clearGA(); if (was === "granted" && loaded) location.reload(); }
  }

  function init() {
    document.querySelectorAll("[data-consent-open]").forEach(el => { el.hidden = false; if (el.parentElement.tagName === "LI") el.parentElement.hidden = false; el.addEventListener("click", e => { e.preventDefault(); show(); }); });
    const c = get();
    if (c === "granted") loadGA();
    else if (c !== "denied") show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
