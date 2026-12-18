import './style.css'
import { downloadPng } from './export.js'
import {
  isValidQrColor,
  isValidQrScale,
  isValidQrTransparency,
  renderQrCode,
} from './qr.js'

const form = document.querySelector('#generator-form')
const contentInput = document.querySelector('#qr-content')
const formMessage = document.querySelector('#form-message')
const qrCanvas = document.querySelector('#qr-canvas')
const foregroundColorInput = document.querySelector('#foreground-color')
const backgroundColorInput = document.querySelector('#background-color')
const outputScaleInput = document.querySelector('#output-scale')
const transparencySlider = document.querySelector('#background-transparency')
const transparencyValueInput = document.querySelector('#background-transparency-value')
const fullTransparencyCheckbox = document.querySelector('#full-transparent-background')
const downloadButton = document.querySelector('#download-button')
const downloadMessage = document.querySelector('#download-message')
const previewPlaceholder = document.querySelector('#preview-placeholder')
const previewEmptyMessage = document.querySelector('#preview-empty-message')
const previewStatus = document.querySelector('#preview-status')
const previewPanel = document.querySelector('.preview-panel')
let generatedContent = ''
let previousTransparency = Number(transparencySlider.value)

function scrollToPreviewOnMobile() {
  if (!window.matchMedia('(max-width: 720px)').matches) {
    return
  }

  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth'
  previewPanel.scrollIntoView({ behavior, block: 'start' })
}

function getQrSettings() {
  const foreground = foregroundColorInput.value
  const background = backgroundColorInput.value
  const scale = Number(outputScaleInput.value)
  const sliderTransparency = Number(transparencySlider.value)
  const valueTransparency = transparencyValueInput.valueAsNumber
  const transparency = fullTransparencyCheckbox.checked ? 100 : sliderTransparency

  if (
    !isValidQrColor(foreground) ||
    !isValidQrColor(background) ||
    !isValidQrScale(scale) ||
    !isValidQrTransparency(sliderTransparency) ||
    !isValidQrTransparency(valueTransparency) ||
    sliderTransparency !== valueTransparency ||
    !isValidQrTransparency(transparency)
  ) {
    return null
  }

  return { foreground, background, scale, transparency }
}

function showInvalidSettings() {
  formMessage.textContent = 'Choose valid colors, output scale, and transparency from 0 to 100.'
  previewPlaceholder.hidden = false
  previewEmptyMessage.textContent = 'Your QR code will appear here.'
  previewEmptyMessage.hidden = false
  qrCanvas.hidden = true
  previewStatus.textContent = 'Invalid QR settings'
  downloadButton.disabled = true
  downloadButton.classList.remove('is-ready')
  downloadMessage.textContent = ''
  downloadMessage.classList.remove('has-error')
}

function showQrError(error) {
  previewPlaceholder.hidden = false
  previewEmptyMessage.textContent = 'Your QR code will appear here.'
  previewEmptyMessage.hidden = false
  qrCanvas.hidden = true
  previewStatus.textContent = 'QR code not generated'
  downloadButton.disabled = true
  downloadButton.classList.remove('is-ready')

  if (
    error instanceof Error &&
    error.message === 'The amount of data is too big to be stored in a QR Code'
  ) {
    formMessage.textContent = 'This content is too long for a QR code. Try shortening it.'
  } else if (
    error instanceof Error &&
    (
      error.message === 'QR colors must be six-digit hexadecimal values.' ||
      error.message === 'QR scale must be 3, 4, or 6 pixels per module.' ||
      error.message === 'Background transparency must be a whole number from 0 to 100.'
    )
  ) {
    formMessage.textContent = 'Choose valid colors, output scale, and transparency from 0 to 100.'
  } else {
    console.error('QR code generation failed:', error)
    formMessage.textContent = 'Unable to generate a QR code. Please try again.'
  }
}

async function renderQr(content, settings) {
  try {
    await renderQrCode(qrCanvas, content, settings)
    previewPlaceholder.hidden = true
    previewEmptyMessage.hidden = true
    qrCanvas.hidden = false
    downloadButton.disabled = false
    downloadButton.classList.add('is-ready')
    previewStatus.textContent = 'QR code ready'
    formMessage.textContent = ''
    return true
  } catch (error) {
    showQrError(error)
    return false
  }
}

contentInput.addEventListener('invalid', () => {
  formMessage.textContent = 'Enter text or a URL before generating a QR code.'
})

contentInput.addEventListener('input', () => {
  formMessage.textContent = ''
})

transparencyValueInput.addEventListener('invalid', () => {
  formMessage.textContent = 'Enter a whole transparency percentage from 0 to 100.'
})

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const content = contentInput.value.trim()
  if (!content) {
    formMessage.textContent = 'Enter text or a URL before generating a QR code.'
    return
  }

  const settings = getQrSettings()
  if (!settings) {
    generatedContent = ''
    showInvalidSettings()
    return
  }

  generatedContent = ''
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

  if (await renderQr(content, settings)) {
    generatedContent = content
    scrollToPreviewOnMobile()
  }
})

async function applyQrSettings() {
  const settings = getQrSettings()
  if (!settings) {
    showInvalidSettings()
    return
  }

  if (!generatedContent) {
    return
  }

  formMessage.textContent = ''
  previewStatus.textContent = 'Updating QR code'
  downloadButton.disabled = true
  downloadButton.classList.remove('is-ready')
  downloadMessage.textContent = ''
  downloadMessage.classList.remove('has-error')
  await renderQr(generatedContent, settings)
}

for (const colorInput of [foregroundColorInput, backgroundColorInput]) {
  colorInput.addEventListener('input', async () => {
    await applyQrSettings()
  })
}

outputScaleInput.addEventListener('change', applyQrSettings)

transparencySlider.addEventListener('input', async () => {
  const transparency = Number(transparencySlider.value)
  transparencyValueInput.value = String(transparency)
  transparencyValueInput.setCustomValidity('')
  previousTransparency = transparency
  await applyQrSettings()
})

transparencyValueInput.addEventListener('input', async () => {
  const transparency = transparencyValueInput.valueAsNumber
  if (!isValidQrTransparency(transparency)) {
    transparencyValueInput.setCustomValidity(
      'Enter a whole transparency percentage from 0 to 100.',
    )
    showInvalidSettings()
    return
  }

  transparencyValueInput.setCustomValidity('')
  transparencySlider.value = String(transparency)
  previousTransparency = transparency
  await applyQrSettings()
})

fullTransparencyCheckbox.addEventListener('change', async () => {
  if (fullTransparencyCheckbox.checked) {
    previousTransparency = Number(transparencySlider.value)
    transparencySlider.value = '100'
    transparencyValueInput.value = '100'
    transparencySlider.disabled = true
    transparencyValueInput.disabled = true
  } else {
    transparencySlider.disabled = false
    transparencyValueInput.disabled = false
    transparencySlider.value = String(previousTransparency)
    transparencyValueInput.value = String(previousTransparency)
  }

  transparencyValueInput.setCustomValidity('')
  await applyQrSettings()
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
