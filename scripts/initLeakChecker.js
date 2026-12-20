import { checkPasswordLeak } from './pwnedAPI.js'

const OFFLINE_COMMON_PASSWORDS = new Set([
  '123456', '12345678', '123456789', 'qwerty', 'password',
  '111111', '123123', 'admin', 'welcome', '12345'
])

export function initLeakChecker(inputId, buttonId, resultId) {
  const passwordInput = document.getElementById(inputId)
  const checkButton = document.getElementById(buttonId)
  const leakResult = document.getElementById(resultId)

  if (!passwordInput || !checkButton || !leakResult) return

  async function runCheck() {
    const password = passwordInput.value

    if (!password) {
      leakResult.textContent = 'Сначала введите пароль для проверки.'
      leakResult.className = 'leak-status warning'
      return
    }

    checkButton.disabled = true
    leakResult.textContent = 'Проверяем по базам утечек...'
    leakResult.className = 'leak-status checking'

    try {
      const count = await checkPasswordLeak(password)

      if (count > 0) {
        leakResult.textContent = `Внимание! Пароль найден в утечках ${count.toLocaleString('ru-RU')} раз.`
        leakResult.className = 'leak-status danger'
      }
      else {
        leakResult.textContent = 'Отлично! Пароль не найден в известных утечках.'
        leakResult.className = 'leak-status safe'
      }
    }
    catch (error) {
      if (OFFLINE_COMMON_PASSWORDS.has(password.toLowerCase())) {
        leakResult.textContent = 'Нет сети, но пароль найден в локальной базе самых частых утечек!'
        leakResult.className = 'leak-status danger'
      }
      else {
        leakResult.textContent = 'Ошибка соединения с сервером проверки.'
        leakResult.className = 'leak-status warning'
      }
    }
    finally {
      checkButton.disabled = false
    }
  }

  checkButton.addEventListener('click', runCheck)

  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      runCheck()
    }
  })
}
