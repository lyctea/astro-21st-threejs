import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* App icon placeholder */}
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg">
            <svg className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            </svg>
          </div>
          
          <Badge variant="secondary" className="mb-6">
            智能规划器 • 口袋啦啦队
          </Badge>
          
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
            Focusaur - 习惯你的方式，
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              掌控你的生活
            </span>
          </h1>
          
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            从规划每一天到建立持久习惯，帮助你成为更好的自己。
          </p>
          
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              下载应用
            </Button>
            <Button variant="outline" size="lg">
              了解更多
            </Button>
          </div>
          
          {/* Social links */}
          <div className="mt-8 flex items-center justify-center gap-x-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">关注我们</span>
            <Button variant="ghost" size="sm">
              Discord
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
