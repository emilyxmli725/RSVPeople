import type { ChangeEvent } from "react"
import { FiSearch } from "react-icons/fi"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface BrandedSearchBarProps {
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  className?: string
  inputClassName?: string
}

export function BrandedSearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className,
  inputClassName,
}: BrandedSearchBarProps) {
  return (
    <div
      className={cn(
        "relative flex w-full items-center rounded-xl",
        "focus-within:ring-2 focus-within:ring-[#ea580c]/40",
        className
      )}
    >
      <span className="pointer-events-none absolute left-3 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center text-[16px] text-slate-400">
        <FiSearch />
      </span>
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={cn(
          "border-none bg-transparent pl-10 shadow-none",
          "focus-visible:border-transparent focus-visible:ring-0",
          inputClassName
        )}
      />
    </div>
  )
}