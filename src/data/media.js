export const readAsDataURL = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = reject
    r.readAsDataURL(file)
  })

/** Resize photos before saving so they fit in browser storage. */
async function shrink(file, max = 900) {
  const url = await readAsDataURL(file)
  const img = new Image()
  img.src = url
  await img.decode()
  const k = Math.min(1, max / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = img.width * k; c.height = img.height * k
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.75)
}

export async function filesToMemories(files) {
  const out = []
  for (const f of Array.from(files)) {
    try { out.push({ id: crypto.randomUUID?.() ?? String(Date.now() + Math.random()), src: await shrink(f), caption: 'A favourite memory' }) }
    catch { window.dispatchEvent(new CustomEvent('notice', { detail: `Could not read ${f.name}. Try a JPG or PNG.` })) }
  }
  return out
}
