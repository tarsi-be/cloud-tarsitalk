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

- **Tap to Speak.** A clean grid of recognizable icons. A tap speaks that icon immediately with natural text-to-speech.
- **Optional reading support.** Each icon can show no text, one word, or a short phrase.
- **Simple Sentence Builder.** Optional mode: tap a sequence of icons, then one large Speak button plays the full sentence.
- **Progressive simplicity.** A caregiver or therapist can start with 2–4 essential buttons and add categories later.
- **Personalized boards.** Caregivers can add custom photos and custom phrases for the person's daily routine.
- **Voice choices.** Offer warm, natural-sounding voices.

Default icons include water, pain, bathroom, yes/no, tired, happy, and family. Keep the first board small.

## Design constraints

- Soft, calming colors and high-contrast icons.
- Extra-large touch targets with gentle visual and audio feedback.
- Zero flashing elements, ads, or cluttered menus.
- Runs in the browser on a tablet, phone, or laptop. No app-store install and no complicated login to start speaking.
- Caregiver setup stays out of the way of the speaking board.

## Do not

- Add ads, badges, streaks, notifications, or decorative motion.
- Require an account before the board can speak.
- Fill the first screen with categories, settings, or clinical jargon.
- Use small tap targets, low-contrast icons, or robotic default speech when a warmer voice is available.
- Treat this as a general chatbot, social feed, or medical record system.
