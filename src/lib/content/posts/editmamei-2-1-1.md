---
title: 'Editmamei Engine 2.1.1: PhotoCraft with no setup'
description: 'Editmamei Engine 2.1.1 finds PhotoCraft on its own: install it, restart your AI app, and ask. It also fixes hidden-layer edits and long rollbacks in Photoshop.'
date: 2026-12-18
---

Engine 2.1 brought PhotoCraft in beside Photoshop and GIMP, but it stayed off until you added a few
settings to your AI app's config. In 2.1.1 those settings are gone from the setup. When PhotoCraft is
installed, Editmamei finds it when it starts, the same way it finds GIMP.

## Install PhotoCraft, then ask

Editmamei looks where PhotoCraft's own installers put it: the install folder on Windows,
`PhotoCraft.app` on macOS, and your PATH or an AppImage in `~/Applications` on Linux. Then it picks
how to run it, each time it connects:

- **In the window.** Open PhotoCraft and allow AI agents (ArtCraft Launcher, Settings, AI agents),
  and every edit shows up in the window as it happens.
- **Headless.** With PhotoCraft closed, Editmamei runs it in the background for the session, and you
  follow the edit through previews in the chat.

By default PhotoCraft can open photos from your home folder and saves exports to
`Pictures/Editmamei`. The [PhotoCraft
guide](https://github.com/editmamei/editmamei/blob/main/docs/photocraft.md) lists the settings that
change that, and `EDITMAMEI_PHOTOCRAFT=off` turns PhotoCraft off.

## Fixes in Photoshop

- **Hidden layers.** Photoshop refuses to move, resize or change the opacity of a hidden layer.
  Editmamei now shows the layer for the edit and hides it again after. Changing the words on a
  hidden text layer no longer fails halfway.
- **Rolling back a long edit.** A step list that stops on an error and rolls back now restores the
  photo even when Photoshop's history list is full, as it is after a long session.

The [changelog](https://github.com/editmamei/editmamei/blob/main/CHANGELOG.md) has the full list.
