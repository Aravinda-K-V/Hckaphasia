"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/hooks/use-language"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Activity, Users, Star, Stethoscope, Brain, Pill, Play, Languages, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

const navigationItems = [
  { key: "home", href: "/", icon: Activity },
  { key: "about", href: "/about", icon: Users },
  { key: "reviews", href: "/reviews", icon: Star },
  { key: "doctors", href: "/doctors", icon: Stethoscope },
  { key: "emergency", href: "/emergency", icon: AlertTriangle },
  { key: "SymptomChecker", href: "/symptom-checker", icon: Brain },
  { key: "PrescriptionGenerator", href: "/prescription-generator", icon: Pill },
  { key: "healthEducation", href: "/health-education", icon: Play },
  { key: "translator", href: "/translator", icon: Languages },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useLanguage()

  return (
    <nav className="bg-card/80 border-b border-border sticky top-0 z-50 backdrop-blur-md slide-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 hover-scale">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center glow-effect">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground gradient-text">MediCore</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item, index) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover-slide",
                    pathname === item.href
                      ? "text-primary bg-primary/10 glow-effect"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
                    item.key === "emergency" && "text-red-400 hover:text-red-300 hover:bg-red-500/10",
                    `slide-in-right stagger-${Math.min(index + 1, 9)}`, // Updated stagger count for emergency item
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t(item.key as any)}</span>
                </Link>
              )
            })}
          </div>

          <div className="hidden md:flex items-center space-x-4 slide-in-left">
            <LanguageSwitcher />
            <Button variant="outline" asChild className="hover-glow bg-transparent">
              <Link href="/login">{t("login")}</Link>
            </Button>
            <Button asChild className="glow-effect btn-futuristic">
              <Link href="/register">{t("register")}</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-2">
            <LanguageSwitcher />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover-scale">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-card/95 backdrop-blur-md">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigationItems.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 hover-slide",
                          pathname === item.href
                            ? "text-primary bg-primary/10 glow-effect"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
                          item.key === "emergency" && "text-red-400 hover:text-red-300 hover:bg-red-500/10",
                          `slide-in-right stagger-${Math.min(index + 1, 9)}`, // Updated stagger count for emergency item
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{t(item.key as any)}</span>
                      </Link>
                    )
                  })}
                  <div className="pt-4 border-t border-border space-y-2">
                    <Button variant="outline" className="w-full bg-transparent hover-glow" asChild>
                      <Link href="/login">{t("login")}</Link>
                    </Button>
                    <Button className="w-full glow-effect btn-futuristic" asChild>
                      <Link href="/register">{t("register")}</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
