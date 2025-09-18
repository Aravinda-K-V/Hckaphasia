import { Languages } from "lucide-react"

export default function TranslatorLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <Languages className="w-8 h-8 text-primary animate-spin" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Loading Medical Translator</h2>
        <p className="text-muted-foreground">Initializing AI translation services...</p>
      </div>
    </div>
  )
}
