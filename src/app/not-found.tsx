import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-start justify-center gap-4 px-4 py-20">
      <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
        404
      </p>
      <h1 className="font-heading text-4xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">
        That route doesn’t exist on this portfolio. Head back home or browse the
        projects.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link href="/" className={cn(buttonVariants())}>
          Home
        </Link>
        <Link href="/#projects" className={cn(buttonVariants({ variant: "outline" }))}>
          Projects
        </Link>
      </div>
    </div>
  );
}
