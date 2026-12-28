# Editing the Aero JC site

Use this guide with the current React and Vite project. The examples are independent. Edit one thing at a time and check it in the browser.

## 1. Start a local preview

1. Open the folder containing `package.json` in VS Code. Choose **Terminal → New Terminal**.
2. Run `npm.cmd run dev` in PowerShell. If dependencies are missing after a fresh checkout, run `npm.cmd ci` first.
3. Open the Local URL printed by Vite, including `/AP/`. Leave the terminal running.
4. Press **Ctrl+P** to open a file, **Ctrl+F** to find a phrase, **Ctrl+Shift+F** to search the project, and **Ctrl+S** to save. Most edits appear immediately. Stop Vite with **Ctrl+C**.
5. Before a big change, save a copy of your working source and media outside the project, or commit your current work. There may already be uncommitted changes.

The `.jsx` files contain text, markup and behavior. The `.css` files control appearance. `public/` stores photos, video and logos. Vite regenerates `dist/` during builds. Leave `dist/` and `node_modules/` alone.

## 2. Find the right file

| Change | File | Search for |
|---|---|---|
| Navigation and footer | [App.jsx](src/App.jsx) | `const links`, `<footer>` |
| Club introduction and watch button | [Home.jsx](src/Home.jsx) | `Design. Build. Fly.`, `className="intro"` |
| Big AERO JC lettering and team photo | [Team.jsx](src/Team.jsx) | `wordmark`, `gal1.avif` |
| Years, achievements and captions | [AchieveScroll.jsx](src/AchieveScroll.jsx) | `const years`, `moment-2024` |
| Photo positions and crops | [achievements.css](src/achievements.css) | `.archive-frame`, `.portrait img` |
| Homepage gallery heading and link | [horiscroll.jsx](src/horiscroll.jsx) | `View all photos` |
| Full gallery heading | [Gallery.jsx](src/Gallery.jsx) | `<Reveal` |
| Both fans and fullscreen photos | [PhotoFan.jsx](src/PhotoFan.jsx) | `const photos`, `const order` |
| Sponsor logos and contact email | [Home.jsx](src/Home.jsx) | `const sponsors`, `mailto:` |
| Theme and spacing | [index.css](src/index.css) | `:root`, `.partners`, `.fan`, `.print` |
| Animation speed | [Reveal.jsx](src/Reveal.jsx), [Home.jsx](src/Home.jsx), [useSmoothScroll.js](src/useSmoothScroll.js) | `duration`, `stagger`, `lerp` |

## 3. Put an image on the page

For a quick exercise, put a photo named `workshop.webp` in `public/`. In `Home.jsx`, immediately below `<Achievements scroll={scroll}/>`, add this line and save.

~~~jsx
<img src="workshop.webp" alt="Students assembling a wing in the workshop" loading="lazy"/>
~~~

This adds a full-width image above the gallery. Remove that line when finished practicing. Use a description that matches the actual photo.

- In JSX, `src="workshop.webp"` points to `public/workshop.webp` in this project. A subfolder such as `public/sponsors/` becomes `src="sponsors/logo.svg"`. Match capitalization exactly for GitHub Pages.
- Replacing an existing file with the same name changes every place that uses it. Search both its name and the numbered references below. Use a new filename to change just one spot.
- Export to a real AVIF file when a component expects AVIF. Renaming a JPEG extension does not convert the image.
- For the header, footer and browser icon, replace `public/AEROLOGO.avif` with a transparent square logo. If the filename changes, edit both occurrences in `App.jsx` and the icon in `index.html`. Check the contrast against dark green.

### Special case — the main team photo

`gal1.avif` is shared with the gallery and the 2024 achievement. For a hero-only replacement, use a separate 4:3 image, e.g. `public/hero-team.webp`.

1. In `Team.jsx`, change the SVG image to `href="hero-team.webp"`. Keep the 1080 × 810 coordinate system.
2. In `index.css`, change the mobile background from `url("/gal1.avif")` to `url("/hero-team.webp")`.
3. The SVG path inside `<clipPath id="sky">` traces the original heads. A different photo needs a new path for the same layered effect. A simple alternative is to replace `<g clipPath="url(#sky)">` with `<g>` and adjust the wordmark's `y="326"` until the text clears the faces. A smaller y moves the title upward. Check that the heading stays below the navigation.
4. Keep the `title-scroll` class for GSAP. To adjust the color treatment, edit the grayscale and sepia values in the SVG image style.

The **Watch flight** video is in `Home.jsx`. The 2025 video is in `AchieveScroll.jsx`. Both use `ajc25east.mp4`. Change one or both sources as needed. The 2025 `poster` is the still image shown before playback. Keep the video element in that section because its animation code references it.

## 4. Change the achievements

The achievement component builds the filename from a number. The gallery uses a zero-based list. This table connects the two.

| File | Achievement number | Gallery index | Current use |
|---|---:|---:|---|
| gal1.avif | 1 | 0 | Team, hero and 2024 |
| gal2.avif | 2 | 1 | Trophy, 2024 |
| gal3.avif | 3 | 2 | Runway, Today and video poster |
| gal4.avif | 4 | 3 | Portrait, 2016 section |
| gal5.avif | 5 | 4 | Airport, Today |
| gal6.avif | 6 | 5 | Field, 2016 section |

For a new trophy shot, add `public/gal7.avif`. In `AchieveScroll.jsx`, replace the existing trophy line with the following.

~~~jsx
<Photo className="trophy" number={7} alt="Close-up of the design report award" caption="SAE Aero Design East, 2024"/>
~~~

The class controls placement, the number selects the file, alt describes the image, and caption appears below it. An achievement-only image needs no gallery edits. Keep the class to preserve the layout.

To support named files such as WebP without changing the current numbered photos, add `src` to the Photo function and update its inner image.

~~~jsx
function Photo({ number, src, alt, caption, className }) {
  return <figure className={className}>
    <div className="archive-frame">
      <img src={src ?? `gal${number}.avif`} loading="lazy" alt={alt}/>
    </div>
    <figcaption>{caption}</figcaption>
  </figure>
}
~~~

You can now use `<Photo className="field" src="workshop.webp" alt="Wing assembly" caption="In the workshop"/>` in place of a numbered Photo.

To adjust a crop, put a rule such as `.field img { object-position: center 35% }` in `achievements.css`. Lower percentages show more of the top. Change `aspect-ratio` on the frame to alter its shape.

**Add a year** by copying the complete 2024 article before the Today article. Change its id to `moment-2026`, update its year label, heading, description, images and captions. Keep `className="archive-row award"` and the existing photo classes to reuse its layout. Add `'2026'` before `'Today'` in `const years`. Each shortcut needs a unique matching id. A third photo inside an existing row needs a new CSS grid position on both desktop and mobile.

## 5. Change the gallery

For an easy first change, swap two numbers in the preview order in `PhotoFan.jsx`. The middle entry is the front card. The phone layout hides the first and last preview cards.

**Add a seventh photo**

1. Save `public/gal7.avif`. Use the next available number if already taken.
2. Add a comma after the last caption in `const photos` and append the new caption, e.g. `'Workshop day'`.
3. Replace the single `const order` line with this version. The full fan will follow the caption list automatically.

~~~jsx
const order = preview ? [4, 3, 0, 5, 2] : photos.map((_, i) => i)
~~~

4. To feature gal7 in the center of the homepage, change the first list to `[4, 3, 6, 5, 2]`. Keep five distinct indexes. The fullscreen arrows use the original caption order.
5. Check the desktop edges and the mobile rows. The fan was designed for six full-gallery cards. For seven, try `.fan.full { --size: 19%; --overlap: -4% }` in the desktop rule in `index.css`. For a larger collection, split the photos across multiple fans or use a grid.

## 6. Replace the sponsorship placeholders

In `Home.jsx`, the expression `...Array(4).fill(...)` creates four copies of the same entry. To edit each slot separately, replace the entire `const sponsors` block with this equivalent list.

~~~jsx
const sponsors = [
  { name: 'SOLIDWORKS', logo: 'SWlogo.png' },
  { name: 'SOLIDWORKS', logo: 'SWlogo.png' },
  { name: 'SOLIDWORKS', logo: 'SWlogo.png' },
  { name: 'SOLIDWORKS', logo: 'SWlogo.png' },
  { name: 'SJCE-STEP', logo: 'steplogo.png' },
]
~~~

Each object becomes one logo, left to right. Put a new transparent logo in `public/sponsors/` and replace one line, for example:

~~~jsx
{ name: 'Example Company', logo: 'sponsors/example.svg', url: 'https://example.com/' },
~~~

Use the real company's name, file and website. The name is the accessible image description. To make entries with a URL clickable, replace the existing `{sponsors.map(...)}` inside the list with this block.

~~~jsx
{sponsors.map(({ name, logo, url }, index) => {
  const image = <img src={logo} alt={name} loading="lazy"/>
  return <li key={index}>
    {url ? <a href={url} target="_blank" rel="noopener noreferrer">{image}</a> : image}
  </li>
})}
~~~

- **Add or remove a sponsor** by adding or deleting a complete object. Desktop slots use 20% each. For four equal slots change `.partners li` to `flex: 0 0 25%`. For six use `16.6667%`. Retain the mobile width rule for swiping.
- **Keep brand colors** by removing `filter: grayscale(1)` from `.partners img` and `mix-blend-mode: multiply` from `.partners li`. Transparent files avoid white rectangles.
- **Contact button** — search for `mailto:` in `Home.jsx`. Replace the address before `?subject=`. The subject uses `%20` for spaces. This opens an email draft in the visitor's mail app. It does not send anything automatically.
- **Sponsorship brochure** — place a PDF in `public/` and add `<a href="sponsorship.pdf" download>Download brochure</a>` inside the text div below the sponsorship paragraph. Test the layout since the existing contact CSS styles all links there.
- Confirm sponsor permissions, names, award facts and image dates before publishing. The repeated logos are placeholders.

## 7. Check before publishing

Run each command from the project root.

~~~powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
~~~

Open the preview URL with `/AP/`. Check the hero on a narrow screen, each year shortcut, the hovered photo and its full-size version, the sponsor strip and the email address. If a photo breaks, check its capitalization, extension and path. A build can succeed even if a dynamically generated image path is wrong.

Saving and building are local. The separate `npm.cmd run deploy` script publishes the contents of `dist/` to GitHub Pages. Only use it when you intend to publish a fresh build.
