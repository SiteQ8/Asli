# Asli | Kuwait's open scam shield

A checked registry of Kuwait's official channels to compare any message with, and a scam list that nothing enters before it is reviewed.

> This file is built from the site's content file, so make any change there.

The site: https://asli.3li.info/?lang=en

Arabic version: [PROJECT.ar.md](PROJECT.ar.md)

## Is this message genuine?

A message arrives in the name of a ministry, a regulator or a courier and you cannot tell whether they sent it. Asli compares it with that body's official channels and shows you what matches and what does not.

The registry holds 23 official bodies today, from ministries and regulators to the post, customs and the couriers, with 3 invented ones for trying the tool.

Asli means genuine in Arabic, and the word has the same meaning in Hindi and Urdu.

## Scams reach everyone in Kuwait, in every language

These figures come from official statements and published reports, each with its source.

- About 3,000 cybercrime cases were reported in Kuwait in 2024, and fake text messages impersonating official bodies and banks were the most common type of fraud.

  [Ministry of Interior Cybercrime Department, reported by MEA Tech Watch, July 2025](https://meatechwatch.com/?p=26822)

- Since 2023, a dedicated coordination unit has shut down more than 2,300 scam websites and disconnected more than 2,200 fake WhatsApp numbers.

  [Ministry of Interior Cybercrime Department, reported by MEA Tech Watch, July 2025](https://meatechwatch.com/?p=26822)

- The Ministry of Interior sends traffic violation notices only through the Sahel app, never by text message, yet scam texts demanding payment of fines keep circulating.

  [Ministry of Interior statement, reported by Kuwait Times, 27 January 2026](https://kuwaittimes.com/article/39064/kuwait/other-news/moi-warns-against-scammers/)

- In August 2026 CITRA warned iPhone users about an iMessage phishing campaign posing as delivery and postal companies.

  [CITRA alert, reported by ARY News, 18 August 2026](https://arynews.tv/kuwait-warns-iphone-users)

- More than 7 in 10 residents are expatriates: 71.5% at the end of 2025, with Indians alone above one million.

  [Public Authority for Civil Information, reported by Kuwait Times, 28 January 2026](https://kuwaittimes.com/article/39124/kuwait/other-news/kuwaits-population-grows-5/)

- 99% of the population uses the internet, about 5 million people at the end of 2025.

  [DataReportal, Digital 2026: Kuwait](https://datareportal.com/reports/digital-2026-kuwait)

- Awareness work already exists: the Central Bank of Kuwait and the Kuwait Banking Association have run the Diraya campaign with every Kuwaiti bank since 2021.

  [Central Bank of Kuwait press release, 3 February 2021](https://www.cbk.gov.kw/en/cbk-news/announcements-and-press-releases/press-releases/2021/02/202102031030-diraya-campaign-launches-video-addressing-e-crimes)

### What is missing

Kuwait lacks a record that software can read as easily as people: which channels are genuine, which links are confirmed scams, and what no official body will ever ask of you. Today warnings travel as pictures on social media in one or two languages, so neither a bank app nor a browser can use them.

## Start from the genuine

Scam domains never run out, while Kuwait's official channels are few and known. So every check starts from the list of genuine channels and only then looks at the list of fakes.

### A blocklist alone

- It is always a step behind, because a new domain looks clean until someone reports it.
- It can only say “known scam” and is silent about everything else.

### The genuine list first

- It knows each official body's domains, apps and numbers, and where each one was published.
- It knows what a body has said about how it contacts people, such as sending traffic fine notices only in the Sahel app.
- It flags anyone who claims to be an official body from outside its channels, even if no one has reported them.

### What global checkers do not know

Global checkers do not know that the Ministry of Interior never sends fines by text message, that banks never ask anyone for a one-time code, or which of the domains that look Kuwaiti is the real one. Asli is built on that local knowledge.

### Why the code and the data are public

- **Trust**: Every listing comes with its evidence, and the Git history records each change, when it was made and by whom.
- **Reuse**: Any bank, telco or school can take the data in standard formats without a contract.
- **Durability**: It does not depend on one sponsor. Anyone who wants to copy it and carry on can do so.
- **Cost**: It runs on GitHub Pages and GitHub Actions, with no server to manage and no running cost.

## A message, checked

Pick a message and watch Asli read it: the links, who it claims to be from, how that compares with the registry, and the reason for the verdict.

> Demo data: these messages were written for the page, and their links use the reserved example domain, apart from the ministry's own domain in the Sahel sample. The check itself is real and runs on the same code and the same registry as the check page. The banks and telcos in the registry are fictional, so their names, domains and numbers are invented.

### Fine by text message

- **From**: Unknown number
- **Arrived by**: Text message
- **Message**:

  > وزارة الداخلية: عليك مخالفة مرورية بقيمة 20 دينارا يجب سدادها خلال 24 ساعة وإلا تضاعف إلى 200 دينار، ادفع الآن عبر moi-kw-fines.example

- **Verdict**: Impersonation

  It speaks for an official body or a bank, and nothing in the registry backs it up.

- **What to do**: Do not open the link. Check your fines in the Sahel app. If you already paid, call your bank now, then report the message to the Ministry of Interior.

### Parcel fee on iMessage

- **From**: kwpost-help@mail.example
- **Arrived by**: iMessage
- **Message**:

  > Kuwait Post: your parcel is on hold at customs. Pay the 0.350 KD fee within 24 hours at kwpost-delivery.example or it will be returned.

- **Verdict**: Impersonation

  It speaks for an official body or a bank, and nothing in the registry backs it up.

- **What to do**: Do not pay through the link. Track the parcel in the courier's own app or website, then report the message as junk and delete it.

### Notice in the Sahel app

- **From**: Ministry of Interior
- **Arrived by**: Inside the Sahel app
- **Message**:

  > وزارة الداخلية: سجلت عليك مخالفة مرورية، ويمكنك الاطلاع عليها وسدادها من خدمات الوزارة داخل التطبيق أو في moi.gov.kw

- **Verdict**: Official channel

  The registry knows this channel. Even so, never give a one-time code to anyone.

- **What to do**: Pay inside the app, do not follow a link out of it, and never give a one-time code to anyone.

### Code request on WhatsApp

- **From**: +965 0000 0000
- **Arrived by**: WhatsApp
- **Message**:

  > Dear customer, your card will be blocked today. Reply with the verification code we just sent to keep it active.

- **Verdict**: Impersonation

  It speaks for an official body or a bank, and nothing in the registry backs it up.

- **What to do**: Do not send the code to anyone. Call your bank on the number printed on the back of your card.

## Where the data comes from

Names and reports come in, people review them, and what is approved goes out in files and pages that anyone can use.

### What comes in

- **Certificate logs**: Every TLS certificate is written to a public log. Asli reads those logs every six hours and picks out names that borrow the name of a Kuwaiti body.
- **Reports from people**: The person reporting pastes the message into the report page, which strips their own details on their device before anything is sent.

### Review

- **Scoring**: Each name scores points for its signs, such as a swapped letter, a payment word or free hosting. It scores nothing unless it carries a name the registry knows.
- **Two approvals**: Nothing enters the list without the approval of two reviewers, and both approvals are kept with the evidence.

### What goes out

- **Registry of official channels**: Each body's domains, apps, numbers and what it has said about how it contacts people. Every entry has its source and the date it was checked.
- **The scam list**: Links, numbers and sender names once approved, in 8 formats that blocking systems and threat platforms read.

### Where it is used

- **The check page**: Paste the message and get a verdict with its reason. The whole check happens in your browser and works offline after the first visit.
- **The page for someone already scammed**: The steps of the first hour in order, from calling the bank to keeping the evidence.

## The rules for listing

A scam list can hurt an innocent owner when it is wrong, so these rules were set before the first listing.

- **Evidence**: Each listing is stored with its reason and its evidence, such as a screenshot and the time it was taken, or the certificate record.
- **Two approvals**: No one can list anything alone. Every listing needs the approval of two reviewers.
- **Expiry**: A listing expires after 90 days unless it is confirmed again, because domains change hands.
- **Appeals**: Anyone can appeal a listing. The target is a decision within 72 hours, and every removal is recorded with its reason.
- **Privacy**: No personal data enters the list, and the reporter's own details are removed on their device, following the principles of CITRA's Data Privacy Protection Regulation, Resolution No. 26 of 2024.

  [Source](https://www.tamimi.com/news/kuwait-data-privacy-protection-regulations)

- **Neutrality**: No ads, no tracking and no paid listing. Supporting the work buys neither a listing nor a removal.
- **Alongside the official bodies**: Asli complements official work such as the Ministry of Interior's takedown unit and the Aman virtual room that links banks, the Public Prosecution and the financial crimes unit. It sends victims to their bank and to the ministry, and replaces neither.

  [Source](https://meatechwatch.com/?p=26822)

## The data, to download

These are the files Asli's own pages run on. Any bank, telco or developer can connect them to their systems under CC BY 4.0.

| File | What it holds |
| --- | --- |
| [registry.json](https://asli.3li.info/data/registry.json) | Official channels, their sources and the dates they were checked |
| [feed.json](https://asli.3li.info/data/feed.json) [feed.csv](https://asli.3li.info/data/feed.csv) [feed.txt](https://asli.3li.info/data/feed.txt) | The scam list in full with its evidence, then as a table and as plain text |
| [hosts.txt](https://asli.3li.info/data/hosts.txt) [adguard.txt](https://asli.3li.info/data/adguard.txt) [rpz.zone](https://asli.3li.info/data/rpz.zone) | Blocking lists for a device, a browser and a DNS server |
| [feed.stix2.json](https://asli.3li.info/data/feed.stix2.json) [feed.misp.json](https://asli.3li.info/data/feed.misp.json) | For platforms that exchange threat indicators |
| [meta.json](https://asli.3li.info/data/meta.json) | Counts, the date of the last build and how reading the logs went |

[For AI assistants there is an MCP server that answers from the same registry](mcp/README.md)

## Related tools

Other tools by Ali AlEnezi that work on other sides of the problem.

- [KWTCyberWatch](https://github.com/SiteQ8/KWTCyberWatch): Watches the certificate logs for domains that imitate Kuwaiti bodies
- [PhishHunter](https://github.com/SiteQ8/PhishHunter): Examines a suspicious site from its link, its certificate and its registration
- [Ghirbal](https://github.com/SiteQ8/Ghirbal): Pulls links, addresses and hashes out of messy text
- [Kashif](https://github.com/SiteQ8/Kashif): Finds sensitive data in your files without them leaving the browser
- [Wa3i](https://github.com/SiteQ8/Wa3i): Awareness guides in Arabic for people and organisations
- [Scam Detective](https://github.com/SiteQ8/scam-game): A game that trains people to spot scam messages

---

Asli is by Ali AlEnezi. The code is under the MIT licence and the data under CC BY 4.0.

[Code on GitHub](https://github.com/SiteQ8/Asli)
