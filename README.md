# Pass It On

Turn a year of photos into a foldable 3D zine you can print, play, or pass along.

**[Try It Live](https://Kori-Liu.github.io/pass-it-on/)** · Free in desktop Chrome and Edge · No signup

[![A folded Pass It On yearbook with a sailboat cover](og-cover.png)](https://Kori-Liu.github.io/pass-it-on/)

## What is Pass It On?

Pass It On is a free 3D foldable photo zine and annual yearbook maker. On the public site, photo processing and rendering happen 100% locally in your browser. Your photos stay on your device while you create. No account, uploads, or installation are required.

Start with **Try a sample in 3D** to see how the paper opens. When you’re ready, choose a fold and add your own photos.

## What You Can Make & Export

| Fold | A good starting point | Layout |
| --- | --- | --- |
| Spiral | 24–34 photos | A winding path through 48 panels |
| Snake | 34–44 photos | A back-and-forth sequence for photo-heavy stories |
| Pop-up map | 11–18 photos | A two-sided square that unfolds into a full spread |

Arrange photos by date, group them by event, or drag them across the studio desk. Choose a paper stock, add captions, and finish with washi tape, stickers, drawings, or metallic foil signatures.

Open **Preview** to check the folds, then choose **Pass it on**.

- **MP4** — Make a vertical 9:16 reel with paper sounds or a silent cut.
- **PDF** — Save a reading copy for screens or a printable fold-out for cutting and folding.
- **HTML** — Send a standalone offline keepsake that friends can open and turn in 3D on desktop.

## FAQ

### How do I make a photo zine?

Choose Spiral, Snake, or Pop-up map. Add photos and captions, arrange them by date or by hand, then open Preview to turn the pages in 3D. Try a sample in 3D to explore before adding photos.

### Do my photos leave my device?

The public edition processes your photos entirely in your browser. It needs no account and uploads no photos. Drafts stay in this browser on this device. Sharing an exported file gives the recipient a copy of its contents.

### What can I export?

Open Pass it on to make a vertical 9:16 MP4 with optional paper sounds, save a reading or fold-out PDF, or download an interactive HTML file that opens offline. Exports are finished copies. Keep the browser draft for editing.

### Can I use a phone?

Use desktop Chrome or Edge with WebGL 2 for editing and interactive reading. On a phone, copy the link for desktop or enjoy a finished MP4 or reading PDF. MP4 export requires browser support for H.264 encoding.

### How do I print my yearbook?

Choose Print fold-out and select Save as PDF in the print dialog. For physical assembly, match the indicated sheet size and print at actual size. Choose the reading PDF for a page-by-page copy instead.

### Can I work offline?

Download and extract the repository. Open index.html directly, or use Node.js to run Start.cmd on Windows or node server.cjs from the project folder. Open http://127.0.0.1:4198/ for the local server. File, local server, and live website drafts are stored separately.

**Local use.** The optional server binds to the loopback address by default. Creating a shared edition there saves a copy under `~/.pass-it-on-local`. Keep the default settings for private use. The public GitHub Pages edition has no sharing server.

**Keep your work.** Avoid private browsing. Clearing site data removes drafts. Before sending an interactive file, check the background, custom sticker sheet, signatures, and any photos or music you included.

## Note on Code & License

I’m [Kori-Liu](https://github.com/Kori-Liu). I built Pass It On as a personal vibe-coding project and published the source so you can inspect it, learn from it, and experiment privately.

[All Rights Reserved](LICENSE). Please ask for written permission before re-hosting, reskinning, redistributing, or using the code or original assets commercially. You’re welcome to share the zines you make. See [third-party licenses and credits](LICENSES.txt) for the permissions that apply to bundled fonts, libraries, and artwork.
