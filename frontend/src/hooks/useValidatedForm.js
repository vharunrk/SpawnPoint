import { useMemo, useState } from 'react'

export function useValidatedForm(initialValues, validators) {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const errors = useMemo(() => {
    return Object.entries(validators).reduce((nextErrors, [field, validate]) => {
      const error = validate(values[field], values)

      if (error) {
        nextErrors[field] = error
      }

      return nextErrors
    }, {})
  }, [values, validators])

  const isValid = Object.keys(errors).length === 0

  function setFieldValue(field, value) {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }))
  }

  function setFieldTouched(field) {
    setTouched((currentTouched) => ({
      ...currentTouched,
      [field]: true,
    }))
  }

  function getFieldError(field) {
    return touched[field] || submitted ? errors[field] : ''
  }

  function handleSubmit(onValidSubmit) {
    return (event) => {
      event.preventDefault()
      setSubmitted(true)

      if (isValid) {
        onValidSubmit(values)
      }
    }
  }

  return {
    values,
    errors,
    isValid,
    setFieldValue,
    setFieldTouched,
    getFieldError,
    handleSubmit,
  }
}
