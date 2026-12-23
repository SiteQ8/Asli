/*
  Asli content.

  Every word on the home page and in PROJECT.md and PROJECT.ar.md comes from this file.
  Each text is a pair with an Arabic (ar) and an English (en) value.
  tests/content.test.mjs checks that both are there, that numbers match in the two
  languages, and that the Arabic punctuation is right.
*/
(function (root) {
  "use strict";

  var ASLI = {
    version: "0.4.0",
    published: "2026-09-23",
    site: "https://asli.3li.info/",
    repo: "https://github.com/SiteQ8/Asli",

    t: {
      "meta.title": {
        ar: "أصلي | درع الكويت في وجه الاحتيال",
        en: "Asli | Kuwait's open scam shield"
      },
      "meta.description": {
        ar: "سجل موثق للقنوات الرسمية في الكويت تقارن به أي رسالة تصلك، وقائمة بروابط الاحتيال وأرقامه لا يدخلها شيء قبل مراجعته.",
        en: "A checked registry of Kuwait's official channels to compare any message with, and a scam list that nothing enters before it is reviewed."
      },

      "nav.skip": { ar: "انتقل إلى المحتوى", en: "Skip to the content" },
      "nav.lang": { ar: "English", en: "العربية" },
      "nav.langLabel": { ar: "اعرض الصفحة بالإنجليزية", en: "Show this page in Arabic" },
      "nav.check": { ar: "افحص رسالة", en: "Check a message" },
      "nav.report": { ar: "أبلغ عن احتيال", en: "Report a scam" },
      "nav.help": { ar: "تعرضت للاحتيال", en: "I was scammed" },
      "nav.index": { ar: "في هذه الصفحة", en: "On this page" },

      "hero.title": { ar: "هل هذه الرسالة أصلية؟", en: "Is this message genuine?" },
      "hero.lead": {
        ar: "تصلك رسالة باسم وزارة أو هيئة أو شركة توصيل ولا تدري إن كانت منها، فيقارنها أصلي بالقنوات الرسمية لتلك الجهة ويبين لك ما طابقها وما خالفها.",
        en: "A message arrives in the name of a ministry, a regulator or a courier and you cannot tell whether they sent it. Asli compares it with that body's official channels and shows you what matches and what does not."
      },
      "hero.name": {
        ar: "الأصلي هو الحقيقي غير المزيف، وللكلمة المعنى نفسه في الهندية والأردية.",
        en: "Asli means genuine in Arabic, and the word has the same meaning in Hindi and Urdu."
      },
      "hero.ctaCheck": { ar: "افحص رسالة", en: "Check a message" },
      "hero.ctaDemo": { ar: "شاهد مثالا", en: "See an example" },
      "hero.already": {
        ar: "إن كنت قد دفعت أو أرسلت رمز التحقق فابدأ بخطوات الساعة الأولى",
        en: "If you have already paid or sent a code, start with the steps for the first hour"
      },
      "hero.status": {
        ar: "في السجل اليوم 23 جهة رسمية، من الوزارات والهيئات إلى البريد والجمارك وشركات التوصيل، ومعها 3 جهات وهمية للتجربة.",
        en: "The registry holds 23 official bodies today, from ministries and regulators to the post, customs and the couriers, with 3 invented ones for trying the tool."
      },
      "hero.langs": {
        ar: "السؤال نفسه بسبع من اللغات التي يتحدث بها الناس في الكويت",
        en: "The same question in seven of the languages people speak in Kuwait"
      },
      "hero.seal": {
        ar: "ختم زخرفي على طريقة طباعة الأوراق النقدية وفي وسطه كلمة أصلي",
        en: "A seal drawn like the line work on a banknote, with the word Asli at its centre"
      },

      "sec.problem": { ar: "المشكلة", en: "The problem" },
      "sec.idea": { ar: "الفكرة", en: "The idea" },
      "sec.demo": { ar: "مثال على الفحص", en: "An example" },
      "sec.how": { ar: "من أين تأتي البيانات", en: "Where the data comes from" },
      "sec.trust": { ar: "قواعد النشر", en: "Rules for listing" },
      "sec.data": { ar: "البيانات", en: "The data" },
      "sec.related": { ar: "أدوات في الموضوع", en: "Related tools" },

      "common.source": { ar: "المصدر", en: "Source" },
      "common.and": { ar: " و", en: " and " },
      "common.listSep": { ar: "، ", en: ", " },

      "problem.title": {
        ar: "يصل الاحتيال إلى كل من في الكويت وبكل لغة",
        en: "Scams reach everyone in Kuwait, in every language"
      },
      "problem.lead": {
        ar: "هذه الأرقام من بيانات رسمية وتقارير منشورة، ومع كل سطر مصدره.",
        en: "These figures come from official statements and published reports, each with its source."
      },
      "problem.analysisLabel": { ar: "ما ينقصنا", en: "What is missing" },
      "problem.analysis": {
        ar: "ينقص الكويت سجل يقرؤه البرنامج كما يقرؤه الإنسان، فيه القنوات الأصلية وروابط الاحتيال المؤكدة وما لا تطلبه منك أي جهة رسمية، فالتحذيرات تنتشر اليوم صورا في وسائل التواصل بلغة أو لغتين ولا يستفيد منها تطبيق بنك ولا متصفح.",
        en: "Kuwait lacks a record that software can read as easily as people: which channels are genuine, which links are confirmed scams, and what no official body will ever ask of you. Today warnings travel as pictures on social media in one or two languages, so neither a bank app nor a browser can use them."
      },

      "idea.title": { ar: "ابدأ من الأصلي", en: "Start from the genuine" },
      "idea.lead": {
        ar: "نطاقات الاحتيال لا تنتهي، أما القنوات الرسمية في الكويت فقليلة ومعروفة، لذلك يبدأ كل فحص من قائمة الأصلي ثم ينظر في قائمة المزيف.",
        en: "Scam domains never run out, while Kuwait's official channels are few and known. So every check starts from the list of genuine channels and only then looks at the list of fakes."
      },
      "idea.blockTitle": { ar: "قائمة حجب وحدها", en: "A blocklist alone" },
      "idea.regTitle": { ar: "قائمة الأصلي أولا", en: "The genuine list first" },
      "idea.openTitle": { ar: "لماذا ننشر الشيفرة والبيانات", en: "Why the code and the data are public" },
      "idea.localTitle": { ar: "ما لا تعرفه أدوات الفحص العالمية", en: "What global checkers do not know" },
      "idea.local": {
        ar: "لا تعرف أدوات الفحص العالمية أن وزارة الداخلية لا ترسل المخالفات في رسائل نصية، ولا أن البنوك لا تطلب رمز التحقق من أحد، ولا أي النطاقات التي تبدو كويتية هو الأصلي، وعلى هذه المعرفة المحلية يقوم أصلي.",
        en: "Global checkers do not know that the Ministry of Interior never sends fines by text message, that banks never ask anyone for a one-time code, or which of the domains that look Kuwaiti is the real one. Asli is built on that local knowledge."
      },

      "demo.title": { ar: "مثال على الفحص", en: "A message, checked" },
      "demo.lead": {
        ar: "اختر رسالة ليقرأها أصلي أمامك، فيستخرج روابطها ومن تدعي أنها منه ثم يقارن ذلك بالسجل ويبين سبب الحكم.",
        en: "Pick a message and watch Asli read it: the links, who it claims to be from, how that compares with the registry, and the reason for the verdict."
      },
      "demo.notice": {
        ar: "الرسائل هنا مكتوبة للعرض وروابطها على النطاق المحجوز example عدا نطاق وزارة الداخلية في مثال سهل، أما الفحص فيجري فعلا بالمحرك والسجل اللذين تعمل بهما صفحة الفحص، والبنوك وشركات الاتصالات في السجل وهمية فأسماؤها ونطاقاتها وأرقامها مختلقة.",
        en: "Demo data: these messages were written for the page, and their links use the reserved example domain, apart from the ministry's own domain in the Sahel sample. The check itself is real and runs on the same code and the same registry as the check page. The banks and telcos in the registry are fictional, so their names, domains and numbers are invented."
      },
      "demo.samples": { ar: "الرسائل", en: "Messages" },
      "demo.from": { ar: "المرسل", en: "From" },
      "demo.channel": { ar: "وصلت في", en: "Arrived by" },
      "demo.checks": { ar: "ما فحصه أصلي", en: "What Asli checked" },
      "demo.verdict": { ar: "الحكم", en: "Verdict" },
      "demo.todo": { ar: "ماذا تفعل", en: "What to do" },
      "demo.loading": { ar: "يجري تحميل السجل", en: "Loading the registry" },
      "demo.offline": {
        ar: "تعذر تحميل السجل، فأعد المحاولة حين يعود الاتصال.",
        en: "The registry could not be loaded. Try again once the connection is back."
      },

      "step.read": { ar: "القراءة", en: "Reading" },
      "step.registry": { ar: "السجل", en: "Registry" },
      "step.lookalike": { ar: "التشابه", en: "Lookalike" },
      "step.policy": { ar: "طريقة التواصل", en: "How they contact people" },
      "step.pressure": { ar: "الاستعجال", en: "Pressure" },

      "status.flag": { ar: "تحذير", en: "Warning" },
      "status.pass": { ar: "سليم", en: "Clear" },
      "status.info": { ar: "معلومة", en: "Note" },
      "status.none": { ar: "لا ينطبق", en: "Not applicable" },

      "f.links": { ar: "في الرسالة هذه الروابط: {links}", en: "Links in the message: {links}" },
      "f.noLinks": { ar: "لا روابط في الرسالة.", en: "There are no links in the message." },
      "f.claim": { ar: "تقول الرسالة إنها من {entity}.", en: "It says it comes from {entity}." },
      "f.noClaim": { ar: "لا تذكر الرسالة أي جهة رسمية.", en: "It does not name an official body." },
      "f.regMiss": {
        ar: "النطاق {host} ليس من نطاقات {entity}، والمسجل للجهة هو {official}.",
        en: "{host} does not belong to {entity}. The registry lists {official}."
      },
      "f.regHit": { ar: "النطاق {host} من نطاقات {entity} في السجل.", en: "{host} is one of the domains of {entity} in the registry." },
      "f.regUnknown": { ar: "لا يعرف السجل النطاق {host}.", en: "The registry does not know {host}." },
      "f.regNone": { ar: "ليس في الرسالة ما يقارن بالسجل.", en: "There is nothing in the message to compare with the registry." },
      "f.look": { ar: "يستعير النطاق {host} اسم {entity} ليبدو رسميا.", en: "{host} borrows the name of {entity} to look official." },
      "f.noLook": { ar: "لا يوجد اسم يقلد اسما رسميا.", en: "No name imitates an official one." },
      "f.policyBreak": { ar: "تخالف الرسالة إعلانا رسميا: {policy}", en: "It goes against a public announcement: {policy}" },
      "f.policyOk": { ar: "لا تخالف الرسالة ما أعلنته الجهة عن تواصلها.", en: "It does not go against anything the body has announced." },
      "f.policyNone": {
        ar: "لا تذكر الرسالة جهة رسمية، فلا يوجد إعلان تقارن به.",
        en: "It names no official body, so there is no announcement to compare it with."
      },
      "f.pressure": {
        ar: "تستعجلك الرسالة بمهلة أو تهديد أو طلب فوري.",
        en: "It hurries you with a deadline, a threat or an order to act now."
      },
      "f.noPressure": { ar: "لا استعجال في الرسالة ولا تهديد.", en: "It does not hurry or threaten you." },

      "v.impersonation": { ar: "انتحال صفة", en: "Impersonation" },
      "v.impersonationWhy": {
        ar: "تتحدث الرسالة باسم جهة رسمية أو بنك، ولا شيء في السجل يؤيدها.",
        en: "It speaks for an official body or a bank, and nothing in the registry backs it up."
      },
      "v.official": { ar: "قناة رسمية", en: "Official channel" },
      "v.officialWhy": {
        ar: "القناة معروفة في السجل، ومع ذلك لا تعط رمز التحقق لأحد.",
        en: "The registry knows this channel. Even so, never give a one-time code to anyone."
      },
      "v.unverified": { ar: "غير مؤكدة", en: "Unverified" },
      "v.unverifiedWhy": {
        ar: "لا يعرف السجل هذا المرسل، وهذا لا يعني أنه آمن.",
        en: "The registry does not know this sender, and that does not mean it is safe."
      },

      "how.title": { ar: "من أين تأتي البيانات", en: "Where the data comes from" },
      "how.lead": {
        ar: "تدخل الأسماء والبلاغات ويراجعها الناس، ثم يخرج ما اعتمد في ملفات وصفحات يستخدمها الجميع.",
        en: "Names and reports come in, people review them, and what is approved goes out in files and pages that anyone can use."
      },

      "trust.title": { ar: "قواعد النشر", en: "The rules for listing" },
      "trust.lead": {
        ar: "قد تضر قائمة الاحتيال بريئا إن أخطأت، لذلك وضعت هذه القواعد قبل أول إدراج.",
        en: "A scam list can hurt an innocent owner when it is wrong, so these rules were set before the first listing."
      },

      "data.title": { ar: "البيانات للتنزيل", en: "The data, to download" },
      "data.lead": {
        ar: "هذه هي الملفات التي تعمل بها صفحات أصلي، ويستطيع أي بنك أو شركة اتصالات أو مطور أن يربطها بأنظمته برخصة CC BY 4.0.",
        en: "These are the files Asli's own pages run on. Any bank, telco or developer can connect them to their systems under CC BY 4.0."
      },
      "data.file": { ar: "الملف", en: "File" },
      "data.use": { ar: "ما فيه", en: "What it holds" },
      "data.mcp": {
        ar: "وللمساعدات الذكية خادم MCP يجيب من السجل نفسه",
        en: "For AI assistants there is an MCP server that answers from the same registry"
      },

      "related.title": { ar: "أدوات في الموضوع نفسه", en: "Related tools" },
      "related.lead": {
        ar: "أدوات لعلي العنزي تعالج المشكلة من جوانب أخرى.",
        en: "Other tools by Ali AlEnezi that work on other sides of the problem."
      },

      "footer.by": {
        ar: "أصلي من عمل علي العنزي، شيفرته برخصة MIT وبياناته برخصة CC BY 4.0.",
        en: "Asli is by Ali AlEnezi. The code is under the MIT licence and the data under CC BY 4.0."
      },
      "footer.source": { ar: "الشيفرة على GitHub", en: "Code on GitHub" },
      "footer.text": { ar: "نص الصفحة كاملا", en: "This page as text" },
      "footer.policy": { ar: "سياسة الإدراج", en: "Listing policy" },
      "footer.privacy": { ar: "الخصوصية", en: "Privacy" },

      "md.live": { ar: "الموقع", en: "The site" },
      "md.otherLang": { ar: "النسخة الإنجليزية", en: "Arabic version" },
      "md.built": {
        ar: "يبنى هذا الملف من ملف المحتوى في الموقع، فأي تعديل يكون هناك.",
        en: "This file is built from the site's content file, so make any change there."
      },
      "md.message": { ar: "الرسالة", en: "Message" }
    },

    /* The same question in seven languages. */
    questions: [
      { lang: "ar", dir: "rtl", text: "هل هي أصلية؟", name: { ar: "العربية", en: "Arabic" } },
      { lang: "en", dir: "ltr", text: "Is it genuine?", name: { ar: "الإنجليزية", en: "English" } },
      { lang: "hi", dir: "ltr", text: "क्या यह असली है?", name: { ar: "الهندية", en: "Hindi" } },
      { lang: "ur", dir: "rtl", text: "کیا یہ اصلی ہے؟", name: { ar: "الأردية", en: "Urdu" } },
      { lang: "ml", dir: "ltr", text: "ഇത് യഥാർത്ഥമാണോ?", name: { ar: "المالايالامية", en: "Malayalam" } },
      { lang: "bn", dir: "ltr", text: "এটা কি আসল?", name: { ar: "البنغالية", en: "Bengali" } },
      { lang: "tl", dir: "ltr", text: "Totoo ba ito?", name: { ar: "التاغالوغية", en: "Tagalog" } }
    ],

    /* Evidence. Facts only, each with its source. What we make of them is in problem.analysis. */
    evidence: [
      {
        year: 2025,
        fact: {
          ar: "سجلت في الكويت عام 2024 نحو 3000 قضية جرائم إلكترونية، وكانت الرسائل النصية المزيفة التي تنتحل صفة الجهات الرسمية والبنوك أكثر أنواع الاحتيال شيوعا.",
          en: "About 3,000 cybercrime cases were reported in Kuwait in 2024, and fake text messages impersonating official bodies and banks were the most common type of fraud."
        },
        source: {
          ar: "إدارة مكافحة الجرائم الإلكترونية بوزارة الداخلية، بحسب MEA Tech Watch في يوليو 2025",
          en: "Ministry of Interior Cybercrime Department, reported by MEA Tech Watch, July 2025"
        },
        url: "https://meatechwatch.com/?p=26822"
      },
      {
        year: 2025,
        fact: {
          ar: "أغلقت وحدة تنسيق مختصة منذ عام 2023 أكثر من 2300 موقع احتيالي، وأوقفت أكثر من 2200 رقم واتساب مزيف.",
          en: "Since 2023, a dedicated coordination unit has shut down more than 2,300 scam websites and disconnected more than 2,200 fake WhatsApp numbers."
        },
        source: {
          ar: "إدارة مكافحة الجرائم الإلكترونية بوزارة الداخلية، بحسب MEA Tech Watch في يوليو 2025",
          en: "Ministry of Interior Cybercrime Department, reported by MEA Tech Watch, July 2025"
        },
        url: "https://meatechwatch.com/?p=26822"
      },
      {
        year: 2026,
        fact: {
          ar: "ترسل وزارة الداخلية إشعارات المخالفات المرورية في تطبيق سهل وحده ولا ترسلها في رسائل نصية، ومع ذلك تتكرر الرسائل التي تطالب الناس بسداد مخالفات.",
          en: "The Ministry of Interior sends traffic violation notices only through the Sahel app, never by text message, yet scam texts demanding payment of fines keep circulating."
        },
        source: {
          ar: "بيان وزارة الداخلية، بحسب كويت تايمز في 27 يناير 2026",
          en: "Ministry of Interior statement, reported by Kuwait Times, 27 January 2026"
        },
        url: "https://kuwaittimes.com/article/39064/kuwait/other-news/moi-warns-against-scammers/"
      },
      {
        year: 2026,
        fact: {
          ar: "حذرت هيئة الاتصالات وتقنية المعلومات في أغسطس 2026 مستخدمي آيفون من رسائل تصيد في آي مسج تنتحل صفة شركات التوصيل والبريد.",
          en: "In August 2026 CITRA warned iPhone users about an iMessage phishing campaign posing as delivery and postal companies."
        },
        source: {
          ar: "تنبيه هيئة الاتصالات وتقنية المعلومات، بحسب ARY News في 18 أغسطس 2026",
          en: "CITRA alert, reported by ARY News, 18 August 2026"
        },
        url: "https://arynews.tv/kuwait-warns-iphone-users"
      },
      {
        year: 2026,
        fact: {
          ar: "أكثر من 7 من كل 10 سكان في الكويت وافدون، فقد بلغت نسبتهم 71.5 بالمئة في نهاية عام 2025، والهنود وحدهم أكثر من مليون نسمة.",
          en: "More than 7 in 10 residents are expatriates: 71.5% at the end of 2025, with Indians alone above one million."
        },
        source: {
          ar: "الهيئة العامة للمعلومات المدنية، بحسب كويت تايمز في 28 يناير 2026",
          en: "Public Authority for Civil Information, reported by Kuwait Times, 28 January 2026"
        },
        url: "https://kuwaittimes.com/article/39124/kuwait/other-news/kuwaits-population-grows-5/"
      },
      {
        year: 2026,
        fact: {
          ar: "يستخدم الإنترنت 99 بالمئة من السكان، أي نحو 5 ملايين شخص في نهاية عام 2025.",
          en: "99% of the population uses the internet, about 5 million people at the end of 2025."
        },
        source: {
          ar: "داتا ريبورتال، تقرير الكويت الرقمي 2026",
          en: "DataReportal, Digital 2026: Kuwait"
        },
        url: "https://datareportal.com/reports/digital-2026-kuwait"
      },
      {
        year: 2021,
        fact: {
          ar: "التوعية قائمة منذ سنوات، فبنك الكويت المركزي واتحاد مصارف الكويت يديران حملة دراية مع البنوك الكويتية كلها منذ عام 2021.",
          en: "Awareness work already exists: the Central Bank of Kuwait and the Kuwait Banking Association have run the Diraya campaign with every Kuwaiti bank since 2021."
        },
        source: {
          ar: "بيان صحفي لبنك الكويت المركزي في 3 فبراير 2021",
          en: "Central Bank of Kuwait press release, 3 February 2021"
        },
        url: "https://www.cbk.gov.kw/en/cbk-news/announcements-and-press-releases/press-releases/2021/02/202102031030-diraya-campaign-launches-video-addressing-e-crimes"
      }
    ],

    idea: {
      block: [
        {
          ar: "تتأخر خطوة دائما، فالنطاق الجديد يبدو سليما إلى أن يبلغ عنه أحد.",
          en: "It is always a step behind, because a new domain looks clean until someone reports it."
        },
        {
          ar: "لا تقول إلا «معروف بالاحتيال»، وتسكت عما سواه.",
          en: "It can only say “known scam” and is silent about everything else."
        }
      ],
      registry: [
        {
          ar: "تعرف نطاقات كل جهة رسمية وتطبيقاتها وأرقامها، ومن أين أخذ كل منها.",
          en: "It knows each official body's domains, apps and numbers, and where each one was published."
        },
        {
          ar: "تعرف ما أعلنته الجهة عن تواصلها مع الناس، كإرسال إشعارات المخالفات المرورية في تطبيق سهل وحده.",
          en: "It knows what a body has said about how it contacts people, such as sending traffic fine notices only in the Sahel app."
        },
        {
          ar: "تنبه إلى كل من يدعي أنه جهة رسمية من خارج قنواتها، ولو لم يبلغ عنه أحد.",
          en: "It flags anyone who claims to be an official body from outside its channels, even if no one has reported them."
        }
      ],
      open: [
        {
          title: { ar: "الثقة", en: "Trust" },
          body: {
            ar: "مع كل إدراج أدلته، ويحفظ سجل Git كل تغيير ومتى وقع ومن أجراه.",
            en: "Every listing comes with its evidence, and the Git history records each change, when it was made and by whom."
          }
        },
        {
          title: { ar: "الاستفادة", en: "Reuse" },
          body: {
            ar: "يستطيع أي بنك أو شركة اتصالات أو مدرسة أن يأخذ البيانات بصيغ معروفة من غير عقد.",
            en: "Any bank, telco or school can take the data in standard formats without a contract."
          }
        },
        {
          title: { ar: "البقاء", en: "Durability" },
          body: {
            ar: "لا يتوقف على راع واحد، فمن أراد أن ينسخه ويكمله فله ذلك.",
            en: "It does not depend on one sponsor. Anyone who wants to copy it and carry on can do so."
          }
        },
        {
          title: { ar: "الكلفة", en: "Cost" },
          body: {
            ar: "يعمل على GitHub Pages وGitHub Actions من غير خادم يدار ولا كلفة تشغيل.",
            en: "It runs on GitHub Pages and GitHub Actions, with no server to manage and no running cost."
          }
        }
      ]
    },

    /* Demo samples. They run on the real checker against the real registry, the
       same code and data as the check page. Links use the reserved example
       domain, apart from one genuine official domain in the Sahel sample. */
    demo: {
      samples: [
        {
          id: "fine",
          label: { ar: "مخالفة في رسالة نصية", en: "Fine by text message" },
          channel: "sms",
          channelName: { ar: "رسالة نصية", en: "Text message" },
          from: { ar: "رقم مجهول", en: "Unknown number" },
          lang: "ar",
          text: "وزارة الداخلية: عليك مخالفة مرورية بقيمة 20 دينارا يجب سدادها خلال 24 ساعة وإلا تضاعف إلى 200 دينار، ادفع الآن عبر moi-kw-fines.example",
          advice: {
            ar: "لا تضغط على الرابط وراجع مخالفاتك في تطبيق سهل، وإن كنت قد دفعت فاتصل ببنكك فورا ثم أبلغ وزارة الداخلية.",
            en: "Do not open the link. Check your fines in the Sahel app. If you already paid, call your bank now, then report the message to the Ministry of Interior."
          },
          expect: "impersonation"
        },
        {
          id: "parcel",
          label: { ar: "رسوم شحنة في آي مسج", en: "Parcel fee on iMessage" },
          channel: "imessage",
          channelName: { ar: "آي مسج", en: "iMessage" },
          from: "kwpost-help@mail.example",
          lang: "en",
          text: "Kuwait Post: your parcel is on hold at customs. Pay the 0.350 KD fee within 24 hours at kwpost-delivery.example or it will be returned.",
          advice: {
            ar: "لا تدفع من الرابط بل تتبع شحنتك من تطبيق شركة الشحن أو موقعها الرسمي، ثم أبلغ عن الرسالة بأنها غير مرغوب فيها واحذفها.",
            en: "Do not pay through the link. Track the parcel in the courier's own app or website, then report the message as junk and delete it."
          },
          expect: "impersonation"
        },
        {
          id: "sahel",
          label: { ar: "إشعار في تطبيق سهل", en: "Notice in the Sahel app" },
          channel: "app",
          channelName: { ar: "داخل تطبيق سهل", en: "Inside the Sahel app" },
          from: { ar: "وزارة الداخلية", en: "Ministry of Interior" },
          lang: "ar",
          text: "وزارة الداخلية: سجلت عليك مخالفة مرورية، ويمكنك الاطلاع عليها وسدادها من خدمات الوزارة داخل التطبيق أو في moi.gov.kw",
          advice: {
            ar: "ادفع من داخل التطبيق ولا تنتقل منه إلى رابط خارجي، ولا تعط رمز التحقق لأحد.",
            en: "Pay inside the app, do not follow a link out of it, and never give a one-time code to anyone."
          },
          expect: "official"
        },
        {
          id: "code",
          label: { ar: "طلب رمز التحقق في واتساب", en: "Code request on WhatsApp" },
          channel: "whatsapp",
          channelName: { ar: "واتساب", en: "WhatsApp" },
          from: "+965 0000 0000",
          lang: "en",
          text: "Dear customer, your card will be blocked today. Reply with the verification code we just sent to keep it active.",
          advice: {
            ar: "لا ترسل الرمز لأحد، واتصل ببنكك على الرقم المطبوع خلف بطاقتك.",
            en: "Do not send the code to anyone. Call your bank on the number printed on the back of your card."
          },
          expect: "impersonation"
        }
      ]
    },

    /* What the repository really does, in the order it happens. */
    stages: [
      {
        id: "signals",
        title: { ar: "ما يدخل", en: "What comes in" },
        parts: [
          {
            title: { ar: "سجلات الشهادات", en: "Certificate logs" },
            body: {
              ar: "تكتب كل شهادة TLS عند صدورها في سجلات علنية، فيقرأ أصلي هذه السجلات كل ست ساعات ويلتقط الأسماء التي تستعير اسم جهة كويتية.",
              en: "Every TLS certificate is written to a public log. Asli reads those logs every six hours and picks out names that borrow the name of a Kuwaiti body."
            }
          },
          {
            title: { ar: "بلاغات الناس", en: "Reports from people" },
            body: {
              ar: "يلصق صاحب البلاغ الرسالة في صفحة البلاغ، فتزال بياناته الشخصية على جهازه قبل أن يرسل شيئا.",
              en: "The person reporting pastes the message into the report page, which strips their own details on their device before anything is sent."
            }
          }
        ]
      },
      {
        id: "review",
        title: { ar: "المراجعة", en: "Review" },
        parts: [
          {
            title: { ar: "نقاط الاشتباه", en: "Scoring" },
            body: {
              ar: "يأخذ كل اسم نقاطا على ما فيه من علامات، كحرف مبدل أو كلمة دفع أو استضافة مجانية، ولا يأخذ شيئا ما لم يحمل اسما يعرفه السجل.",
              en: "Each name scores points for its signs, such as a swapped letter, a payment word or free hosting. It scores nothing unless it carries a name the registry knows."
            }
          },
          {
            title: { ar: "موافقتان", en: "Two approvals" },
            body: {
              ar: "لا يدخل القائمة شيء إلا بموافقة مراجعين اثنين، وتحفظ الموافقتان مع الأدلة.",
              en: "Nothing enters the list without the approval of two reviewers, and both approvals are kept with the evidence."
            }
          }
        ]
      },
      {
        id: "data",
        title: { ar: "ما يخرج", en: "What goes out" },
        parts: [
          {
            title: { ar: "سجل القنوات الرسمية", en: "Registry of official channels" },
            body: {
              ar: "نطاقات كل جهة وتطبيقاتها وأرقامها وما أعلنته عن تواصلها، ومع كل قيد مصدره وتاريخ التحقق منه.",
              en: "Each body's domains, apps, numbers and what it has said about how it contacts people. Every entry has its source and the date it was checked."
            }
          },
          {
            title: { ar: "قائمة الاحتيال", en: "The scam list" },
            body: {
              ar: "الروابط والأرقام وأسماء المرسلين بعد اعتمادها، في 8 صيغ تقرؤها أنظمة الحجب ومنصات تبادل مؤشرات التهديد.",
              en: "Links, numbers and sender names once approved, in 8 formats that blocking systems and threat platforms read."
            }
          }
        ]
      },
      {
        id: "use",
        title: { ar: "أين تستخدم", en: "Where it is used" },
        parts: [
          {
            title: { ar: "صفحة الفحص", en: "The check page" },
            body: {
              ar: "تلصق فيها الرسالة فتأخذ الحكم وسببه، والفحص كله في متصفحك ويعمل بلا اتصال بعد الزيارة الأولى.",
              en: "Paste the message and get a verdict with its reason. The whole check happens in your browser and works offline after the first visit."
            }
          },
          {
            title: { ar: "صفحة من تعرض للاحتيال", en: "The page for someone already scammed" },
            body: {
              ar: "خطوات الساعة الأولى بترتيبها، من الاتصال بالبنك إلى حفظ الأدلة.",
              en: "The steps of the first hour in order, from calling the bank to keeping the evidence."
            }
          }
        ]
      }
    ],

    trust: [
      {
        id: "evidence",
        title: { ar: "الأدلة", en: "Evidence" },
        body: {
          ar: "يحفظ مع كل إدراج سببه وأدلته، كلقطة الشاشة ووقت التقاطها أو بيانات الشهادة.",
          en: "Each listing is stored with its reason and its evidence, such as a screenshot and the time it was taken, or the certificate record."
        }
      },
      {
        id: "keys",
        title: { ar: "موافقتان", en: "Two approvals" },
        body: {
          ar: "لا يدرج شيء بقرار شخص واحد، فكل إدراج يحتاج إلى موافقة مراجعين اثنين.",
          en: "No one can list anything alone. Every listing needs the approval of two reviewers."
        }
      },
      {
        id: "expiry",
        title: { ar: "مدة الإدراج", en: "Expiry" },
        body: {
          ar: "ينتهي الإدراج بعد 90 يوما ما لم يؤكد من جديد، لأن النطاقات تنتقل من مالك إلى آخر.",
          en: "A listing expires after 90 days unless it is confirmed again, because domains change hands."
        }
      },
      {
        id: "appeals",
        title: { ar: "الاعتراض", en: "Appeals" },
        body: {
          ar: "لأي شخص أن يعترض على إدراج، والهدف أن يبت في اعتراضه خلال 72 ساعة، ويسجل كل حذف مع سببه.",
          en: "Anyone can appeal a listing. The target is a decision within 72 hours, and every removal is recorded with its reason."
        }
      },
      {
        id: "privacy",
        title: { ar: "الخصوصية", en: "Privacy" },
        body: {
          ar: "لا تدخل القائمة أي بيانات شخصية، وتزال بيانات صاحب البلاغ على جهازه، وفق مبادئ لائحة حماية خصوصية البيانات الصادرة عن هيئة الاتصالات وتقنية المعلومات بالقرار رقم 26 لسنة 2024.",
          en: "No personal data enters the list, and the reporter's own details are removed on their device, following the principles of CITRA's Data Privacy Protection Regulation, Resolution No. 26 of 2024."
        },
        url: "https://www.tamimi.com/news/kuwait-data-privacy-protection-regulations"
      },
      {
        id: "neutrality",
        title: { ar: "الحياد", en: "Neutrality" },
        body: {
          ar: "لا إعلانات ولا تتبع ولا إدراج مدفوع، ومن يدعم العمل لا يشتري به إدراجا ولا حذفا.",
          en: "No ads, no tracking and no paid listing. Supporting the work buys neither a listing nor a removal."
        }
      },
      {
        id: "place",
        title: { ar: "مع الجهات الرسمية", en: "Alongside the official bodies" },
        body: {
          ar: "يكمل أصلي عمل الجهات الرسمية، كوحدة إيقاف المواقع في وزارة الداخلية وغرفة «أمان» التي تربط البنوك بالنيابة العامة ووحدة الجرائم المالية، فيوجه الضحايا إلى بنوكهم وإلى الوزارة ولا يحل محل أي منها.",
          en: "Asli complements official work such as the Ministry of Interior's takedown unit and the Aman virtual room that links banks, the Public Prosecution and the financial crimes unit. It sends victims to their bank and to the ministry, and replaces neither."
        },
        url: "https://meatechwatch.com/?p=26822"
      }
    ],

    /* The files under docs/data, grouped by who would want them. */
    files: [
      { names: ["registry.json"], use: { ar: "القنوات الرسمية ومصادرها وتواريخ التحقق منها", en: "Official channels, their sources and the dates they were checked" } },
      { names: ["feed.json", "feed.csv", "feed.txt"], use: { ar: "قائمة الاحتيال كاملة بأدلتها، ثم في جدول ونص عادي", en: "The scam list in full with its evidence, then as a table and as plain text" } },
      { names: ["hosts.txt", "adguard.txt", "rpz.zone"], use: { ar: "قوائم حجب للجهاز وللمتصفح ولخادم DNS", en: "Blocking lists for a device, a browser and a DNS server" } },
      { names: ["feed.stix2.json", "feed.misp.json"], use: { ar: "للمنصات التي تتبادل مؤشرات التهديد", en: "For platforms that exchange threat indicators" } },
      { names: ["meta.json"], use: { ar: "الأعداد وتاريخ آخر بناء وحال قراءة السجلات", en: "Counts, the date of the last build and how reading the logs went" } }
    ],

    related: [
      { repo: "KWTCyberWatch", name: { ar: "KWTCyberWatch", en: "KWTCyberWatch" }, role: { ar: "يراقب سجلات الشهادات بحثا عن نطاقات تقلد الجهات الكويتية", en: "Watches the certificate logs for domains that imitate Kuwaiti bodies" } },
      { repo: "PhishHunter", name: { ar: "PhishHunter", en: "PhishHunter" }, role: { ar: "يفحص موقعا مشبوها من رابطه وشهادته وبيانات تسجيله", en: "Examines a suspicious site from its link, its certificate and its registration" } },
      { repo: "Ghirbal", name: { ar: "غربال", en: "Ghirbal" }, role: { ar: "يستخرج الروابط والعناوين والبصمات من نص غير مرتب", en: "Pulls links, addresses and hashes out of messy text" } },
      { repo: "Kashif", name: { ar: "كاشف", en: "Kashif" }, role: { ar: "يكشف البيانات الحساسة في ملفاتك من غير أن تغادر متصفحك", en: "Finds sensitive data in your files without them leaving the browser" } },
      { repo: "Wa3i", name: { ar: "وعي", en: "Wa3i" }, role: { ar: "أدلة توعية بالعربية للأفراد والمؤسسات", en: "Awareness guides in Arabic for people and organisations" } },
      { repo: "scam-game", name: { ar: "محقق الاحتيال", en: "Scam Detective" }, role: { ar: "لعبة تدرب على تمييز رسائل الاحتيال", en: "A game that trains people to spot scam messages" } }
    ]
  };

  root.ASLI = ASLI;
})(typeof window !== "undefined" ? window : globalThis);
