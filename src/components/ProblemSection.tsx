import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ProblemSection() {
  const problems = [
    {
      icon: "📱",
      title: "学习分心",
      description: "打开书本不到10分钟就开始看手机"
    },
    {
      icon: "⏰", 
      title: "工作效率低",
      description: "坐在电脑前，但任务因拖延而未完成"
    },
    {
      icon: "🌙",
      title: "休息和睡眠质量差", 
      description: "夜间刷手机导致睡眠不足，影响第二天表现"
    }
  ]

  const solutions = [
    {
      step: "第一步",
      icon: "🔍",
      title: "发现问题",
      description: "通过科学的专注力测试和屏幕时间分析，了解你的注意力模式"
    },
    {
      step: "第二步", 
      icon: "🛠️",
      title: "改善专注",
      description: "利用 Focusaur 应用、番茄钟计时器、白噪音中心和教育资源，培养更好的专注习惯"
    }
  ]

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Problem identification */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            为什么保持专注如此困难？
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            无论你是在学习、工作还是试图放松，缺乏专注力和持续分心都是常见的困扰。
          </p>
        </div>

        {/* Statistics */}
        <div className="mx-auto mt-16 max-w-2xl text-center">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-blue-600">8秒</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">成年人平均分心间隔</div>
              <div className="text-xs text-gray-500">(微软研究)</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold text-purple-600">70%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">员工承认无法持续专注</div>
              <div className="text-xs text-gray-500">(美国心理学会)</div>
            </div>
          </div>
        </div>

        {/* Problem scenarios */}
        <div className="mx-auto mt-16 max-w-2xl lg:max-w-none">
          <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-12">
            典型的注意力缺失场景
          </h3>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {problems.map((problem, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="text-4xl mb-4">{problem.icon}</div>
                  <CardTitle className="text-xl">{problem.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {problem.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Solution approach */}
        <div className="mx-auto mt-24 max-w-2xl lg:max-w-none">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Focusaur 的方法：先发现，再改善
            </h3>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              我们在 Focusaur 的使命很简单：帮助你了解专注力挑战，并逐步引导你实现持久改善。
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {solutions.map((solution, index) => (
              <Card key={index} className="relative">
                <CardHeader>
                  <Badge variant="outline" className="w-fit mb-4">
                    {solution.step}
                  </Badge>
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{solution.icon}</div>
                    <CardTitle className="text-xl">{solution.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {solution.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
