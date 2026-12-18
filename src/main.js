import './style.css'
import { downloadPng } from './export.js'
import { renderQrCode } from './qr.js'

const form = document.querySelector('#generator-form')
const contentInput = document.querySelector('#qr-content')
const formMessage = document.querySelector('#form-message')
const qrCanvas = document.querySelector('#qr-canvas')
const downloadButton = document.querySelector('#download-button')
const downloadMessage = document.querySelector('#download-message')
const previewPlaceholder = document.querySelector('#preview-placeholder')
const previewEmptyMessage = document.querySelector('#preview-empty-message')
const previewStatus = document.querySelector('#preview-status')

contentInput.addEventListener('invalid', () => {
  formMessage.textContent = 'Enter text or a URL before generating a QR code.'
})

contentInput.addEventListener('input', () => {
  formMessage.textContent = ''
})

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const content = contentInput.value.trim()
  if (!content) {
    formMessage.textContent = 'Enter text or a URL before generating a QR code.'
    return
  }

  formMessage.textContent = ''
  previewStatus.textContent = 'Generating QR code'
  previewPlaceholder.hidden = true
  previewEmptyMessage.textContent = 'Generating QR code...'
  previewEmptyMessage.hidden = false
  qrCanvas.hidden = true
  downloadButton.disabled = true
  downloadButton.classList.remove('is-ready')
  downloadMessage.textContent = ''
  downloadMessage.classList.remove('has-error')

  try {
    await renderQrCode(qrCanvas, content)
    previewPlaceholder.hidden = true
    previewEmptyMessage.hidden = true
    qrCanvas.hidden = false
    downloadButton.disabled = false
    downloadButton.classList.add('is-ready')
    previewStatus.textContent = 'QR code ready'
  } catch (error) {
    previewPlaceholder.hidden = false
    previewEmptyMessage.textContent = 'Your QR code will appear here.'
    previewEmptyMessage.hidden = false
    previewStatus.textContent = 'QR code not generated'

    if (
      error instanceof Error &&
      error.message === 'The amount of data is too big to be stored in a QR Code'
    ) {
      formMessage.textContent = 'This content is too long for a QR code. Try shortening it.'
    } else {
      console.error('QR code generation failed:', error)
      formMessage.textContent = 'Unable to generate a QR code. Please try again.'
    }
  }
})

downloadButton.addEventListener('click', () => {
  try {
    downloadPng(qrCanvas)
    downloadMessage.textContent = 'PNG download started.'
    downloadMessage.classList.remove('has-error')
  } catch (error) {
    console.error('PNG export failed:', error)
    downloadMessage.textContent = 'Unable to download the PNG. Please try again.'
    downloadMessage.classList.add('has-error')
  }
})
