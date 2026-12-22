/*
  The check page. Loads the published registry and feed, then runs
  window.AsliChecker on whatever the visitor pastes. Nothing leaves the browser.
*/
(function () {
  "use strict";

  var doc = document;
  var T = {
    skip: { ar: "انتقل إلى الفحص", en: "Skip to the check" },
    lang: { ar: "English", en: "العربية" },
    home: { ar: "الصفحة الرئيسية", en: "Home" },
    report: { ar: "أبلغ عن احتيال", en: "Report a scam" },
    help: { ar: "تعرضت للاحتيال", en: "I was scammed" },
    title: { ar: "افحص رسالة", en: "Check a message" },
    lead: {
      ar: "الصق رسالة أو رابطا أو رقما، فيقارنه أصلي بسجل القنوات الرسمية في الكويت وبقائمة الاحتيال المؤكدة، ويشرح لك سبب الحكم.",
      en: "Paste a message, a link or a number. Asli compares it with the registry of Kuwait's official channels and with the list of confirmed scams, then explains the verdict."
    },
    privacy: {
      ar: "الفحص كله في متصفحك، فلا تغادر الرسالة جهازك ولا يرسل منها شيء إلى أي خادم.",
      en: "The whole check happens in your browser. The message never leaves your device and nothing is sent to a server."
    },
    labelText: { ar: "الرسالة", en: "The message" },
    placeholder: {
      ar: "الصق نص الرسالة هنا بأي لغة",
      en: "Paste the message here, in any language"
    },
    labelChannel: { ar: "كيف وصلتك", en: "How it reached you" },
    run: { ar: "افحص", en: "Check" },
    clear: { ar: "امسح", en: "Clear" },
    empty: { ar: "الصق الرسالة أولا.", en: "Paste a message first." },
    loading: { ar: "يجري تحميل البيانات", en: "Loading data" },
    ready: { ar: "في السجل {bodies} جهة رسمية", en: "{bodies} official bodies in the registry" },
    readyWithList: {
      ar: "في السجل {bodies} جهة رسمية، وعدد المدرج في قائمة الاحتيال {feed}",
      en: "{bodies} official bodies in the registry, {feed} listed in the scam list"
    },
    offline: {
      ar: "تعذر تحميل السجل، لذلك يعمل الفحص بالقواعد العامة وحدها.",
      en: "The registry could not be loaded, so the check runs on the general rules alone."
    },
    verdict: { ar: "الحكم", en: "Verdict" },
    checks: { ar: "ما فحصه أصلي", en: "What Asli checked" },
    todo: { ar: "ماذا تفعل", en: "What to do" },
    sourceLabel: { ar: "المصدر", en: "Source" },
    vListed: { ar: "احتيال مؤكد", en: "Confirmed scam" },
    vListedWhy: {
      ar: "في الرسالة رابط أو رقم مدرج في قائمة الاحتيال بعد مراجعته.",
      en: "A link or a number in this message is in the scam list, where people reviewed it."
    },
    vImpersonation: { ar: "انتحال صفة", en: "Impersonation" },
    vImpersonationWhy: {
      ar: "تتحدث الرسالة باسم جهة رسمية أو بنك، ولا شيء في السجل يؤيدها.",
      en: "It speaks for an official body or a bank, and nothing in the registry backs it up."
    },
    vOfficial: { ar: "قناة رسمية", en: "Official channel" },
    vOfficialWhy: {
      ar: "الروابط في الرسالة على نطاقات رسمية يعرفها السجل، ومع ذلك لا تعط رمز التحقق لأحد.",
      en: "The links are on official domains the registry knows. Even so, never give a one-time code to anyone."
    },
    vUnverified: { ar: "غير مؤكدة", en: "Unverified" },
    vUnverifiedWhy: {
      ar: "لا يعرف السجل هذا المرسل، وهذا لا يعني أنه آمن.",
      en: "The registry does not know this sender, and that does not mean it is safe."
    },
    adviceBad: {
      ar: "لا تضغط على الروابط ولا تدفع شيئا ولا ترسل أي رمز، وإن كنت قد فعلت فاتصل ببنكك فورا ثم أبلغ وزارة الداخلية، أما معاملاتك الحكومية فراجعها في تطبيق سهل.",
      en: "Do not open the links, do not pay anything and do not send any code. If you already did, call your bank now and report it to the Ministry of Interior. Government matters can be checked inside the Sahel app."
    },
    adviceOfficial: {
      ar: "أنجز معاملتك من التطبيق أو الموقع الرسمي مباشرة، ولا تعط رمز التحقق لأحد أيا كان.",
      en: "Use the official app or website directly, and never give a one-time code to anyone at all."
    },
    adviceUnknown: {
      ar: "تأكد من المرسل بطريق تعرفه أنت، كالرقم المطبوع خلف بطاقتك أو الموقع الرسمي الذي تكتب عنوانه بنفسك.",
      en: "Verify the sender through a channel you already trust, such as the number printed on your card or an official site you type yourself."
    },
    fLinks: { ar: "الروابط في الرسالة: {list}", en: "Links in the message: {list}" },
    fNoLinks: { ar: "لا روابط في الرسالة.", en: "There are no links in the message." },
    fPhones: { ar: "الأرقام في الرسالة: {list}", en: "Numbers in the message: {list}" },
    fClaim: { ar: "تقول الرسالة إنها من {name}.", en: "It says it comes from {name}." },
    fNoClaim: { ar: "لا تذكر الرسالة جهة رسمية يعرفها السجل.", en: "It does not name an official body the registry knows." },
    fListed: { ar: "مدرج في قائمة الاحتيال: {list}", en: "In the scam list: {list}" },
    fOfficial: { ar: "النطاق {host} من نطاقات {name} في السجل.", en: "{host} is one of the domains of {name} in the registry." },
    fLookalike: { ar: "يستعير النطاق {host} اسم {name}، وليس من النطاقات المسجلة لهذه الجهة.", en: "{host} borrows the name of {name} and is not one of its domains." },
    fUnknown: { ar: "لا يعرف السجل النطاق {host}.", en: "The registry does not know {host}." },
    fPolicy: { ar: "تخالف الرسالة إعلانا رسميا: {text}", en: "It goes against a public announcement: {text}" },
    fNumberMatch: { ar: "الرقم {number} من أرقام {name} المنشورة.", en: "{number} is one of the numbers {name} publishes." },
    fNumberUnknown: {
      ar: "الرقم {number} ليس من أرقام {name} المنشورة في الموقع الرسمي، والمنشور فيه {list}.",
      en: "{number} is not among the numbers {name} publishes on its own site, which are {list}."
    },
    fNoPolicy: { ar: "لا تخالف الرسالة أي إعلان محفوظ في السجل.", en: "It does not go against any announcement kept in the registry." },
    fPressure: { ar: "تستعجلك الرسالة بمهلة أو تهديد أو طلب فوري.", en: "It hurries you with a deadline, a threat or an order to act now." },
    fNoPressure: { ar: "لا استعجال في الرسالة ولا تهديد.", en: "It does not hurry or threaten you." },
    fSample: {
      ar: "{name} جهة وهمية وضعت في السجل لبيان طريقة عمل الأداة، فنطاقها وأرقامها مختلقة.",
      en: "Demo data: {name} is a fictional sample body in the registry, kept only to show how the tool works. Its domain and numbers are invented."
    },
    dataTitle: { ar: "البيانات للتنزيل", en: "The data, to download" },
    dataLead: {
      ar: "هذه هي الملفات التي تعمل بها الصفحة، ويستطيع أي بنك أو شركة اتصالات أو مطور أن يربطها بأنظمته.",
      en: "These are the files this page runs on. Any bank, telco or developer can connect them to their systems."
    },
    footer: {
      ar: "أصلي من عمل علي العنزي، شيفرته برخصة MIT وبياناته برخصة CC BY 4.0.",
      en: "Asli is by Ali AlEnezi. The code is under the MIT licence and the data under CC BY 4.0."
    },
    source: { ar: "الشيفرة على GitHub", en: "Code on GitHub" },
    policy: { ar: "سياسة الإدراج", en: "Listing policy" },
    privacyDoc: { ar: "الخصوصية", en: "Privacy" }
  };

  var CHANNELS = [
    { id: "sms", ar: "رسالة نصية", en: "Text message" },
    { id: "whatsapp", ar: "واتساب", en: "WhatsApp" },
    { id: "imessage", ar: "آي مسج", en: "iMessage" },
    { id: "email", ar: "بريد إلكتروني", en: "Email" },
    { id: "call", ar: "مكالمة", en: "Call" },
    { id: "social", ar: "تواصل اجتماعي", en: "Social media" },
    { id: "app", ar: "داخل تطبيق", en: "Inside an app" }
  ];

  var DATA_FILES = [
    { file: "registry.json", ar: "سجل القنوات الرسمية", en: "Registry of official channels" },
    { file: "feed.json", ar: "قائمة الاحتيال كاملة", en: "The full scam list" },
    { file: "feed.csv", ar: "القائمة في جدول", en: "The list as a table" },
    { file: "hosts.txt", ar: "قائمة حجب للجهاز", en: "Blocking list for a device" },
    { file: "adguard.txt", ar: "قائمة حجب للمتصفح", en: "Blocking list for a browser" },
    { file: "rpz.zone", ar: "قائمة حجب لخادم DNS", en: "Blocking list for a DNS server" },
    { file: "feed.stix2.json", ar: "القائمة بصيغة STIX 2.1", en: "The list in STIX 2.1" },
    { file: "feed.misp.json", ar: "القائمة بصيغة MISP", en: "The list for MISP" },
    { file: "meta.json", ar: "الأعداد وتاريخ آخر بناء", en: "Counts and the date of the last build" }
  ];

  var lang = initialLang();
  var state = { channel: "sms", data: null, meta: null };

  function initialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "ar" || q === "en") return q;
    } catch (e) { /* ignore */ }
    try {
      var saved = window.localStorage.getItem("asli.lang");
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) { /* ignore */ }
    return "ar";
  }

  function t(key, map) {
    var pair = T[key];
    var text = pair ? pair[lang] : key;
    return map ? text.replace(/\{(\w+)\}/g, function (w, k) { return k in map ? map[k] : w; }) : text;
  }

  function P(pair) {
    if (!pair) return "";
    return pair[lang] || pair.en || pair.ar || "";
  }

  /* The name of a body inside an English sentence: the Ministry of Interior, but DHL. */
  function named(body) {
    var takesThe = lang === "en" && /^(Ministry|Public|General|National|Central|Communication|Kuwait Banking)\b/.test(body.name.en);
    return (takesThe ? "the " : "") + P(body.name);
  }

  function h(tag, props, children) {
    var n = doc.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "text") n.textContent = v;
      else if (k === "className") n.className = v;
      else if (k === "on") Object.keys(v).forEach(function (ev) { n.addEventListener(ev, v[ev]); });
      else n.setAttribute(k, v === true ? "" : String(v));
    });
    (children || []).forEach(function (c) {
      if (!c) return;
      n.appendChild(typeof c === "string" ? doc.createTextNode(c) : c);
    });
    return n;
  }

  function mount(node, children) {
    node.textContent = "";
    children.forEach(function (c) { if (c) node.appendChild(c); });
  }

  function listSep() { return lang === "ar" ? "، " : ", "; }

  /* Data */

  function loadData() {
    var state$ = doc.getElementById("dataState");
    state$.textContent = t("loading");
    Promise.all([
      fetch("data/registry.json", { cache: "no-cache" }).then(function (r) { return r.json(); }),
      fetch("data/feed.json", { cache: "no-cache" }).then(function (r) { return r.json(); })
    ]).then(function (both) {
      state.data = { bodies: both[0].bodies || [], feed: both[1] };
      /* Sample bodies are fictional, so they are not counted as official bodies. */
      state.meta = { bodies: (both[0].bodies || []).filter(function (b) { return !b.sample; }).length, feed: both[1].count || 0 };
      showDataState();
    }).catch(function () {
      state.data = { bodies: [], feed: { domains: [], numbers: [] } };
      state.meta = null;
      showDataState();
    });
  }

  function showDataState() {
    var node = doc.getElementById("dataState");
    if (!state.meta) { node.textContent = t("offline"); node.classList.add("is-warn"); return; }
    node.classList.remove("is-warn");
    /* The list is mentioned only once it has something in it. */
    node.textContent = t(state.meta.feed ? "readyWithList" : "ready", { bodies: state.meta.bodies, feed: state.meta.feed });
  }

  /* Rendering */

  function renderChannels() {
    mount(doc.getElementById("channels"), CHANNELS.map(function (c) {
      return h("button", {
        type: "button",
        className: "chip",
        role: "radio",
        "aria-checked": c.id === state.channel ? "true" : "false",
        text: c[lang],
        on: {
          click: function () {
            state.channel = c.id;
            renderChannels();
          }
        }
      });
    }));
  }

  function renderDataLinks() {
    mount(doc.getElementById("dataLinks"), DATA_FILES.map(function (d) {
      return h("li", {}, [
        h("a", { href: "data/" + d.file, dir: "ltr", text: d.file }),
        h("span", { text: " " + d[lang] })
      ]);
    }));
  }

  function icon(status) {
    var NS = "http://www.w3.org/2000/svg";
    var svg = doc.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "icon icon-" + status);
    var mark = doc.createElementNS(NS, status === "info" ? "circle" : "path");
    if (status === "info") { mark.setAttribute("cx", "8"); mark.setAttribute("cy", "8"); mark.setAttribute("r", "2.2"); }
    else mark.setAttribute("d", status === "pass" ? "M4.5 8.5 7 11 11.5 5.5" : "M5 5 11 11M11 5 5 11");
    svg.appendChild(mark);
    return svg;
  }

  /* A domain name stays on one line when it fits, so it can be read letter by letter. */
  function withHosts(text) {
    return text.split(/((?:[a-z0-9-]+\.)+[a-z]{2,})/i).filter(Boolean).map(function (part, i) {
      return /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(part) ? h("span", { className: "host", text: part }) : part;
    });
  }

  function line(status, text, source) {
    return h("li", { className: "check st-" + status }, [
      h("span", { className: "check-icon" }, [icon(status)]),
      h("div", { className: "check-text" }, [
        h("p", {}, withHosts(text)),
        source ? h("p", { className: "src" }, [h("a", { href: source, rel: "noopener", text: t("sourceLabel") })]) : null
      ])
    ]);
  }

  function render(result) {
    var box = doc.getElementById("result");
    box.hidden = false;

    var verdictMap = {
      listed: ["vListed", "vListedWhy", "adviceBad"],
      impersonation: ["vImpersonation", "vImpersonationWhy", "adviceBad"],
      official: ["vOfficial", "vOfficialWhy", "adviceOfficial"],
      unverified: ["vUnverified", "vUnverifiedWhy", "adviceUnknown"]
    }[result.verdict];

    var findings = [];
    findings.push(line("info", result.hosts.length ? t("fLinks", { list: result.hosts.join(listSep()) }) : t("fNoLinks")));
    if (result.phones.length) findings.push(line("info", t("fPhones", { list: result.phones.join(listSep()) })));
    findings.push(line("info", result.claimed ? t("fClaim", { name: named(result.claimed) }) : t("fNoClaim")));

    /* Say so whenever a fictional sample body takes part in the result. */
    var samples = [];
    [result.claimed]
      .concat(result.official.map(function (o) { return o.body; }))
      .concat(result.lookalike.map(function (l) { return l.body; }))
      .forEach(function (b) { if (b && b.sample && samples.indexOf(b) < 0) samples.push(b); });
    samples.forEach(function (b) { findings.push(line("info", t("fSample", { name: named(b) }))); });

    if (result.listed.length) findings.push(line("flag", t("fListed", { list: result.listed.join(listSep()) })));
    result.lookalike.forEach(function (l) { findings.push(line("flag", t("fLookalike", { host: l.host, name: named(l.body) }))); });
    result.official.forEach(function (o) { findings.push(line("pass", t("fOfficial", { host: o.host, name: named(o.body) }))); });
    result.unknown.forEach(function (u) { findings.push(line("info", t("fUnknown", { host: u }))); });

    result.matchedNumbers.forEach(function (n) {
      findings.push(line("pass", t("fNumberMatch", { number: n, name: named(result.claimed) })));
    });
    result.unpublishedNumbers.forEach(function (n) {
      findings.push(line("flag", t("fNumberUnknown", {
        number: n,
        name: named(result.claimed),
        list: result.published.join(listSep())
      })));
    });

    if (result.broken.length) {
      result.broken.forEach(function (b) { findings.push(line("flag", t("fPolicy", { text: P(b.policy.text) }), b.policy.source)); });
    } else {
      findings.push(line("pass", t("fNoPolicy")));
    }
    findings.push(result.pressure ? line("flag", t("fPressure")) : line("pass", t("fNoPressure")));

    mount(box, [
      h("div", { className: "verdict-head" }, [
        h("p", { className: "small-label", text: t("verdict") }),
        h("p", { className: "stamp stamp-in v-" + result.verdict, text: t(verdictMap[0]) })
      ]),
      h("p", { className: "verdict-why", text: t(verdictMap[1]) }),
      h("p", { className: "small-label", text: t("checks") }),
      h("ol", { className: "checks" }, findings),
      h("p", { className: "small-label", text: t("todo") }),
      h("p", { className: "todo", text: t(verdictMap[2]) })
    ]);
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function run(event) {
    event.preventDefault();
    var text = doc.getElementById("text").value.trim();
    var box = doc.getElementById("result");
    if (!text) {
      box.hidden = false;
      mount(box, [h("p", { className: "todo", text: t("empty") })]);
      return;
    }
    render(window.AsliChecker.check({ text: text, channel: state.channel }, state.data || { bodies: [], feed: {} }));
  }

  function applyLang() {
    doc.documentElement.setAttribute("lang", lang);
    doc.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    doc.title = t("title") + " | " + (lang === "ar" ? "أصلي" : "Asli");
    doc.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = t(n.getAttribute("data-t")); });
    doc.querySelectorAll("[data-t-placeholder]").forEach(function (n) { n.setAttribute("placeholder", t(n.getAttribute("data-t-placeholder"))); });
    doc.querySelectorAll("[data-t-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-t-aria"))); });
    doc.getElementById("lang").setAttribute("lang", lang === "ar" ? "en" : "ar");
    renderChannels();
    renderDataLinks();
    showDataState();
    doc.getElementById("result").hidden = true;
  }

  doc.getElementById("lang").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { window.localStorage.setItem("asli.lang", lang); } catch (e) { /* ignore */ }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search);
    } catch (e) { /* ignore */ }
    applyLang();
  });

  doc.getElementById("form").addEventListener("submit", run);
  doc.getElementById("clear").addEventListener("click", function () {
    doc.getElementById("text").value = "";
    doc.getElementById("result").hidden = true;
    doc.getElementById("text").focus();
  });

  applyLang();
  loadData();
})();
