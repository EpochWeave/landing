// Nuxt wraps the page in <div id="__nuxt"> for hydration. This site never hydrates
// (features.noScripts), so header, main and footer become direct children of <body>,
// which is the structure the design kit in public/assets expects.
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('render:html', (html) => {
    html.body = html.body.map(part => part.replace(/^<div id="__nuxt">([\s\S]*)<\/div>$/, '$1'))
  })
})
