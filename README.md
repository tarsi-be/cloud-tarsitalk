# Tarsier Talk

Tarsier Talk is a calm, icon-based web application that gives a voice to people recovering from a brain injury, stroke, or neurological condition who have difficulty speaking. By simply tapping clear, high-contrast icons—with optional short text labels—users can instantly speak words, express needs, and build simple sentences aloud.

## The meaning behind the name

Inspired by the tarsier—a small, gentle primate known for its large, expressive eyes and quiet presence—the app is built around the idea that you don’t need to speak out loud to be seen and understood. It bridges the gap between seeing an icon and hearing a voice.

## How it works

**Tap to Speak.** The screen displays a clean, uncluttered grid of universally recognizable icons (e.g., water, pain, bathroom, yes/no, tired, happy, family). Tapping an icon immediately triggers clear, natural-sounding text-to-speech audio.

**Optional Reading Support.** Each icon can be displayed with no text, a single word, or a short phrase underneath, adapting to the user's current reading ability as they recover.

**Simple Sentence Builder (Optional Mode).** Users who are ready for more expression can tap a sequence of icons (like "I want" + "water" + "please") and press a single large Speak button to play the full sentence.

**Progressive Simplicity.** Caregivers or speech therapists can start with just 2–4 essential buttons on screen to prevent overwhelm and gradually add more categories as the user's cognitive energy improves.

## Key features designed for brain injury recovery

**Low Cognitive Load.** Soft, calming colors, high-contrast icons, and zero flashing elements, ads, or cluttered menus to avoid sensory overload.

**Fatigue-Friendly Touch Targets.** Extra-large buttons with gentle visual and audio feedback so users with reduced motor precision can tap comfortably.

**Zero-Install Web App.** Runs directly in any browser on a tablet, phone, or laptop—no app store downloads or complicated logins required—making it easy for families and hospitals to start using immediately.

**Personalized Boards.** Caregivers can quickly add custom photos (like family members, pets, or a favorite mug) and custom phrases tailored to the patient's daily routine.

**Voice Choices.** Natural-sounding, warm voices rather than robotic tones, so the app feels dignified and personal.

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

On iPhone and iPad, Safari uses the voices installed on that device. If Dutch is missing, download it in Settings → Accessibility → Spoken Content → Voices. Also turn Silent Mode off and raise the volume: iOS can mute browser speech while other apps still play.

## Agents

Build and change this repository using [`AGENTS.md`](AGENTS.md).

## License

This project is licensed under the Apache License 2.0. See [`LICENSE`](LICENSE).
