const genPassButton = document.getElementById('gen-passwd')
const statusArea = document.getElementById('gen-passwd__status')
let resetTimer = null

export function generatePassword(length = 15) {
    const pools = [
        'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        'abcdefghijklmnopqrstuvwxyz',
        '0123456789',
        '!@#$%^&*()_+-=[]{}|;:,.<>?'
    ]
    const allChars = pools.join('')

    function getSecureRandomIndex(max) {
        const maxUint32 = 0XFFFFFFFF
        const limit = maxUint32 - (maxUint32 % max)
        const buffer = new Uint32Array(1)
        let num
        do {
            window.crypto.getRandomValues(buffer)
            num = buffer[0]
        } while (num >= limit)
        return num % max
    }

    const chars = pools.map(pool => pool[getSecureRandomIndex(pool.length)])

    for (let i = chars.length; i < length; i++) {
        chars.push(allChars[getSecureRandomIndex(allChars.length)])
    }

    for (let i = chars.length - 1; i > 0; i--) {
        const j = getSecureRandomIndex(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }

    return chars.join('')
}

export function initPasswordGen() {
    const genPassButton = document.getElementById('gen-passwd')
    const statusArea = document.getElementById('gen-passwd__status')

    if (!genPassButton || !statusArea) return
    let resetTimer = null

    genPassButton.addEventListener('click', async () => {
        const password = generatePassword(15)
        genPassButton.setAttribute('aria-pressed', 'true')

        if (resetTimer) {
            clearTimeout(resetTimer)
        }

        try {
            await navigator.clipboard.writeText(password)
            statusArea.textContent = `${password}`
        } catch (err) {
            statusArea.textContent = `Ваш пароль! Скопируйте его ${password}`
        }

        resetTimer = setTimeout(() => {
            genPassButton.setAttribute('aria-pressed', 'false')
        }, 3000)
    })
}