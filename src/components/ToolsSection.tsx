import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function ToolsSection() {
  const focusTests = [
    {
      title: "Attention Span Test",
      description: "Assess your focus ability",
      icon: "🧠",
      action: "Start Test"
    },
    {
      title: "Screen Time Checker", 
      description: "Analyze your phone usage habits",
      icon: "📊",
      action: "Start Test"
    }
  ]

  const tools = [
    {
      title: "White Noise Center",
      description: "Audio resources for focused environments",
      icon: "🎵",
      action: "Try Now"
    },
    {
      title: "Pomodoro Timer",
      description: "Help you with time management", 
      icon: "🍅",
      action: "Try Now"
    },
    {
      title: "Focusaur App",
      description: "Core product integrating multiple focus management tools",
      icon: "📱",
      action: "Download Now"
    },
    {
      title: "Focus Games",
      description: "Improve focus through game training",
      icon: "🎮", 
      action: "Start Game"
    }
  ]

  return (
    <section className="py-24 sm:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Discover Your Focus, Build Better Habits
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Check your focus. Track your time. Stay focused. Block distractions.
          </p>
        </div>

        {/* Focus Tests */}
        <div className="mx-auto mt-16 max-w-2xl lg:max-w-none">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="text-sm">
              Focus Tests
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
              Tools & Solutions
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
