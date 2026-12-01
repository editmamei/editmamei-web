---
title: 'Mindsets in Photoshop and GIMP: Editmamei 1.12'
description: Ask your assistant to make a photo better and it now edits the way a particular kind of photographer would, in Photoshop or GIMP, or the way you would once you describe your own. Plus Camera Raw and raw files, now available for everyone.
seoTitle: 'Editmamei 1.12: mindsets for Photoshop and GIMP'
seoDescription: 'Ask your AI to "make it better" and it edits the way a kind of photographer would, in Photoshop or GIMP, or the way you would. Camera Raw for everyone.'
date: 2026-12-01
---

Every photo has a person behind it, and a reason they took it. The light on a ridge they want
printed and framed, the red a reef had before the water took it, a friend in front of a mural that has to
stop someone scrolling. A good edit starts from that reason. A generic correction, a little
brighter, a little more contrast, a little more color, never knew it, which is why so many AI
edits land in the same safe place.

Editmamei 1.12 brings mindsets to Photoshop and GIMP. They've been on Editmamei Connect since
November, and now they're in Editmamei Desktop with Pro. Ask for something open, like "make it better" or
"get this one ready to print and frame", and your assistant takes on the mindset that fits the photo and the
reason in your words, then edits the way that kind of photographer would: where the crop goes,
where the light should fall, how far the color can go, and what to leave alone. Before it
touches anything, it tells you which mindset it chose and what it plans to change.

## More than a style

A style changes the colors. A mindset changes the decisions. Each one is a professionally
inspired approach with its own method, from a first read of the photo to a review at the end.
The Darkroom Printer looks at where the light falls before anything else, dodges and burns on
layers of their own, and leaves color for last. The Explorer gives back the red the
water took from a dive photo and adds nothing that wasn't there. The Feed Creator crops for the
phone and lifts the subject off a busy background.

Each one checks its own work as it goes. A step that leaves the subject darker than its
surroundings or clips the highlights gets corrected, and a crop that would cut the subject off is
refused before it runs. When the edit is done, the mindset reviews the result against its own
standard and revises what falls short. You don't need to know how to prompt for any of it:
"fix my dive photo" is enough, and the words that say what a photo is for, like "to print and frame"
or "for Instagram", point it to the right mindset.

Twelve are built in: the Family Photographer, the default for everyday photos, plus the Darkroom
Printer, the Cinematographer, the Documentarian, the Art Director, the Feed Creator, the
Romantic, the Street Photographer, the Explorer, the Action Photographer, the Retoucher and the
Hyperrealist. Name one when you know what you want ("edit this like a street photographer"), and
it goes straight there. Everything lands as ordinary layers on your original, so you can open
any step and change it.

## Your own mindset

The built-in mindsets cover a lot of photographers, but the one behind your camera is you. In
1.12 you can describe your own mindset: start from a built-in or from scratch, then say in your
own words what a photo is to you, what you look for, what you never do, when a photo is
finished, and how strong the edits should be. Your assistant walks you through it in the chat,
or opens a panel for it in AI apps that show one. After that, ask for your mindset by name and it
edits every photo you hand it from your point of view.

Each one is saved as a small `.mindset` file in `~/.editmamei/mindsets`. Copy one out to keep a
backup or to give it to a friend, and copy one in to use a mindset someone else made.

## Edit a whole set together

Hand your assistant 2 to 20 photos from a trip or an event and ask for them edited as a set. It
edits one hero photo with a mindset, then fits the rest of the set to it, so the album reads as
one shoot instead of twenty separate edits. Mindsets and photo sets replace the template tools,
which are gone in 1.12. Any template files you saved stay where they were.

## Camera Raw, now available for everyone

Camera Raw is now in the free Community Edition, so everyone with Editmamei Desktop has it. Your assistant can develop a raw file straight
from your camera and run Camera Raw on any photo, presets included. If two of your presets share
a name, ask for one as `Group/Name`. Developing a whole folder of raw files in one pass stays in
Pro.

## Also in 1.12

- **Fonts you actually have.** Your assistant can look up the fonts installed on your computer
  before it sets text, instead of guessing at a name that isn't there.
- **A closer look.** It can preview part of a photo at full size, to check sharpness or a
  retouch up close.
- **Deleting a layer by name deletes that layer.** Before, a name could be dropped and the
  active layer deleted instead. A request it can't read is now refused before anything is
  deleted.
- **Previews match the export.** A Clarity or Dehaze layer no longer shows a faint ghost in the
  preview that the exported file doesn't have.

The [changelog](https://github.com/editmamei/editmamei/blob/main/CHANGELOG.md) has the full list,
[the download page](/desktop/download) has 1.12.0, and mindsets come with
[Editmamei Pro](/desktop/pricing).

— Alex
