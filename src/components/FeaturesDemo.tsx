import { Features } from "@/components/ui/features";
import { Brain, BrainCog, Lightbulb } from "lucide-react";

const features = [
  {
    id: 1,
    icon: BrainCog,
    title: "Who are AI Experts?",
    description: "BCA Labs' AI experts are specialized domain mentors, trained to guide you in technology, programming, and academics.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&crop=center",
  },
  {
    id: 2,
    icon: BrainCog,
    title: "Why Choose AI Experts?",
    description: "Get instant, accurate help from experts—whether it's programming or understanding complex concepts. They are trained in their respective professional domains.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop&crop=center",
  },
  {
    id: 3,
    icon: Brain,
    title: "AI-Powered Learning",
    description: "Experience personalized AI-driven learning tailored for BCA, BBA, and other students.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop&crop=center",
  },
];

const FeaturesDemo = () => {
  return (
    <Features 
      primaryColor="sky-500"
      progressGradientLight="bg-gradient-to-r from-sky-400 to-sky-500"
      progressGradientDark="bg-gradient-to-r from-sky-300 to-sky-400" 
      features={features} 
    />
  );
};

export { FeaturesDemo };
