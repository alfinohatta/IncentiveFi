import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M2 7L12 12M12 12L22 7M12 12V22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
            d="M7 9.5L17 4.5"
            stroke="hsl(var(--accent))"
            strokeWidth="1.5"
        />
      </svg>
      <span className="text-xl font-bold tracking-tight">IncentiveFi</span>
    </div>
  );
};

export default Logo;
