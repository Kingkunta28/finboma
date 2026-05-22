import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { useLogin, useRegister } from '../../hooks/useAuth'

function AuthShell({ title, subtitle, children, linkText, linkTo }) {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 p-4">
      <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-md">
        <Card>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="mb-5 text-sm text-slate-300">{subtitle}</p>
          {children}
          <Link className="mt-4 block text-sm text-cyan-300" to={linkTo}>{linkText}</Link>
        </Card>
      </motion.div>
    </div>
  )
}

export function Login() {
  const navigate = useNavigate()
  const login = useLogin()
  const [show, setShow] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Email and password are required.')
      return
    }
    try {
      await login.mutateAsync({ email, password })
      toast.success('Login successful.')
      navigate('/app')
    } catch (err) {
      const message = err?.response?.data?.detail || 'Unable to sign in. Please check your credentials.'
      setError(message)
      toast.error(message)
    }
  }

  return <AuthShell title="Welcome back" subtitle="Sign in to FinBoma" linkText="Create account" linkTo="/register"><form className="space-y-3" onSubmit={submit}><Input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /><div className="relative"><Input placeholder="Password" type={show?'text':'password'} value={password} onChange={(e) => setPassword(e.target.value)} /><button type="button" className="absolute right-2 top-2" onClick={() => setShow(!show)}>{show ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div>{error ? <p className="text-sm text-rose-300">{error}</p> : null}<Button className="w-full" type="submit" disabled={login.isPending}>{login.isPending ? 'Signing in...' : 'Login'}</Button><Link to="/forgot-password" className="text-xs text-slate-300">Forgot password?</Link><div className="grid grid-cols-2 gap-2"><Button variant="ghost" type="button">Google</Button><Button variant="ghost" type="button">Microsoft</Button></div></form></AuthShell>
}

export function Register() {
  const navigate = useNavigate()
  const register = useRegister()
  const [form, setForm] = useState({ full_name: '', email: '', company: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!form.full_name || !form.email || !form.company || !form.password) {
      setError('All fields are required.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    try {
      await register.mutateAsync({
        full_name: form.full_name,
        email: form.email,
        company: form.company,
        password: form.password,
      })
      toast.success('Registration successful. Please login.')
      navigate('/login')
    } catch (err) {
      const apiError = err?.response?.data
      const message = typeof apiError === 'string'
        ? apiError
        : apiError?.detail || Object.values(apiError || {})?.flat?.()?.[0] || 'Registration failed.'
      setError(message)
      toast.error(message)
    }
  }

  return <AuthShell title="Create account" subtitle="Start your fintech workspace" linkText="Already have an account? Login" linkTo="/login"><form className="space-y-3" onSubmit={submit}><Input placeholder="Full name" value={form.full_name} onChange={(e) => setField('full_name', e.target.value)} /><Input placeholder="Email" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} /><Input placeholder="Company" value={form.company} onChange={(e) => setField('company', e.target.value)} /><Input placeholder="Password" type="password" value={form.password} onChange={(e) => setField('password', e.target.value)} /><Input placeholder="Confirm password" type="password" value={form.confirmPassword} onChange={(e) => setField('confirmPassword', e.target.value)} />{error ? <p className="text-sm text-rose-300">{error}</p> : null}<Button className="w-full" type="submit" disabled={register.isPending}>{register.isPending ? 'Creating account...' : 'Register'}</Button></form></AuthShell>
}

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (!email) {
      toast.error('Email is required.')
      return
    }
    toast.success('Reset link sent (demo flow).')
  }
  return <AuthShell title="Reset password" subtitle="We will send a secure reset link" linkText="Back to login" linkTo="/login"><form className="space-y-3" onSubmit={submit}><Input placeholder="Work email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /><Button className="w-full" type="submit">Send reset link</Button></form></AuthShell>
}

export function VerifyOtp() {
  const navigate = useNavigate()
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const submit = (event) => {
    event.preventDefault()
    const code = digits.join('')
    if (code.length !== 6) {
      toast.error('Please enter all 6 digits.')
      return
    }
    toast.success('Verification successful.')
    navigate('/login')
  }
  return <AuthShell title="OTP verification" subtitle="Enter the 6-digit code" linkText="Resend code" linkTo="#"><form onSubmit={submit}><div className="grid grid-cols-6 gap-2">{digits.map((digit, i)=><Input key={i} maxLength={1} value={digit} onChange={(e) => setDigits((prev) => prev.map((d, idx) => idx === i ? e.target.value.replace(/[^0-9]/g, '').slice(-1) : d))} />)}</div><Button className="mt-4 w-full" type="submit">Verify</Button></form></AuthShell>
}
