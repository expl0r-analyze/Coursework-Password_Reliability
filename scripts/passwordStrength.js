function passwordStrength() {
    const passwordInput = document.getElementById('password')
    const strengthBar = document.getElementById('strength-bar')
    const strengthText = document.getElementById('strength-text')

    if (!passwordInput || !strengthBar || !strengthText) return

    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value
        if (!password) {
            strengthBar.style.width = '0%'
            strengthText.textContent = ''
            return
        }

        const result = zxcvbn(password)
        const score = result.score

        const levels = [
            { text: 'Пароль нужно срочно менять!!!', color: '#ef4444', width: '20%' },
            { text: 'Нежелательный пароль!', color: '#f97316', width: '40%' },
            { text: 'Неплохой пароль!', color: '#eab308', width: '60%' },
            { text: 'Стойкий пароль!', color: '#22c55e', width: '80%' },
            { text: 'Отличный пароль!', color: '#16a34a', width: '100%' }
        ]

        const level = levels[score]

        strengthBar.style.width = level.width
        strengthBar.style.backgroundColor = level.color
        strengthText.textContent = level.text
    })
}

export { passwordStrength }