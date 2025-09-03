import { Features } from "@/components/ui/features"
import { Brain, Search, Settings } from "lucide-react"

export default function ProblemSection() {
  // Focus improvement feature characteristics
  const focusFeatures = [
    {
      id: 1,
      icon: Search,
      title: "Discover Issues",
      description: "Through scientific focus tests and screen time analysis, understand your attention patterns and distraction triggers",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&crop=center"
    },
    {
      id: 2,
      icon: Settings,
      title: "Improve Focus",
      description: "Use the Focusaur app, Pomodoro timer, white noise center, and educational resources to develop better focus habits",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop&crop=center"
    },
    {
      id: 3,
      icon: Brain,
      title: "Continuous Optimization",
      description: "Continuously adjust strategies based on data feedback, establish long-term focus improvement systems and personalized solutions",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop&crop=center"
    }
  ]

  return (
    <section className="py-12 sm:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Features 
            features={focusFeatures}
            primaryColor="blue-500"
            progressGradientLight="bg-gradient-to-r from-blue-400 to-blue-600"
            progressGradientDark="bg-gradient-to-r from-blue-300 to-blue-500"
          />
      </div>
    </section>
  )
}
