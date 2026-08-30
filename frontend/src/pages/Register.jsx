import { Link, useNavigate } from 'react-router-dom'
import FormCard from '../components/common/FormCard.jsx'
import FormField from '../components/common/FormField.jsx'
import SubmitButton from '../components/common/SubmitButton.jsx'
import { useValidatedForm } from '../hooks/useValidatedForm.js'
import { routes } from '../utils/routes.js'
import { passwordLength, passwordsMatch, requiredField, validEmail } from '../utils/validators.js'
import { registerUser } from '../api/authApi.js'

const registerValidators = {
  fullName: requiredField('Full name'),
  email: validEmail,
  password: passwordLength,
  confirmPassword: passwordsMatch,
}

function Register() {
  const navigate = useNavigate()
  const form = useValidatedForm(
    {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    registerValidators,
  )

  async function handleValidSubmit() {
    try {
      const response = await registerUser({
        fullName: form.values.fullName,
        email: form.values.email,
        password: form.values.password,
      })

      console.log(response)

      navigate(routes.login)
    } catch (error) {
      console.error(error)

      alert(
        error.response?.data?.message ||
        'Unable to create account.'
      )
    }
  }

  return (
    <FormCard
      eyebrow="Start your workspace"
      title="Create account"
      description="Set up a professional career command center for resumes, job tracking, and future AI support."
      footer={
        <>
          Already have an account?{' '}
          <Link className="font-semibold text-[#2f7a66]" to={routes.login}>
            Login
          </Link>
        </>
      }
    >
      <form className="mt-8 space-y-5" onSubmit={form.handleSubmit(handleValidSubmit)} noValidate>
        <FormField
          id="fullName"
          label="Full name"
          value={form.values.fullName}
          error={form.getFieldError('fullName')}
          placeholder="Alex Morgan"
          autoComplete="name"
          onChange={(value) => form.setFieldValue('fullName', value)}
          onBlur={() => form.setFieldTouched('fullName')}
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          value={form.values.email}
          error={form.getFieldError('email')}
          placeholder="you@example.com"
          autoComplete="email"
          onChange={(value) => form.setFieldValue('email', value)}
          onBlur={() => form.setFieldTouched('email')}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          value={form.values.password}
          error={form.getFieldError('password')}
          placeholder="Create a password"
          autoComplete="new-password"
          onChange={(value) => form.setFieldValue('password', value)}
          onBlur={() => form.setFieldTouched('password')}
        />
        <FormField
          id="confirmPassword"
          label="Confirm password"
          type="password"
          value={form.values.confirmPassword}
          error={form.getFieldError('confirmPassword')}
          placeholder="Confirm your password"
          autoComplete="new-password"
          onChange={(value) => form.setFieldValue('confirmPassword', value)}
          onBlur={() => form.setFieldTouched('confirmPassword')}
        />
        <SubmitButton disabled={!form.isValid}>Register</SubmitButton>
      </form>
    </FormCard>
  )
}

export default Register
