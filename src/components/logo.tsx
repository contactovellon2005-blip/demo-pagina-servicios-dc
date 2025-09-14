import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={cn("h-auto w-auto", className)}
      fill="currentColor"
    >
      <path d="M168,40H88A56,56,0,0,0,32,96v64a56,56,0,0,0,56,56h80a56,56,0,0,0,56-56V96A56,56,0,0,0,168,40Zm24,120a24,24,0,0,1-24,24H88a24,24,0,0,1-24-24V96a24,24,0,0,1,24-24h80a24,24,0,0,1,24,24Z" opacity="0.2"/>
      <path d="M168,32H88A64.07,64.07,0,0,0,24,96v64a64.07,64.07,0,0,0,64,64h80a64.07,64.07,0,0,0,64-64V96A64.07,64.07,0,0,0,168,32ZM88,184H80V72h8a48,48,0,0,1,0,112Zm80,0H104V72h64a48,48,0,0,1,0,112Z"/>
    </svg>
  );
}
