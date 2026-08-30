const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function requiredField(label) {
  return (value) => {
    return value.trim() ? '' : `${label} is required.`
  }
}

export function validEmail(value) {
  if (!value.trim()) {
    return 'Email is required.'
  }

  return emailPattern.test(value) ? '' : 'Enter a valid email address.'
}

export function passwordLength(value) {
  if (!value) {
    return 'Password is required.'
  }

  return value.length >= 8 ? '' : 'Password must be at least 8 characters.'
}

export function passwordsMatch(value, values) {
  if (!value) {
    return 'Confirm password is required.'
  }

  return value === values.password ? '' : 'Passwords must match.'
}
