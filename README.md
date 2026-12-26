# rupesh-pathak.vercel.app

Rupesh Pathak's website and travel blog. Pushing `master` publishes it.

## Add a story

1. Copy `src/content/stories/_template.md` and rename it, for example `kedarkantha.md`. The name becomes the web address.
2. Fill in the top part and write below it.
3. Put photos in `src/content/stories/photos/`.
4. Keep `draft: true` until it is ready. Drafts show on your Mac, never on the live site.
5. When it is ready, change it to `draft: false`, commit and push.

## Run it on your Mac

```bash
npm install
npm run dev
```

`npm run check` finds mistakes and `npm run build` makes the live version.

## Credits

Started from the official [Astro blog template](https://github.com/withastro/astro/tree/main/examples/blog) (MIT, see `LICENSE-astro-template.txt`). Fonts: Figtree and Bricolage Grotesque (SIL Open Font License, see `src/assets/fonts/OFL.txt`). Motion: [GSAP](https://gsap.com), standard no-charge licence.
