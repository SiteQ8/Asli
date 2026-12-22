<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="Asli">
  </picture>
</p>
<!-- /logo -->

# Asli | أصلي

Asli helps people in Kuwait tell whether a message is genuine. It compares the message with a registry of the channels official bodies really use, and with a list of confirmed scam links and numbers. The site works in Arabic and English.

<a href="https://asli.3li.info/?lang=en"><img src="docs/about/shot-en.webp" width="760" alt="The home page of Asli, asking whether a message is genuine, beside its seal"></a>

- Check a message: [asli.3li.info/check.html](https://asli.3li.info/check.html). It runs in the browser and works offline after the first visit.
- Report a scam: [asli.3li.info/report.html](https://asli.3li.info/report.html). Your own details are removed on your device before anything leaves it.
- Already scammed: [asli.3li.info/help.html](https://asli.3li.info/help.html). The first hour in order, with each number taken from the body that published it.
- The data: [registry.json](https://asli.3li.info/data/registry.json), [feed.json](https://asli.3li.info/data/feed.json), [meta.json](https://asli.3li.info/data/meta.json)
- The rules: [listing policy](LISTING-POLICY.md), [appeals](APPEALS.md), [privacy](PRIVACY.md), [security](SECURITY.md)

## Where it stands

The registry holds 23 official bodies: ministries, regulators, Kuwait Post, customs and the couriers. Three fictional bodies, two banks and a telco, stand in for private companies.

The scam list is published in eight formats and is empty. Nothing is listed until two reviewers approve it with evidence.

## Demo data

The bank and telco entries in the registry are hardcoded samples that only show how the tool works, so every brand, domain and number in them is fictional. They are marked `"sample": true`, stay out of the certificate watch and out of the numbers on the help page, and are not counted as official bodies. The messages on the home page are hardcoded samples too, and their links use the reserved example domain. The checks behind them run on the real checker and registry.

## How a message is checked

`docs/checker.js` is the only engine. The check page, the example on the home page, the report page, the MCP server and the tests all run that one file. It looks at:

- links that sit under an official domain, and links that borrow the name of an official body
- who the message says it comes from, and what that body has announced about how it contacts people
- a request for a one-time code, a password or card details, whoever sends it
- a phone number that the named body does not publish
- wording that hurries or threatens

The answer is one of four: confirmed scam, impersonation, official channel, or unverified. Unverified means the registry does not know the sender. It never means safe.

## How lookalike domains are found

Every public TLS certificate is written to a certificate transparency log, so a scam site often shows itself before the first message goes out. A job reads those logs every six hours, scores each name against the registry and raises the ones that borrow the name of a Kuwaiti body.

A name scores nothing unless it carries a name the registry knows, so `moi-kw-fines.example` is raised while `headband.example` is left alone. An official domain always scores zero.

Candidate names are never published. The public state file keeps a hash for each name, the logs carry counts only, and candidates wait in a private review queue. The method, with every threshold and word list, is in this repository and covered by tests. See [watch/README.md](watch/README.md).

## What is in the repository

| Path | What it holds |
| --- | --- |
| `registry/bodies/` | One JSON file per official body: domains, apps, numbers, announcements, sources, date checked. See [registry/README.md](registry/README.md) |
| `feed/entries/` | One JSON file per confirmed scam indicator, with evidence and two approvals. See [feed/README.md](feed/README.md) |
| `docs/` | The site, and the published data under `docs/data/` |
| `docs/redact.js` | Removes civil ID, IBAN, card and account numbers and email addresses from a report, on the device |
| `watch/` | The certificate watch and its public state file |
| `mcp/` | An MCP server that answers from the same registry. See [mcp/README.md](mcp/README.md) |
| `tools/` | Builders, the watch, the scorer and the verifiers, on the Node standard library |
| `tests/` | Checks that fail the build on a bad entry, a stale file or a broken translation |

## Working on it

Every word on the home page comes from `docs/content.js`, as an Arabic and English pair, and [PROJECT.md](PROJECT.md) and [PROJECT.ar.md](PROJECT.ar.md) are built from the same file. The data under `docs/data/` is built from `registry/` and `feed/`, so it is never edited by hand.

```sh
node --test                             # all the tests
node tools/build-data.mjs               # rebuild docs/data after editing registry/ or feed/
node tools/build-project-md.mjs         # rebuild PROJECT.md and PROJECT.ar.md after editing content.js
node tools/ct-watch.mjs --days 2        # read the certificate logs and score what is new
node mcp/asli-mcp.mjs --local           # run the MCP server against the local data
node tools/verify-domains.mjs           # confirm that every listed official domain still answers
node tools/find-contacts.mjs            # collect numbers that bodies publish, as proposals to review
node tools/check-links.mjs              # confirm that every cited source is still reachable
```

The site is plain HTML, CSS and JavaScript with no build step and no dependencies. Rendering the share picture needs a headless browser: `npm i playwright && node tools/render-og.mjs`.

## Limits

- The registry holds what has been checked and nothing else. A body that is not in it comes back as unverified.
- SMS sender names are not documented yet, so a message is not judged by its sender name.
- The word lists cover Arabic and English. A message in another language is still checked for its links and numbers.
- The watch reads the logs through crt.sh, which is often busy. `meta.json` says how the last run went.

Corrections to the registry are the most useful contribution. [CONTRIBUTING.md](CONTRIBUTING.md) says how to send one.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Asli is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Asli’s registry grows with every official announcement about how a body contacts people and with every new scam that spreads. The scam examples in the book are taken from it, with their sources. It adds:

- Local scam messages explained sign by sign: the traffic fine, the parcel fee, the request for a code (chapter 2, Threat Actors and Landmark Incidents)
- What official bodies have announced about how they contact people, each with its source (chapter 21, People, Culture and Workforce)
- The first hour for someone who has paid or sent a code, with the phone numbers the bodies publish themselves (chapter 21, People, Culture and Workforce)
- An MCP server that lets an AI assistant answer from a checked registry and not from a guess (chapter 22, Emerging Technologies)

The [About page](https://asli.3li.info/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

يقارن أصلي الرسالة التي تصلك بالقنوات الرسمية في الكويت، ليعرف كل من يعيش فيها إن كانت الرسالة من الجهة التي تذكرها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يزيد سجل أصلي مع كل إعلان رسمي عن طريقة تواصل وكل حيلة جديدة تنتشر، ومنه تؤخذ أمثلة الاحتيال في الكتاب بمصادرها.

- رسائل احتيال محلية مشروحة علامة علامة، كالمخالفة المرورية ورسوم الشحنة وطلب رمز التحقق (الفصل 2، التهديدات والمهاجمون)
- ما أعلنته الجهات الرسمية عن طريقة تواصلها مع الناس، ومصدر كل إعلان (الفصل 17، العنصر البشري والتوعية الأمنية)
- خطوات الساعة الأولى لمن دفع أو أرسل رمزا، بأرقام الهاتف التي نشرتها الجهات نفسها (الفصل 18، الذكاء الاصطناعي وأمن المعلومات)
- خادم MCP يجيب المساعد الذكي من سجل موثق فلا يخمن (الفصل 18، الذكاء الاصطناعي وأمن المعلومات)

في [صفحة عن الأداة](https://asli.3li.info/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## Licence

[MIT](LICENSE) for the code. CC BY 4.0 for the registry, the scam list and the awareness text.
