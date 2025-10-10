// components/ui/skeleton.tsx

import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        // Cor de fundo base do skeleton
        "bg-muted",
        // Contentor para o efeito de brilho
        "relative overflow-hidden",
        // O elemento do brilho (shimmer)
        "after:absolute after:inset-0 after:transform after:translate-x-[-100%]",
        // Aplica a nossa animação personalizada definida no tailwind.config.ts
        "after:animate-shimmer",
        // Aparência do brilho
        "after:bg-gradient-to-r after:from-transparent after:via-white/30 after:to-transparent",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
