import Link from "next/link";
import { Zap } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Zap className="h-7 w-7 text-accent" />
      <span className="font-headline text-2xl font-bold text-primary">FlashFetch</span>
    </Link>
  );
}
