import { useState } from "react"

function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="ml-2 rounded bg-[#9BD4CB] px-2.5 py-0.5 text-xs font-semibold text-slate-900 hover:brightness-95 transition cursor-pointer"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  )
}

export default CopyCodeButton
