/** Gives the parent a file. Installed on a phone or tablet there is no download bar, so the Share sheet offers "Save to Files". */
export async function saveFile(name: string, text: string) {
  const file = new File([text], name, { type: 'application/json' })
  const installed = matchMedia('(display-mode: standalone)').matches && matchMedia('(pointer: coarse)').matches
  if (installed && navigator.canShare?.({ files: [file] })) {
    try { return await navigator.share({ files: [file] }) } catch (e) { if ((e as Error).name === 'AbortError') return }
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10 * 60_000) // Safari asks first, and a parent may take a while to answer.
}
