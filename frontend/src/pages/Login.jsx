import { Link, useNavigate } from 'react-router-dom'
import FormCard from '../components/common/FormCard.jsx'
import FormField from '../components/common/FormField.jsx'
import SubmitButton from '../components/common/SubmitButton.jsx'
import { useValidatedForm } from '../hooks/useValidatedForm.js'
import { routes } from '../utils/routes.js'
import { passwordLength, validEmail } from '../utils/validators.js'
import { loginUser } from '../api/authApi.js'
import { useAuth } from '../context/AuthContext.jsx'


const loginValidators = {
  email: validEmail,
  password: passwordLength,
}

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const form = useValidatedForm(
    {
      email: '',
      password: '',
      rememberMe: false,
    },
    loginValidators,
  )

  async function handleValidSubmit() {
    try {
      const response = await loginUser({
        email: form.values.email,
        password: form.values.password,
      })

      localStorage.setItem('token', response.token)

      login(response.user)

      console.log('LOGIN USER:', response.user)
      console.log('AUTH LOGIN COMPLETE')

      navigate(routes.dashboard)
    } catch (error) {
      console.error(error)

      alert(
        error.response?.data?.message ||
        'Login failed.',
      )
    }
  }


  return (
    <FormCard
      eyebrow="Secure access"
      title="Welcome back"
      description="Sign in to continue managing resumes, applications, and career planning from SpawnPoint."
      footer={
        <>
          New here?{' '}
          <Link className="font-semibold text-[#2f7a66]" to={routes.register}>
            Create an account
          </Link>
        </>
      }
    >
      <form className="mt-8 space-y-5" onSubmit={form.handleSubmit(handleValidSubmit)} noValidate>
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
          placeholder="Enter your password"
          autoComplete="current-password"
          onChange={(value) => form.setFieldValue('password', value)}
          onBlur={() => form.setFieldTouched('password')}
        />
        <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <label className="inline-flex items-center gap-2 text-[#53615b]">
            <input
              type="checkbox"
              checked={form.values.rememberMe}
              onChange={(event) => form.setFieldValue('rememberMe', event.target.checked)}
              className="h-4 w-4 rounded border-[#cfdad3] accent-[#2f7a66]"
            />
            Remember me
          </label>
          <Link className="font-semibold text-[#2f7a66]" to={routes.login}>
            Forgot password?
          </Link>
        </div>
        <SubmitButton disabled={!form.isValid}>Login</SubmitButton>
      </form>
    </FormCard>
  )
}

export default Login
