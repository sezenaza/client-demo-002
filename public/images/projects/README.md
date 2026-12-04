# Project photographs

These are the company's own job photos, supplied with the site. Each file is listed
in `lib/site.ts` under `projects` — that list controls the gallery order, captions
and alt text.

## Replacing or adding a photo

1. Drop the new image into this folder (JPG or WebP, ideally 1600px wide or larger).
2. Open `lib/site.ts` and edit the `projects` array:

```ts
{
  src: "/images/projects/your-file.jpg",
  alt: "Short description of what is visible — used by screen readers",
  caption: "Project title shown on the photo",
  detail: "One line of supporting detail",
},
```

3. Add an entry for a new photo, remove one to take it out of the gallery, or change
   `src` to swap an image. The first entry is displayed as the large feature tile.

## Notes

- The five photos currently supplied are low resolution (roughly 224 × 298 px), so
  they look soft when enlarged. Replace them with the original camera files for the
  sharpest result — the gallery and the enlarged viewer use the same path.
- Only put photos of actual Canada Standard Roofing work here. Do not place stock
  imagery in this folder; the hero and "Why choose us" images are separate files in
  `/public/images/` and are not presented as company projects.
