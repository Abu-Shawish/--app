import { useState } from 'react'
import Logo_1 from './assets/Logo-clinic-no-background.png'
import Logo_2 from './assets/Logo_2-no-Background-Photoroom.png'
import Email_Icon from './assets/Gmail-Icon-no-Background-Photoroom.png'
import Password_Icon from './assets/Password-Icon-no-background-Photoroom.png'
import Moon_Icon from './assets/moon-Icon-no-background.png'
import './App.css'

// Top Bar Component
function TopBar({ toggleTheme, toggleLang, lang }) {
  return (
    <div className="top-bar">
      <div className="logo">
        <img src={Logo_1} alt="logo" />
      </div>
      <div className="actions">
        <button className="register-btn">
          {lang === "en" ? "Registration" : "التسجيل"}
        </button>
      </div>
    </div>
  )
}

// Left Section Component
function LeftSection() {
  return (
    <div className="login-left">
      <h1 className="brand">
        <img src={Logo_2} alt="tooth" />
      </h1>
    </div>
  )
}

// Reusable InputField Component
function InputField({ icon, type, placeholder, value, onChange, onBlur, error, id, lang }) {
  return (
    <div className="input-wrapper">
      <div className={`input-group ${lang === 'ar' ? 'rtl' : ''}`}>
        <img src={icon} alt="icon" className="input-icon" />
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
        />
      </div>
      {error && <p id={`${id}-err`} className="error">{error}</p>}
    </div>
  )
}

// Right Section Component
function RightSection({ lang }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({ email: false, password: false })

  const validate = () => {
    const newErrors = {}

    if (!email) {
      newErrors.email = lang === 'en' ? 'Email is required' : 'البريد الإلكتروني مطلوب'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = lang === 'en' ? 'Invalid email format' : 'البريد الإلكتروني غير صالح'
    }

    if (!password) {
      newErrors.password = lang === 'en' ? 'Password is required' : 'كلمة المرور مطلوبة'
    } else if (password.length < 6) {
      newErrors.password =
        lang === 'en'
          ? 'Password must be at least 6 characters'
          : 'يجب أن تكون كلمة المرور 6 أحرف على الأقل'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (validate()) {
      console.log('Form submitted ✅', { email, password })
    }
  }

  return (
    <div className={`login-right ${lang === 'ar' ? 'rtl' : ''}`}>
      <div className="login-card">
        <h2>{lang === 'en' ? 'Welcome To SmileyWay' : 'مرحبًا بك في سمايلي واي'}</h2>

        <form onSubmit={handleSubmit}>
          <InputField
            id="email"
            icon={Email_Icon}
            type="email"
            placeholder={lang === 'en' ? 'Email' : 'البريد الإلكتروني'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => {
              setTouched({ ...touched, email: true })
              validate()
            }}
            error={touched.email ? errors.email : ''}
            lang={lang}
          />

          <InputField
            id="password"
            icon={Password_Icon}
            type="password"
            placeholder={lang === 'en' ? 'Password' : 'كلمة المرور'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => {
              setTouched({ ...touched, password: true })
              validate()
            }}
            error={touched.password ? errors.password : ''}
            lang={lang}
          />

          <div className="options">
            <a href="#">{lang === 'en' ? 'Forget password?' : 'نسيت كلمة المرور؟'}</a>
            <a href="#">{lang === 'en' ? 'Don’t have account?' : 'ليس لديك حساب؟'}</a>
          </div>

          <div className={`remember ${lang === 'ar' ? 'rtl-checkbox' : ''}`}>
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">
              {lang === 'en' ? 'Remember Me' : 'تذكرني'}
            </label>
          </div>

          <button type="submit" className="login-btn">
            {lang === 'en' ? 'Login' : 'تسجيل الدخول'}
          </button>
        </form>
      </div>
    </div>
  )
}

// Main Login Box Component
function LoginBox({ lang, toggleTheme, toggleLang }) {
  return (
    <div className="login-box">
      <div className="top-right-buttons">
        <button className="theme-btn" onClick={toggleTheme}>
          <img src={Moon_Icon} alt="theme" className="theme-icon" />
        </button>
        <button className="lang-btn" onClick={toggleLang}>
          {lang === 'en' ? 'AR' : 'EN'}
        </button>
      </div>

      <LeftSection />
      <RightSection lang={lang} />
    </div>
  )
}

// Main Page Component
function LoginPage() {
  const [theme, setTheme] = useState('light')
  const [lang, setLang] = useState('en')

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light')
  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en')

  return (
    <div className={theme}>
      <TopBar toggleTheme={toggleTheme} toggleLang={toggleLang} lang={lang} />
      <div className="main-container">
        <LoginBox lang={lang} toggleTheme={toggleTheme} toggleLang={toggleLang} />
      </div>
    </div>
  )
}

export default LoginPage
 