import QRCode from 'qrcode'

const hexColorPattern = /^#[0-9a-f]{6}$/i

export function isValidQrColor(color) {
  return hexColorPattern.test(color)
}

export function isValidQrScale(scale) {
  return [3, 4, 6].includes(scale)
}

export function isValidQrTransparency(transparency) {
  return Number.isInteger(transparency) && transparency >= 0 && transparency <= 100
}

export function renderQrCode(
  canvas,
  content,
  {
    foreground = '#17231c',
    background = '#ffffff',
    scale = 4,
    transparency = 0,
  } = {},
) {
  if (!isValidQrColor(foreground) || !isValidQrColor(background)) {
    throw new Error('QR colors must be six-digit hexadecimal values.')
  }
  if (!isValidQrScale(scale)) {
    throw new Error('QR scale must be 3, 4, or 6 pixels per module.')
  }
  if (!isValidQrTransparency(transparency)) {
    throw new Error('Background transparency must be a whole number from 0 to 100.')
  }

  const backgroundAlpha = Math.round((100 - transparency) * 255 / 100)
    .toString(16)
    .padStart(2, '0')

  return QRCode.toCanvas(canvas, content, {
    // Medium error correction balances damage tolerance with payload capacity.
    errorCorrectionLevel: 'M',
    margin: 4,
    scale,
    color: {
      dark: foreground,
      light: `${background}${backgroundAlpha}`,
    },
  })
}
