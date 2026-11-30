async function sha1(password) {
    const buffer = new TextEncoder().encode(password)
    const hashBuffer = await crypto.subtle.digest('SHA-1', buffer)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase()

}

export async function checkPasswordLeak(password) {
    if (!password) return

    const fullHash = await sha1(password)
    const prefix = fullHash.slice(0, 5)
    const suffix = fullHash.slice(5)

    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
        headers: { 'Add-Padding': 'true' }
    })

    if (!response.ok) {
        throw new Error(`Ошибка при проверке пароля: ${response.status}`)
    }

    const text = await response.text()
    const lines = text.split('\n')

    for (const line of lines) {
        const [hashSuffix, count] = line.trim().split(':')
        if (hashSuffix === suffix) {
            return parseInt(count, 10)
    } 
  }
  return 0
}