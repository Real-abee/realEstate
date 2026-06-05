export const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const base = "px-6 py-3 rounded-full font-semibold transition-all duration-200 inline-flex items-center gap-2";
  const variants = {
    primary: "bg-[rgb(var(--color-primary))] text-white hover:bg-[rgb(var(--color-primary))]/90 shadow-md hover:shadow-lg",
    outline: "border-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary))] hover:text-white",
    ghost: "text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary))]/10",
  };
  return <button className={`${base} ${variants[variant]} ${className}`} {...props}>{children}</button>;
};