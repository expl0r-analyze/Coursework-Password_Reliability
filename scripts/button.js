function tooglePasswordView() {
    const passwordInput = document.querySelector('#password')
    const toogleButton = document.querySelector('#password-toogle')

    toogleButton.addEventListener("click", () => {
        const shouldShow = passwordInput.type === "password"

        passwordInput.type = shouldShow ? "text" : "password"
        toogleButton.textContent = shouldShow ? "Скрыть" : "Показать"
        toogleButton.setAttribute("aria-label", shouldShow ? "Скрыть пароль" : "Показать пароль")
        toogleButton.setAttribute("aria-pressed", String(shouldShow))
    })
}

export { tooglePasswordView }