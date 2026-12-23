# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> Asli | أصلي

<!-- film -->
![Ten seconds of Asli: a message in the name of the Ministry of Interior is pasted, and the verdict Impersonation appears with its reasons and what to do](docs/about/flow-en.gif)

A message in the name of a ministry or a courier? Paste it and see whether it really came from them.

**[Open it](https://asli.3li.info/)** | [How it works](https://asli.3li.info/about/en/) | [بالعربية](#بالعربية)
<!-- /film -->

Asli compares the message with a registry of the channels that official bodies in Kuwait really use, and with a list of confirmed scam links and numbers. The site works in Arabic and English.

- Check a message: [asli.3li.info/check.html](https://asli.3li.info/check.html). It runs in the browser and works offline after the first visit.
- Report a scam: [asli.3li.info/report.html](https://asli.3li.info/report.html). Your own details are removed on your device before anything leaves it.
- Already scammed: [asli.3li.info/help.html](https://asli.3li.info/help.html). The first hour in order, with each number taken from the body that published it.
- The data: [registry.json](https://asli.3li.info/data/registry.json), [feed.json](https://asli.3li.info/data/feed.json), [meta.json](https://asli.3li.info/data/meta.json).
- The rules: [listing policy](LISTING-POLICY.md), [appeals](APPEALS.md), [privacy](PRIVACY.md), [security](SECURITY.md).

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
node --test                        # all the tests
node tools/build-data.mjs          # rebuild docs/data after editing registry/ or feed/
node tools/build-project-md.mjs    # rebuild both PROJECT files after editing content.js
node tools/ct-watch.mjs --days 2   # read the certificate logs and score what is new
node mcp/asli-mcp.mjs --local      # run the MCP server against the local data
node tools/verify-domains.mjs      # check that every listed official domain still answers
node tools/find-contacts.mjs       # collect numbers that bodies publish, to be reviewed
node tools/check-links.mjs         # check that every cited source is still reachable
```

The site is plain HTML, CSS and JavaScript with no build step and no dependencies. Rendering the share picture needs a headless browser: `npm i playwright && node tools/render-og.mjs`.

## Limits

- The registry holds what has been checked and nothing else. A body that is not in it comes back as unverified.
- SMS sender names are not documented yet, so a message is not judged by its sender name.
- The word lists cover Arabic and English. A message in another language is still checked for its links and numbers.
- The watch reads the logs through crt.sh, which is often busy. `meta.json` says how the last run went.

Corrections to the registry are the most useful contribution. [CONTRIBUTING.md](CONTRIBUTING.md) says how to send one.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The fine, the parcel and the one-time code are the examples of chapter 2 in my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When a ministry announces how it contacts people, the announcement goes into the registry first, and I check the chapter against it.

Asli is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من أصلي، رسالة باسم وزارة الداخلية تلصق في صفحة الفحص فيظهر الحكم «انتحال صفة» ومعه أسبابه وما تفعله](docs/about/flow.gif)

وصلتك رسالة باسم وزارة أو شركة توصيل؟ الصقها لتعرف هل هي من الجهة نفسها.

**[افتحها](https://asli.3li.info/)** | [شرحها](https://asli.3li.info/about/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

رسالة الطرد ومكالمة رمز التحقق والبوابة المقلدة من أمثلة الفصل الثاني في كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، وإذا أعلنت جهة كيف تتواصل مع الناس دخل إعلانها السجل أولا ثم راجعت عليه الفصل.

أصلي من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

[MIT](LICENSE) for the code. CC BY 4.0 for the registry, the scam list and the awareness text.
