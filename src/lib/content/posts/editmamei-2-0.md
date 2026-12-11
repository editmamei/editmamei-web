---
title: 'One set of tools for Photoshop and GIMP: Editmamei 2.0'
description: Editmamei 2.0 replaces every ps_ and gimp_ tool with one set that works the same in Photoshop and GIMP, so your AI only has to pick the edit. Your Photoshop Actions are now free, and Pro makes graphics, videos and sound from any AI app.
seoTitle: 'Editmamei 2.0: one set of tools for Photoshop and GIMP'
seoDescription: 'Editmamei 2.0 replaces every ps_ and gimp_ tool with one set for Photoshop and GIMP. Raw files open with a starting point, and Actions are free.'
date: 2026-12-10
---

Editmamei 2.0 replaces every tool at once. The `ps_` and `gimp_` tools are gone, and in their
place is one set named for what each one does, like `add_adjustment`, `crop`, `layer_mask` and
`export_photo`, which works the same in Photoshop and in GIMP. The engine works out which editor
to use from the photo being edited, so a request reads the same whichever editor has it open, and
the AI only has to pick the edit.

Before switching, I ran the same 30 requests on the 1.x tools and on the new ones, 20 photo edits
and 10 designs, and judged the results side by side without knowing which was which. In those 30
runs the new tools never picked the wrong tool, and the designs cost a little over half as much to
make. Where the new tools edited worse, I fixed them before this release: a filter that landed on
a mask instead of the photo, a selection lost after a mask was made from it, and a crop with no
way to ask for an aspect ratio.

## If you wrote anything with the old names

Your AI app reads the new tool list by itself. A skill, script, saved prompt or permission rule
that names an old tool won't update on its own, and a call to an old name is refused with the
tool that replaced it, usually with the same call already written in the new form.
[The list of old names](https://github.com/editmamei/editmamei/blob/main/docs/old-tool-names.md)
has every one of them with what replaced it, written so your AI app can read it too, and
`npx -y editmamei migrate --scan <folder>` lists the old names in your own files, permission rules
first, without changing anything.

## Also in 2.0, free

- **Your Photoshop Actions.** Your assistant can list the Actions you've recorded and play one by
  name. This used to be Pro.
- **Remove a thing by name.** Ask for "the person on the right" to go, and Editmamei finds them on
  your computer and fills the spot with Content-Aware Fill, taking their whole box with its shadow,
  or just their outline when something beside them has to stay.
- **Text on an object, and pictures onto a sign.** Text can be set across a named object, sized to
  its width, and a layer can be pinned onto the corners of a selection: a poster onto a wall, a
  screenshot onto a screen.
- **Raw files open with a starting point.** A raw file with no Camera Raw settings of its own opens
  with Camera Raw's Auto, the profile for your lens, capture sharpening, and noise reduction set
  for the ISO it was shot at, all saved to its sidecar so you can change any of it in Camera Raw.
  In GIMP, a raw file opens through darktable or RawTherapee, whichever you have, and the result
  says which one developed it.
- **Undo takes back a whole request.** In Photoshop one request can make several history steps, a
  curves layer and then its mask, and undo now steps back all of them together instead of half.
- **The same look in both editors.** Ask for a warmer photo or more saturation and it looks about
  the same in Photoshop as in GIMP, and in Photoshop it lands on Photoshop's own controls, a
  Warming or Cooling Photo Filter and a Hue/Saturation layer, which you can open and adjust by
  hand. Layers Editmamei adds in GIMP now blend the way Photoshop's do, so masks and soft edges
  match too.
- **Crop to a shape and keep what matters.** Ask for 4:5 and say what has to stay in the
  picture, and the crop keeps it in frame, in Photoshop and GIMP.
- **Photoshop's Generative Remove,** for a big object on a busy background where Content-Aware
  Fill smears. It runs in Adobe's cloud on your Adobe account's generative credits, so you're asked
  first, every time.
- **More in GIMP:** match a pasted layer's color and tone to the photo around it, fill a layer
  with a color, make a group from a list of layers in one step, and set a new canvas's resolution.

## With Pro

- **Graphics, videos and sound from any AI app.** Pro's design tools used to live only in the
  Editmamei Desktop beta. Now they come with Editmamei itself, so any AI app connected to it can
  make a poster, a short video or a soundtrack. Fonts and instruments download the first time
  they're needed.
- **Mark up the photo.** In AI apps that show interactive panels, your assistant can open the
  photo for you to box an area or tap a spot, so "brighten this bit" means exactly the bit you
  mean.
- **Warp a layer into a selection.** Select an area, a tilted sign or a shape on a wall, and the
  layer warps to fill it, following its edges or in perspective onto its four corners.
- **Batch in GIMP.** Crop, resize, rotate and export a whole folder in one pass, as Pro already
  does in Photoshop.

Editmamei Desktop runs on 2.0 as well, so everything above works from its chat too.

The [changelog](https://github.com/editmamei/editmamei/blob/main/CHANGELOG.md) has the full list,
[the download page](/desktop/download) has 2.0.0, and the design tools come with
[Editmamei Pro](/desktop/pricing).

— Alex
