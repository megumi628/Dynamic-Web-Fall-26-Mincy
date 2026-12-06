import cx from 'classnames'
import {twMerge} from 'tailwind-merge'

/* ==========================================================================
   HOMEWORK 7: two short questions

   Q: What does `any` do, and why is one `any` worse than it looks?
   A: `any` switches type checking off for that value: you can call
      anything on it, pass it anywhere, and TypeScript says nothing. It is
      worse than it looks because it spreads. Anything you read off an
      `any` is also `any`, anything you assign it to quietly accepts it,
      so one `any` at the edge of a file turns into unchecked values all
      the way through it, and none of them are marked as such.

   Q: Button is fully typed. A component that fetches user data from a
      server is also fully typed. Is TypeScript protecting them equally?
   A: No. Every value Button gets is written in our own code, so the
      compiler can actually check it. The server's data only arrives at
      runtime, and types are erased before then, so `as User` or a typed
      `response.data` is a promise we make about the JSON, not a check of
      it. If the server sends something else, TypeScript never sees it and
      the bug shows up at runtime anyway, unless we validate the data
      ourselves when it comes in.

   HOMEWORK 8 check: `npm run build` passes (tsc --noEmit first). Searching
   src/ for `any` finds it only inside comments (these answers, and
   "any string"/"any of the five" in prose), never as a type, so there is
   nothing to remove. No .jsx or .js files are left in src/.
   ========================================================================== */

// At least three values. Same move as Button's Variant: one prop, one of
// these strings, so two colours at once is impossible to write.
type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

type BadgeSize = 'sm' | 'md' | 'lg'

/* ==========================================================================
   HOMEWORK 6: icon and iconLabel

   Why two optional props cannot express the rule:
   `icon?: ReactNode` and `iconLabel?: string` are checked separately.
   Each `?` only says "this one may be missing", and nothing in that shape
   connects the two, so { icon } on its own satisfies both annotations
   just as well as { icon, iconLabel } does. The rule is about the
   COMBINATION of props, and the only way to say "these go together" is to
   describe the combinations that are allowed, not each prop alone.

   What I did: a union of two shapes.
     - either an icon AND a required string iconLabel,
     - or no icon at all, where `icon?: never` means "you may not pass
       this" (never is the type no value has, so the only legal thing is
       leaving it off).
   TypeScript then checks the props against each shape. An icon without a
   label matches neither: not the first (iconLabel is missing) and not the
   second (icon must not be there), so it is an error. This is called a
   discriminated union; the presence of `icon` is what tells the two
   branches apart.
   ========================================================================== */
type IconProps =
  | {icon: React.ReactNode; iconLabel: string}
  | {icon?: never; iconLabel?: never}

// This has to be a `type`, not an `interface`, because an interface cannot
// extend a union. The & joins the pieces into one props object.
//
// Omit<..., 'children'> takes the span's own children (which are optional)
// out, so ours (required) is the only one.
type BadgeProps = Omit<React.ComponentPropsWithoutRef<'span'>, 'children'> & {
  // no question mark: an empty badge is a bug
  children: React.ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
} & IconProps

const Badge = (props: BadgeProps) => {
  const {
    children,
    variant = 'neutral',
    size = 'md',
    icon,
    iconLabel,
    className,
    // onClick, title, id, aria-*, everything else a <span> accepts
    ...otherProps
  } = props

  const classes = twMerge(
    cx(
      'inline-flex items-center gap-1 rounded-full border font-medium',
      {
        'bg-gray-100 border-gray-300 text-gray-800': variant === 'neutral',
        'bg-blue-100 border-blue-300 text-blue-800': variant === 'info',
        'bg-green-100 border-green-300 text-green-800': variant === 'success',
        'bg-orange-100 border-orange-300 text-orange-800':
          variant === 'warning',
        'bg-red-100 border-red-300 text-red-800': variant === 'danger',

        'px-2 py-0.5 text-xs': size === 'sm',
        'px-3 py-1 text-sm': size === 'md',
        'px-4 py-1.5 text-base': size === 'lg',
      },
      // last, so twMerge lets the caller's classes win
      className
    )
  )

  return (
    <span {...otherProps} className={classes}>
      {icon && (
        <span role="img" aria-label={iconLabel}>
          {icon}
        </span>
      )}
      {children}
    </span>
  )
}

export default Badge
