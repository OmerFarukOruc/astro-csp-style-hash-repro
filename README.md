# astro-csp-style-hash-repro

With `security.csp` on, each page's `style-src` lists hashes of inline stylesheet chunks that Astro merges into one `<style>` before rendering, so some listed hashes match no element on the page.

```sh
npm ci
npx astro build
node check.mjs dist/index.html dist/other/index.html
```

`check.mjs` prints each page's `style-src` hashes and whether an emitted `<style>` matches each one.

Second source: `npm install @astrojs/mdx`, add `integrations: [mdx()]` to `astro.config.mjs` and rebuild. `dist/other/index.html` then lists the hash of `astro-island,astro-slot,astro-static-slot{display:contents}` although the page has no island.
