const USERS_KEY = 'spawnpoint-users'

export function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

export function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function registerUser(user) {
    const users = getUsers()

    const exists = users.find(
        (u) => u.email.toLowerCase() === user.email.toLowerCase(),
    )

    if (exists) {
        return {
            success: false,
            message: 'Email already registered.',
        }
    }

    users.push(user)
    saveUsers(users)

    return {
        success: true,
    }
}

export function loginUser(email, password) {
    const users = getUsers()

    return users.find(
        (u) => u.email === email && u.password === password,
    )
}