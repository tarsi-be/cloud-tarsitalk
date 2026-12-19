# Agent instructions — cloud-tarsitalk

This repository is Tarsier Talk: a calm, icon-based web app that gives a voice to people recovering from a brain injury, stroke, or neurological condition who have difficulty speaking. Users tap high-contrast icons and hear words, needs, and simple sentences spoken aloud.

Product copy and audience live in `README.md`. Follow that brief when you design screens, copy, and behavior.

This project is open source under the Apache License 2.0 so people can fork it and adapt it. Keep `LICENSE` unchanged.

Do not commit secrets, `.env` files, credentials, or keys.

## Who uses it

- Patients and survivors with aphasia, dysarthria, or speech loss after stroke, TBI, or surgery.
- Family and caregivers checking comfort, pain, and daily needs.
- Speech-language pathologists and nurses who need a lightweight AAC board for early recovery.

The person tapping the board may have low cognitive energy, reduced reading ability, and reduced motor precision. Design for that person first.

## Product behavior

- **Tap to Speak.** A clean grid of recognizable icons. A tap speaks that icon immediately with natural text-to-speech. On a tablet or phone the first tap must speak. Do not leave the button selected or green after the tap. A swipe or pan must still scroll the page.
- **Optional reading support.** Each icon can show no text, one word, or a short phrase. Caregiver labels: `Geen tekst`, `Eén woord`, `Korte zin`.
- **Simple Sentence Builder.** Optional mode: tap a sequence of icons, then one large `Spreek uit` button plays the full sentence. `Wis` clears the strip.
- **Eten & Drinken.** This topic always speaks separate words immediately. Do not show `Spreek uit`, `Wis`, or the sentence strip on this page, even when Sentence Builder is on.
- **Zorg.** This topic always speaks separate words immediately. Put `Vraag`, `Haal`, `Ik wil`, and `Hallo` first at the top, then the existing care buttons below as separate words. Do not show `Spreek uit`, `Wis`, or the sentence strip on this page, even when Sentence Builder is on.
- **Progressive simplicity.** The board opens on Familie. A caregiver can hide unused topic categories for early recovery.
- **Top Topic Menu.** A clean, high-contrast row of extra-large icon buttons sits above the board and shares the full screen width. The icons are Familie, Eten & Drinken, Zorg, Lichaam, Mentaal, Communicatie, and Spullen. Show no text on those buttons. Keep the topic name in the accessible name. The small gear stays small in the middle of that row. The row may scroll sideways only when the buttons cannot keep their 88 px minimum width. Do not add a second menu, settings list, or clinical jargon to that first screen.
- **Pinned quick-response bar.** Keep `Wacht even`, `Help`, and `Ik wil wat zeggen` reachable without hunting through topics. `Help` speaks “Help! Ik heb nu hulp nodig.” `Ik wil wat zeggen` speaks “Ik wil wat zeggen.”
- **Personalized boards.** Family photos load from `docs/images/familie/<Name>.jpeg` and are served as `images/familie/<Name>.jpeg`. Mama and Dieter have no photo and use high-contrast icons. Dieter is the brother. If another photo fails, show a circular avatar with the person's initial.
- **Body map.** The Lichaam topic has large action cards and a front/back body map with extra-large hit zones. Choosing Pijn, Jeuk, or Geen gevoel first, then a body zone, speaks the combined phrase.
- **Voice choices.** Offer warm, natural-sounding voices. Prefer Belgian Dutch (`nl-BE`) and fall back to `nl-NL`. Keep each item's short visual `label` separate from its natural `spokenText`.
- **iPad and iPhone speech.** Listen for voice changes, unlock audio on the first tap, and do not assign a voice object on iPadOS or iOS. Clear a stuck speech queue before the next utterance, and give WebKit a short pause after `speechSynthesis.cancel()` so the following phrase is not swallowed.

Default speech language is `nl-BE`, with `nl-NL` when a Belgian voice is unavailable.

## Version

The version button sits in the gear popup, at the top right, next to the `Geluid` heading. The current version is `1.8`, shown as `v1.8`. Keep the version button off the speaking board.

- The version lives in `docs/version.txt`, in the `tarsier-version` meta tag, in `APP_VERSION` in `docs/app.js`, on the version button, and in the `?v=` query on `styles.css` and `app.js`. Keep those five places identical.
- Every push that changes the published site must raise the version by one tenth: `1.1`, then `1.2`, then `1.3`, and so on. Do not reuse a version number.
- The site is hosted on GitHub Pages as a fully static website: [https://tarsi-be.github.io/cloud-tarsitalk](https://tarsi-be.github.io/cloud-tarsitalk). There is no server-side cache control, rewrite rule, or header we can change. GitHub Pages always sends `Cache-Control: max-age=600`.
- `index.html` already asks not to be cached with meta tags. Safari ignores those tags and follows the GitHub Pages header. Do not expect meta tags to make the index uncached.
- Query strings do not bust the GitHub Pages cache. `index.html`, `index.html?v=1.8`, and `index.html?vernieuw=...` are the same cached file. Do not use unique query arguments as the update method.
- The version button must not speak. A tap must finish quickly on iPhone Safari. Do not wait on photo downloads, and do not let a stuck `fetch` keep the old page on screen. Use a hard timeout of about 2 seconds, then reopen the page even if a download is still running.
- Do not reopen the same cached URL. Safari can keep `/cloud-tarsitalk/` and `/cloud-tarsitalk/index.html` as separate browser copies. After an update, switch between those two paths with `location.replace`.
- Bypass the browser cache from the client only: register the network-first `docs/sw.js` worker, ask that worker to update, reload `index.html`, `version.txt`, `styles.css`, `app.js`, and `sw.js` with `cache: "reload"`, clear Cache Storage, then open the other page path. The worker must fetch from the network with `cache: "no-store"` and must not keep an old copy of the board.
- Put a small inline startup check in `index.html` that fetches `version.txt` with `cache: "reload"`. If the downloaded version is different, open the other page path. Allow at most two hops so a stale cache cannot loop.
- Safari must be able to download the newest page from this button. The browser cache must not be used.
- GitHub Pages can still serve its own CDN copy for up to about 10 minutes. The button must still bypass the browser cache without any server cooperation.

## Design constraints

- Soft, calming colors and high-contrast icons.
- Extra-large touch targets, at least 88×88 px, with gentle visual and audio feedback.
- Zero flashing elements, ads, or cluttered menus.
- Runs in the browser on a tablet, phone, or laptop. No app-store install and no complicated login to start speaking.
- Caregiver setup stays out of the way of the speaking board, behind a small gear in the middle of the topic menu. Keep that control easy to miss. Settings may include category toggles, reading support, Sentence Builder, the Dutch voice choice, and the version button. Put a `Sluiten` button at the top left of the gear popup and keep the existing `Sluiten` button at the bottom.

## Do not

- Add ads, badges, streaks, notifications, or decorative motion.
- Require an account before the board can speak.
- Fill the first screen with settings or clinical jargon. The topic row and the quick-response bar are the only persistent controls besides the quiet gear.
- Use small tap targets, low-contrast icons, or robotic default speech when a warmer voice is available.
- Treat this as a general chatbot, social feed, or medical record system.
