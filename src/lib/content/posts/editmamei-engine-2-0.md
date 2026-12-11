---
title: 'Editmamei Engine 2.0: one set of tools for Photoshop and GIMP'
description: Editmamei Engine 2.0 renames every tool. The ps_ and gimp_ tools are replaced by one set that works the same in both editors, the tool list your AI reads is less than half the size, and new editors can join behind the same names.
seoTitle: 'Editmamei Engine 2.0: one tool set for Photoshop and GIMP'
seoDescription: 'Editmamei Engine 2.0 replaces every ps_ and gimp_ tool with one set for Photoshop and GIMP: a tool list under half the size, and the same call in either editor.'
date: 2026-12-11
---

Editmamei Engine 2.0 changes the name of every tool. The `ps_` and `gimp_` tools are gone, and in
their place is one set of 57 tools named for what each one does, like `add_adjustment`, `crop`,
`layer_mask` and `export_photo`, each of which works the same in Photoshop and in GIMP.

In 1.x every capability had a tool for each editor, `ps_crop_document` and `gimp_crop_document`,
`ps_add_adjustment_layer` and `gimp_add_adjustment`, which came to over a hundred tools. Most of them came in pairs doing the same job with slightly different fields, so
your AI had to work out which half of the list it was in before it could think about the edit.

## What one set gets you

The first thing is cost. Every conversation starts with your AI app reading the whole tool list,
and that's paid for in tokens before you've asked for anything. The 2.0 list is less than half the
size of the 1.x one, about 220 KB down from about 480 KB, and a design now takes a little over half
the spend it did on 1.x.

With 57 tools instead of over a hundred there are no pairs left to choose between, so the only
choice your AI makes is which edit to do. AI apps that load tools as they need them find the right
one by its name, and `crop` is easier to find than whichever of two crops matches the editor.

And the call is the same whichever editor has the photo. Every open photo gets an id that carries
its editor, `ps:1234` or `gimp:3`, and the engine sends each call to that editor, so a saved prompt,
a skill or a list of steps that crops, masks and exports works on a photo in GIMP exactly as written
for one in Photoshop. The edit still lands on each editor's own controls: ask for a warmer photo
and Photoshop gets a Photo Filter layer you can open and adjust by hand, and GIMP gets a layer that
looks about the same.

## Room for more editors

Underneath, each tool is a verb with a short list of how each editor carries it out. Supporting
another editor means writing that list for it, while the tool names your AI already knows stay
the same, and so do your prompts.

Raw files are the first place this shows. `develop` opens a raw file in Photoshop through Camera
Raw, with a starting point saved to its sidecar so you can change any of it in Camera Raw, and for
GIMP it develops the file with darktable or RawTherapee, whichever you have installed, then says
which one did the work. That's three raw developers behind one call, and the next editor or
developer joins the same way.

## If you wrote anything with the old names

Your AI app reads the new tool list by itself, so asking for an edit just works. What won't update
on its own is anything you wrote down with an old name in it: a skill, a script, a saved prompt, or
a permission rule that allows `ps_` tools by name. A call to an old name is refused with the tool
that replaced it, usually with the same call already rewritten in the new form, so an AI that hits
one can fix the call and carry on.

[The list of old names](https://github.com/editmamei/editmamei/blob/main/docs/old-tool-names.md)
has every one of them next to its 2.0 call, written so your AI app can read it too, and
`npx -y editmamei migrate --scan <folder>` lists the old names in your own files, permission rules
first, without changing anything. Steps saved for `run_steps` and saved looks still accept the old
names.

## What else changed

- Your recorded Photoshop Actions can be listed and played by name.
- Remove a thing by name, like "the person on the right", and Content-Aware Fill takes its place.
  For a big object on a busy background, Photoshop's Generative Remove is there too, on your Adobe
  generative credits and only after you're asked.
- Set text across a named object, pin a picture onto a sign or a screen, or warp a layer into a
  selection.
- In Photoshop, undo takes back a whole request at once, a curves layer and its mask together.
- Crop to 4:5 or any other shape and say what has to stay in the frame.
- GIMP can match a pasted layer's color to the photo around it, fill a layer, and run a whole
  folder in one batch.
- Pro's graphics, videos and soundtracks now come with the engine, so any AI app connected to it can
  make them, and in AI apps that show interactive panels you can mark up a photo to show exactly
  which part you mean.
- Editmamei Desktop runs on 2.0, so all of this works from its chat too.

The [changelog](https://github.com/editmamei/editmamei/blob/main/CHANGELOG.md) has the full list,
and [the download page](/desktop/download) has 2.0.0.

— Alex
