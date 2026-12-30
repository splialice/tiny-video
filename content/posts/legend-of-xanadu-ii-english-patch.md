---
title: "The Legend of Xanadu II: 31 Years, Zero AI"
date: 2026-12-30T11:42:00+08:00
lastmod: 2026-12-30T11:52:00+08:00
draft: false
author: "TinyBacklot"
categories: ["Games"]
description: "On Christmas Day 2026, five volunteers finally brought Falcom’s June 30, 1995 PC Engine CD RPG into English—built by hand over eleven years with no AI."
image: "/images/xanadu-ii-cover.jpg"
alt: "Warm retro editorial illustration of a late-night 1995 study desk with an open CD-ROM console, silver disc, penciled translation notebook, pocket dictionary, and a glowing CRT monitor under an amber lamp."
credit: "Original editorial cover illustration and timeline diagram for TinyBacklot. Details verified against the project’s official GitLab repository, wiki, release log, Read Only Memo, Noisy Pixel, and Broken Joysticks."
---

On Christmas Day 2026, the retro gaming world hit a quiet fork in the road.

In one corner, the Dolphin Emulator team [shipped Release 2612 with a tiny AI-assisted save-state fix](/posts/dolphin-emulator-ai-pr-2612/), sparking a loud holiday argument about where open-source rules should sit.

Days earlier, in the exact same translation arena, Konami’s 1998 PlayStation JRPG *TwinBee RPG* received a full English patch from the `second-save` project—openly crediting AI tools (including Claude) alongside machine translation to carry roughly 2,491 story messages into English.

Then, on December 25, tucked inside a modest GitLab repository for a 1995 CD-ROM console, five volunteers quietly released [**The Legend of Xanadu II** in English](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu2-english). Right near the top of the README, they left a small, stubborn vow in plain italics:

> *“This project uses no AI-translated English text or AI-generated code. Instead it is the product of years of hard work, a passion for the original game created by Kazuhiko Maeda and the team at Falcom, and lots and lots of coffee.”*

## The 1995 Relic That Stayed Behind

Nihon Falcom released *Kaze no Densetsu Xanadu II* in Japan on **June 30, 1995**, built for the **PC Engine Super CD-ROM²**.

The sequel picked up three years after the first game, sending protagonist **Areios** across the sea to a newly discovered continent in search of **Lykos**—only to find a wrecked ship and a mysterious stone waiting on shore. By then, the console was nearing the end of its run. The game stayed in Japan, never saw an official Western port, and spent decades gathering dust on collector shelves while newer machines swept past it.

According to [Broken Joysticks](https://www.brokenjoysticks.net/2026/12/27/falcoms-the-legend-of-xanadu-ii-is-finally-playable-in-english-31-years-later/)—citing an interview on [Read Only Memo](https://readonlymemo.com/legend-of-xanadu-pc-engine-fan-translation-interview-making-of/)—translator **Samuel Innes** first picked up the sequel in **2011**. That early effort stalled almost as soon as it hit a stubborn wall: the English words simply refused to go back inside the disc.

![Horizontal timeline showing The Legend of Xanadu II going from its 1995 Japanese PC Engine CD release to Samuel Innes's 2011 attempt, the 2015 restart with John Brandwood, and the Christmas 2026 English patches.](/images/xanadu-ii-timeline.svg)

## The Box That Wouldn’t Let English Fit

Japanese carries a lot of story in very few characters. English sprawls.

Putting a translated RPG script back onto a mid-1990s PC Engine CD feels like trying to stuff a thick hardcover novel back into a coat pocket sewn for a pamphlet. On the **Super System Card**, the entire console had only **256 KB of RAM** to spare—barely enough room to breathe.

The first game alone carried roughly **235,000 Japanese characters**, as documented in [Broken Joysticks’ coverage of the late-October 2026 patch](https://www.brokenjoysticks.net/2026/11/04/falcoms-the-legend-of-xanadu-is-finally-playable-in-english-32-years-later/). Worse, Falcom had woven its game code and dialogue tightly together. Pull one loose thread, and an entire scene could unravel.

So when programmer **John Brandwood** (known in PC Engine circles as *elmer*) joined the restart in **2015**, a story translation turned into clockwork repair. He wrote a custom script **decompiler and recompiler** from scratch—pulling the script apart, swapping in the new lines, and putting the gears back together without snapping the spring.

The [official GitLab README](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu2-english) lays out the trick they had to pull just to make the disc boot: decompress Falcom’s original files, apply the English script and `xdelta3` patches, and **recompress the entire game with a more efficient method** so it still fits inside the PC Engine’s memory.

Nothing copyrighted sits inside the repo. Players supply their own **Redump-compatible** rip of the original Japanese CD-ROM, run the patcher on Windows, macOS, or Linux, and either burn a CD-R for real hardware or boot it on **MiSTer**, **MesenCE**, or **Geargrafx**.

And the team drew a firm line against turning volunteer work into bootleg merchandise. While the patcher itself uses Apache 2.0 (because of Josh MacDonald’s `xdelta3` library), the translation patches are released under **CC BY-NC-SA 4.0** for non-commercial use only:

> *“That specifically means that this translation should not be used for the manufacturing or sale of English-language reproduction CD-ROMs of Falcom’s copyrighted game.”*

## Five People and Lots of Coffee

According to the project’s [Translation Credits wiki](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu2-english/-/wikis/home/Translation-Credits), the credits roll past just five names:

- **Samuel Innes**, who carried the translation through more than a decade.
- **John Brandwood**, who cracked open the engine and built the tools to pack it back up.
- **Aaron Swanson**, who drew the English logo and chapter fonts by hand.
- **cccmar** and **WanderingHeiho**, who walked through the finished world looking for anything out of place.

Beyond the patch files, the group also assembled an English game manual—covering controls, menus, shops, and boss fights—alongside a set of maps on the [project wiki](https://gitlab.com/legend-of-xanadu-translation/legend-of-xanadu2-english/-/wikis/home).

As [Noisy Pixel noted](https://noisypixel.net/the-legend-of-xanadu-ii-english-fan-translation-no-ai/), the same crew had already finished the first *The Legend of Xanadu* in **late October 2026**. This Christmas release closed the book on both halves—thirty-one years after the sequel first spun inside a Japanese disc drive.

## The Human Typo

A little over twenty-four hours after `v1.0` appeared on December 25, 2026, a second tiny update landed on the repository.

Inside `history.txt`, the entire note reads like a quiet signature left at the bottom of a long winter project:

> *“v1.1 : Fix stupid typo in the English .cue file. The translation itself is unchanged.”*

After eleven years of custom tools, hand-drawn chapter fonts, and recompressed CD-ROM data, the duology closed with a plain human typo—and a plain human fix the next evening.
