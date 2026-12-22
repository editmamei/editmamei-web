---
title: 'Editmamei Engine 2.1: PhotoCraft joins Photoshop and GIMP'
description: Editmamei Engine 2.1 adds a third editor. The same tools that edit in Photoshop and GIMP now edit in PhotoCraft, live in its window or headless, with adjustment layers, Smart Filters and real masks you can open and change.
seoTitle: 'Editmamei Engine 2.1: AI photo editing in PhotoCraft'
seoDescription: 'Editmamei Engine 2.1 brings its tools to PhotoCraft: the same calls as in Photoshop and GIMP, with adjustment layers and Smart Filters, windowed or headless.'
date: 2026-12-17
updated: 2026-12-18
---

When Engine 2.0 came out on December 11, the point of one set of tools was that a new editor could
join behind the same names without anything changing for you. Four days later, on December 15, Editmamei Engine 2.1 adds
the third one: [PhotoCraft](https://github.com/storytold/photocraft), an open-source photo editor.

## The same call in a third editor

A photo you open in PhotoCraft gets an id like `pc:1`, next to Photoshop's `ps:1234` and GIMP's
`gimp:3`, and the engine sends each call to the editor that has the photo. A saved prompt, a skill
or a list of steps written for a photo in Photoshop runs on one in PhotoCraft as written, wherever
PhotoCraft has the move. The guide lists the few it doesn't.

The edits stay editable. Adjustments land as adjustment layers, effects as Smart Filters, and masks
as real layer masks, so you can open any step in PhotoCraft and change it by hand. Exports write
JPEG, PNG, WebP and TIFF, or a PSD that keeps every layer.

## In the window or headless

Run PhotoCraft with its window open and every edit shows up there as it happens. Or run it
headless: Editmamei starts PhotoCraft in the background for the session, and you follow the edit
through previews in the conversation.

Since Engine 2.1.1 there is nothing to switch on: when PhotoCraft is installed, Editmamei finds
it on its own. It runs beside Photoshop and GIMP rather than replacing either. [The PhotoCraft
guide](https://github.com/editmamei/editmamei/blob/main/docs/photocraft.md) has the setup and
the list of what PhotoCraft does differently. Generative Remove and sky replacement are Photoshop
features, so they stay in Photoshop. [The Engine page](/engine#photocraft) has the short version
of the setup.

## Brush strokes and healing

In PhotoCraft your AI can also paint. The new `paint` tool draws one stroke along the points it
gives, with a brush, pencil, eraser, dodge, burn, sponge, blur, sharpen or smudge tool, and
`retouch` gains heal, clone and spot heal to go with it. Both run in PhotoCraft only.

## Pro in PhotoCraft

With [Editmamei Pro](/desktop/pricing), mindsets, photo sets, batches, warps and scripts work in
PhotoCraft too. Ask for something open like "make it better" and the mindset's plan names the moves
PhotoCraft can make, and when one isn't there it offers what is, such as spot healing where no
object remover runs. Batches now take one recipe in every editor: crop to an aspect, resize,
convert the mode, flip and rotate.

## Also in 2.1

- **Paths land where you point.** On a Photoshop document above 72 ppi, path points used to land
  too far out, about 4x at 300 ppi. They now land where they're placed at any resolution.
- **Moving a layer to the bottom works with a Background.** The layer stops just above the
  Background instead of failing.
- **A clearer refusal for a baked Color Lookup on a Smart Object**, which says what to do instead.
- **Mindset notes follow every edit again (Pro).** In Photoshop and GIMP, each edit returns the
  mindset's notes and its critic's corrections, and undo takes the critic's layers back with it.
- **Batch JPEG saves work on Photoshop 2027 (Pro).**

The [changelog](https://github.com/editmamei/editmamei/blob/main/CHANGELOG.md) has the full list.
Apps that run `npx -y editmamei` pick up 2.1 when they restart.

— Alex
