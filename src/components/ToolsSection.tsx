import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function ToolsSection() {
  const focusTests = [
    {
      title: "注意力持续时间测试",
      description: "评估你的专注能力",
      icon: "🧠",
      action: "开始测试"
    },
    {
      title: "屏幕时间检查器", 
      description: "分析你的手机使用习惯",
      icon: "📊",
      action: "开始测试"
    }
  ]

  const tools = [
    {
      title: "白噪音中心",
      description: "提供专注环境的音频资源",
      icon: "🎵",
      action: "立即尝试"
    },
    {
      title: "番茄钟计时器",
      description: "帮助你进行时间管理", 
      icon: "🍅",
      action: "立即尝试"
    },
    {
      title: "Focusaur 应用",
      description: "核心产品，集成多种专注力管理工具",
      icon: "📱",
      action: "立即下载"
    },
    {
      title: "专注游戏",
      description: "通过游戏训练提升专注力",
      icon: "🎮", 
      action: "开始游戏"
    }
  ]

  return (
    <section className="py-24 sm:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            发现你的专注力，建立更好的习惯
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            检查你的专注力。追踪你的时间。保持专注。屏蔽干扰。
          </p>
        </div>

        {/* Focus Tests */}
        <div className="mx-auto mt-16 max-w-2xl lg:max-w-none">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="text-sm">
              专注力测试
            </Badge>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {focusTests.map((test, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{test.icon}</div>
                  <CardTitle className="text-xl">{test.title}</CardTitle>
                  <CardDescription className="text-base">
                    {test.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button className="w-full">
                    {test.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tools & Solutions */}
        <div className="mx-auto mt-24 max-w-2xl lg:max-w-none">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="text-sm">
              工具与解决方案
            </Badge>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-4">
            {tools.map((tool, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{tool.icon}</div>
                  <CardTitle className="text-lg">{tool.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Button variant="outline" className="w-full">
                    {tool.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
