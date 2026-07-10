import { classNames } from '../../utils/helpers'
import Spinner from './Spinner'

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost'
}

export default function Button({ children, variant = 'primary', loading = false, icon: Icon, className = '', ...props }) {
  return (
    <button className={classNames(VARIANTS[variant], className)} disabled={loading || props.disabled} {...props}>
      {loading ? <Spinner size="sm" className="border-current border-t-transparent" /> : Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  )
}
