import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function FutureSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Card className="mx-auto max-w-2xl text-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-0 shadow-xl">
          <CardHeader className="pb-8">
            <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white">
              通过下一代时间管理提升你的专注力
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 dark:text-gray-300 mt-4">
              从一个应用开始，未来你将感受到更多。
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col items-center gap-6">
              <div className="text-6xl">🚀</div>
              <div className="space-y-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  抢先体验
                </Button>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  保持关注
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
