import { Button } from "@/components/ui/button"

export default function Navigation() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-14 items-center">
        <div className="mr-4 flex">
          <a className="mr-6 flex items-center space-x-2" href="/">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-bold">
              F
            </div>
            <span className="font-bold">Focusaur</span>
          </a>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <a className="transition-colors hover:text-foreground/80 text-foreground" href="/">
              Home
            </a>
            <div className="relative group">
              <button className="transition-colors hover:text-foreground/80 text-foreground/60">
                Explore
              </button>
            </div>
            <div className="relative group">
              <button className="transition-colors hover:text-foreground/80 text-foreground/60">
                Focus Tools
              </button>
            </div>
            <a className="transition-colors hover:text-foreground/80 text-foreground/60" href="/about">
              About Us
            </a>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <Button variant="outline" size="sm">
            Start Test
          </Button>
        </div>
      </div>
    </header>
  )
}
