import { Separator } from "@/components/ui/separator"

function Footer() {
  return (
    <footer className="bg-[#6154A0] text-white">

      <Separator className="bg-white/20" />

      <p className="px-6 py-4 text-center text-sm text-white/70">
        Emily Li | Ian Ma | Evelyn Yu | Aurelia Le Hegaret
      </p>
    </footer>
  )
}

export default Footer