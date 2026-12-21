import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Brand({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="FITTORA home" className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("grid size-8 place-items-center rounded-[10px] border", inverse ? "border-primary-foreground/30" : "border-foreground/20")}>
        <span className={cn("text-[13px] font-semibold tracking-[-0.12em]", inverse ? "text-primary-foreground" : "text-foreground")}>F/</span>
      </span>
      <span className={cn("text-[17px] font-semibold tracking-[0.24em]", inverse ? "text-primary-foreground" : "text-foreground")}>FITTORA</span>
    </Link>
  );
}

export function StoreMark({ name = "ATELIER NO. 8" }: { name?: string }) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-full border border-current text-xs font-medium">A8</span>
      <span className="text-sm font-medium tracking-[0.24em]">{name}</span>
    </div>
  );
}
