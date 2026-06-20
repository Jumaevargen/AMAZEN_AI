// Centralised placeholder-image helper.
// Swap this out for real product photography later —
// every image in the app is requested through this function,
// so changing the source here updates the whole site.
export function img(seed, width = 600, height = 750) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}
