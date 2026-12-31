// Works in the single-file build: writes a copy of the page with your settings inside.
const inArtifact = () => typeof window.claude !== 'undefined' || window.self !== window.top

export const canExportHtml = () => !!document.getElementById('app') && !inArtifact()

export function exportSite(settings) {
  const css = document.getElementById('css').textContent
  const js = document.getElementById('app').textContent
  const fonts = document.getElementById('fonts')?.outerHTML ?? ''
  const json = JSON.stringify({ ...settings, locked: true }).replace(/</g, '\\u003c')
  const end = '</scr' + 'ipt>'
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>A New Year Surprise</title>${fonts}<style id="css">${css}</style></head><body><div id="root"></div><script type="application/json" id="preset">${json}${end}<script id="app">${js.replace(/<\/script/gi, '<\\/script')}${end}</body></html>`
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
  a.download = 'new-year-surprise.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
