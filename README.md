# Tarsier Talk

Tarsier Talk is a calm, icon-based web application that gives a voice to people recovering from a brain injury, stroke, or neurological condition who have difficulty speaking. By simply tapping clear, high-contrast icons—with optional short text labels—users can instantly speak words, express needs, and build simple sentences aloud.

## The meaning behind the name

Inspired by the tarsier—a small, gentle primate known for its large, expressive eyes and quiet presence—the app is built around the idea that you don’t need to speak out loud to be seen and understood. It bridges the gap between seeing an icon and hearing a voice.

## How it works

**Tap to Speak.** The screen opens on Familie. Tapping an icon immediately speaks a natural Dutch phrase. Each item keeps a short visual label separate from the spoken sentence.

**Top Topic Menu.** A calm, high-contrast row of large icon buttons sits above the board and shares the full screen width, with no text: Familie, Eten & Drinken, Zorg, Lichaam, Mentaal, Communicatie, and Spullen. The small gear stays in the middle of that row. On a narrow screen the row can still scroll sideways. A caregiver can hide unused topics for early recovery.

**Quick responses.** `Wacht even`, `Help`, and `Ik wil wat zeggen` stay pinned at the bottom. Help speaks “Help! Ik heb nu hulp nodig.”

**Optional Reading Support.** Each icon can show no text, one word, or a short phrase. In caregiver settings these choices are labeled `Geen tekst`, `Eén woord`, and `Korte zin`.

**Simple Sentence Builder (Optional Mode).** When this mode is on, taps add chips to a strip at the top. One large `Spreek uit` button plays the full sentence, and `Wis` clears the strip. Eten & Drinken and Zorg always speak separate words immediately and do not show that strip. Zorg starts with `Vraag`, `Haal`, `Ik wil`, and `Hallo`, then the other care buttons.

**Progressive Simplicity.** The first screen stays on Familie. Caregivers or speech therapists can hide the other topics and bring them back as the user's cognitive energy improves.

**Family photos.** Portraits load from `docs/images/familie/`, for example `images/familie/Kristof.jpeg`. Mama and Dieter use icons. Dieter is the brother. If another photo is missing, the board shows a circular avatar with that person's initial.

**Body map.** The Lichaam topic combines large need buttons with a front and back body map. After choosing Pijn, Jeuk, or Geen gevoel, a tap on a body zone speaks the combined phrase, such as “Ik heb pijn aan mijn hoofd.”

**Dutch and Flemish speech.** The default language is Belgian Dutch (`nl-BE`). If that voice is not installed, the board falls back to `nl-NL` and still prefers a warm, natural voice.

## Key features designed for brain injury recovery

**Low Cognitive Load.** Soft, calming colors, high-contrast icons, and zero flashing elements, ads, or cluttered menus to avoid sensory overload.

**Fatigue-Friendly Touch Targets.** Extra-large buttons with gentle visual and audio feedback so users with reduced motor precision can tap comfortably.

**Zero-Install Web App.** Runs directly in any browser on a tablet, phone, or laptop—no app store downloads or complicated logins required—making it easy for families and hospitals to start using immediately.

**Personalized Boards.** Caregivers can replace the family photos in `docs/images/familie/` and keep phrases in everyday Flemish or Dutch.

**Voice Choices.** Natural-sounding, warm voices rather than robotic tones, so the app feels dignified and personal. The caregiver gear opens category toggles, reading support, Sentence Builder, and the voice list.

## Who it is for

**Patients & Survivors.** Individuals experiencing aphasia, dysarthria, or speech loss following a stroke, traumatic brain injury (TBI), or surgery.

**Family & Caregivers.** Loved ones who want an immediate, stress-free way to check in on comfort, pain, and daily needs.

**Speech-Language Pathologists (SLPs) & Nurses.** Clinical teams looking for a lightweight, customizable AAC (Augmentative and Alternative Communication) tool for early-stage recovery.

## Static website

The website root is [`docs/`](docs/). GitHub Pages publishes that folder at:

[https://tarsi-be.github.io/cloud-tarsitalk/](https://tarsi-be.github.io/cloud-tarsitalk/)

For a local preview:

```bash
python3 -m http.server --directory docs 8080
```

Then visit [http://localhost:8080/](http://localhost:8080/).

Family photos belong in [`docs/images/familie/`](docs/images/familie/). Use the person's name as the file name, such as `Kristof.jpeg`. Mama and Dieter have no photo and use icons.

On iPhone and iPad, Safari uses the voices installed on that device. Prefer Nederlands (België). If that voice is missing, download Nederlands (Nederland) in Settings → Accessibility → Spoken Content → Voices. Also turn Silent Mode off and raise the volume: iOS can mute browser speech while other apps still play.

## Agents

Build and change this repository using [`AGENTS.md`](AGENTS.md).

## License

This project is licensed under the Apache License 2.0. See [`LICENSE`](LICENSE).
