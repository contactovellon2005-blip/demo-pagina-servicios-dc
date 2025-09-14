import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="https://i.imgur.com/gC5PSfD.png"
      alt="Logo de SERVICIOS INDUSTRIALES DC"
      width={40}
      height={40}
      className={cn("h-auto w-auto", className)}
    />
  );
}
