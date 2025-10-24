import * as React from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
}

const buttonVariants = (props?: { variant?: "default" | "outline" | "ghost"; size?: "sm" | "md" | "lg" }) => {
  const baseStyles =
    "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary"

  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
    outline: "border-2 border-primary text-primary hover:bg-primary/10 active:bg-primary/20",
    ghost: "text-primary hover:bg-primary/10 active:bg-primary/20",
  }

  const sizes = {
    sm: "px-2 py-1 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
  }

  const variant = props?.variant || "default"
  const size = props?.size || "md"

  return `${baseStyles} ${variants[variant]} ${sizes[size]}`
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const baseStyles =
      "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary"

    const variants = {
      default: "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
      outline: "border-2 border-primary text-primary hover:bg-primary/10 active:bg-primary/20",
      ghost: "text-primary hover:bg-primary/10 active:bg-primary/20",
    }

    const sizes = {
      sm: "px-2 py-1 text-sm",
      md: "px-4 py-2",
      lg: "px-6 py-3 text-lg",
    }

    return <button ref={ref} className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
  },
)

Button.displayName = "Button"

export { Button, buttonVariants }
