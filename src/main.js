import './style.css'

const form = document.querySelector('#generator-form')
const contentInput = document.querySelector('#qr-content')
const formMessage = document.querySelector('#form-message')

contentInput.addEventListener('invalid', () => {
  formMessage.textContent = 'Enter text or a URL before generating a QR code.'
})

contentInput.addEventListener('input', () => {
  formMessage.textContent = ''
})

form.addEventListener('submit', (event) => {
  event.preventDefault()
  formMessage.textContent = 'QR generation will be added in Phase 3.'
})
