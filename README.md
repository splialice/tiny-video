# TinyBacklot
Tested with Hugo Extended 0.167.0. PaperMod e7295f36c2a2746245332ee57c06ff99afb64e98 is bundled under its MIT license. No npm, external fonts or CDN.

Run hugo server -D from this folder and open http://localhost:1313/ for the five fictional drafts. Use hugo --minify for release from a clean output folder. Deploy only public/. Keep drafts out of production. Verify the hello mailbox in hugo.toml before launch and review About.

## Override map
Copy assets/css/extended/custom.css and layouts/ together into a matching PaperMod site. Merge hugo.toml and copy content/about.md and content/contact.md. Keep the theme untouched. The built-in head handles asset bundling, metadata and theme startup. Header and footer partials provide the masthead, saved theme and progressive comparison controls. list.html and card.html handle section links, the newest featured post (fallback newest), pagination and cards. single.html handles articles and pages.

## Writing
Copy content/posts/sample-0.md to a descriptive filename, replace metadata, story and credits, and set draft: false. Set one category from Games, Anime, TV, Products. Sections appear when they have posts. Use a root-relative image path from static/, e.g. /art/story.webp. Supply 16:9 covers at 1280×720 or larger. Set featured: true for the lead. Use Markdown > for pull quotes and Hugo figure for wide images.

{{< figure src="/art/1.svg" alt="Train title card" caption="Credit and edition" >}}

{{< compare left="/art/0.svg" right="/art/5.svg" leftAlt="Continue" rightAlt="Play on" before="Original" after="Local cut" caption="Credit both sources and name both releases." >}}

Match dimensions and framing for the slider. Without JS both images stay visible. Use the range below the images or arrow keys. The button toggles back to side by side. Use only cleared imagery. Remove demo files and mock artwork when ready.

