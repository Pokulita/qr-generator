export function downloadPng(canvas) {
  const link = document.createElement('a')
  link.href = canvas.toDataURL('image/png')
  link.download = 'qr-code.png'
  link.hidden = true
  document.body.append(link)
  link.click()
  link.remove()
}
