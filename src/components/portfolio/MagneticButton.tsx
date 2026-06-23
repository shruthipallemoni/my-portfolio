import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ComponentProps, type ReactNode } from "react";

type Variant = "primary" | "ghost";

interface Props extends Omit<ComponentProps<typeof motion.a>, "ref"> {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
}

export function MagneticButton({ children, variant = "ghost", icon, className = "", ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const base = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "text-primary-foreground bg-gradient-primary glow-violet hover:opacity-95"
      : "glass text-foreground hover:bg-card/80";

  return (
    <motion.a
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={`${base} ${styles} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </motion.a>
  );
}
