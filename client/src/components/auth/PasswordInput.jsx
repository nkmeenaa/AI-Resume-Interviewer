import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import Input from '../ui/Input'

const PasswordInput = ({
  label = 'Password',
  name = 'password',
  value,
  onChange,
  placeholder = '••••••••',
  error,
  required = false,
  autoComplete = 'current-password',
  wrapperClassName = 'mb-5',
  helperText,
}) => {
  const [visible, setVisible] = useState(false)

  return (
    <div className={wrapperClassName}>
      <Input
        label={label}
        type={visible ? 'text' : 'password'}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={error}
        required={required}
        autoComplete={autoComplete}
        wrapperClassName="mb-0"
        icon={<Lock size={16} />}
        rightElement={
          <button
            type="button"
            onClick={() => setVisible(prev => !prev)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        }
      />
      {helperText && !error && <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>}
    </div>
  )
}

export default PasswordInput
