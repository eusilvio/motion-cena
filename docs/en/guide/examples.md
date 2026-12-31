---
title: Examples
description: Two complete vertical videos made with motion-cena, with the request, the step by step, the narration and the credits for each one.
---

# Examples

Two complete videos made with motion-cena, with narration, music and sound effects. Press play and turn the sound on. Both are narrated in Brazilian Portuguese; the translations are below.

<ExampleVideos />

## What to look for

- **One idea per video.** In one, everything is the same blue dot. In the other, everything is the same line. The scenes change around them.
- **The speech sets the timing.** Each product name and each image comes in with the spoken word.
- **The turn.** In the Google video, everything disappears at "out of ideas?". In the Anthropic one, the line breaks and the color drains at "what if it slips out of place?".
- **The ending.** The final period of the Google video grows until it covers the screen and matches the first frame, so the video loops.

## Narration

::: details Google, the little blue dot
This little blue dot is you. Type your question, Search answers. Point the camera, Lens finds out. Lost your way? Maps takes you there. An animal in your photo? Photos erases it. Press play on YouTube, send it on Gmail, and out of ideas? Call Gemini. Google. Useful products, made with you in mind.
:::

::: details Anthropic, the same shape
Look at this leaf. Now, a river seen from space. A neuron. A city at night. It all looks like the same drawing, right? Then artificial intelligence arrives and touches all of it. What if it slips out of place? Anthropic studies how to keep AI aligned with us. That is where Claude comes from. Anthropic. Safety at the frontier of AI.
:::

## Step by step {#step-by-step}

Both came out of a conversation with a coding agent, with no video editor involved. The requests below are cleaned-up translations of the ones we made; swap in your own link and subject.

### Google, the little blue dot

**The request**

```text
Make a 20-second vertical video about the products on this page:
https://about.google/intl/pt_ALL/products/
Use the brand and the official icons from the page, a female ElevenLabs voice,
effects made for this video, nothing generic, and smooth transitions.
```

1. **Read the page.** Colors, typeface, icons and product names came from there. The icons were not redrawn.
2. **Find a single idea.** The blue dot in Maps is you. Two ideas were dropped: a drawer of objects, which turned into a list, and a race of colored balls, which would suit any brand.
3. **Use the dot to link the scenes.** It becomes the cursor in Search, the center of the Lens icon, your location in Maps, an eraser in Photos, the playhead on YouTube and the seal in Gmail. The camera never cuts.
4. **Record the voice before animating.** The narration comes back with the timing of every word, so each icon lands on the right one.
5. **Prepare the images.** The capybara and the beach are CC0 photos. The capybara was cut out of its background so it could be erased on screen.
6. **Close the loop.** The period at the end of the last sentence grows until it covers the screen, just like the first frame.

### Anthropic, the same shape

**The request**

```text
Make a 30-second reel about https://www.anthropic.com/
Look at the site first and start from its visual language.
Pitch me 3 very different concepts and wait for me to pick one.
```

1. **Throw the first version away.** It played with light and shadow and felt too simple. The idea was the problem, so a new color or typeface would not have fixed it.
2. **Go back to the site and pitch 3 concepts.** The site uses collages of scientific images and blocks of color. That led to the chosen one: a single line runs through a leaf, a river, a neuron and a city.
3. **Find free images.** They all came from Wikimedia Commons, CC0 or public domain, with the license checked file by file.
4. **Align the photos.** The path of the line was marked on each image. Each one was then rotated, scaled and warped until the line left one photo at the point where it enters the next.
5. **Build the turn.** At "what if it slips out of place?", the line breaks and the color drains. Hands from an old drawing realign the image strip by strip, and the strips become the rays of the Claude symbol.
6. **Listen and fix.** The voice mispronounced "IA" (Portuguese for AI), so those lines were recorded again with a phonetic spelling. The music covered the speech, so the mix now holds music and effects 15 dB below the voice.

## Making your own

- **Send the link and the must-haves.** Brand, icons, length, format and type of voice fit in two or three lines.
- **Ask for 3 ideas before the video.** Choosing from text is faster than rendering again.
- **If you don't like it, say what bothered you.** "It feels simple, their site is more creative" helped more than asking for another color.
- **Watch it with sound, on a phone.** Pronunciation and volume problems only show up when you listen.
- **Using another company's brand?** Say it is an unofficial concept project.

## Tools and files

The animation runs on HyperFrames, like every video in the project. Voice, music and sound effects come from ElevenLabs, which needs an API key. Without a key, the voice comes from edge-tts and the effects are synthesized on your machine, so the sound will be different.

The MP4s here are lighter 720 × 1280 copies; the originals were rendered at 1080 × 1920. They live in [`creatives/exemplos/`](https://github.com/eusilvio/motion-cena/tree/main/creatives/exemplos), with the [image credits](https://github.com/eusilvio/motion-cena/blob/main/creatives/exemplos/CREDITS.md). The source of the two compositions is not in the repository.

Want to make your own? Start with your [first video](/en/guide/first-video).
