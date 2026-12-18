import QRCode from 'qrcode'

export function renderQrCode(canvas, content) {
  return QRCode.toCanvas(canvas, content, {
    // Medium error correction balances damage tolerance with payload capacity.
    errorCorrectionLevel: 'M',
    margin: 4,
    color: {
      dark: '#17231c',
      light: '#ffffff',
    },
  })
}
