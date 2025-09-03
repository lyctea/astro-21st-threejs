import { Book, Sunset, Trees, Zap, Target, Calendar, BarChart3 } from "lucide-react";

import { Navbar1 } from "@/components/blocks/shadcnblocks-com-navbar1"

const demoData = {
  logo: {
    url: "/",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=32&h=32&fit=crop&crop=center",
    alt: "Focusaur Logo",
    title: "Focusaur",
  },
  menu: [
    {
      title: "Home",
      url: "/",
    },
    {
      title: "Features",
      url: "#",
      items: [
        {
          title: "Habit Tracking",
          description: "Build and maintain good daily habits",
          icon: <Target className="size-5 shrink-0" />,
          url: "/features/habits",
        },
        {
          title: "Schedule Planning",
          description: "Intelligently plan your every day",
          icon: <Calendar className="size-5 shrink-0" />,
          url: "/features/planning",
        },
        {
          title: "Progress Analytics",
          description: "Visualize your growth trajectory",
          icon: <BarChart3 className="size-5 shrink-0" />,
          url: "/features/analytics",
        },
        {
          title: "Personal Assistant",
          description: "AI-powered personalized recommendations",
          icon: <Zap className="size-5 shrink-0" />,
          url: "/features/assistant",
        },
      ],
    },
    {
      title: "Resources",
      url: "#",
      items: [
        {
          title: "Help Center",
          description: "Get user guides and frequently asked questions",
          icon: <Zap className="size-5 shrink-0" />,
          url: "/help",
        },
        {
          title: "Contact Us",
          description: "Have questions? We're here to help anytime",
          icon: <Sunset className="size-5 shrink-0" />,
          url: "/contact",
        },
        {
          title: "Blog",
          description: "Latest product updates and usage tips",
          icon: <Book className="size-5 shrink-0" />,
          url: "/blog",
        },
        {
          title: "Community",
          description: "Join our user community",
          icon: <Trees className="size-5 shrink-0" />,
          url: "/community",
        },
      ],
    },
    {
      title: "Pricing",
      url: "/pricing",
    },
    {
      title: "Blog",
      url: "/blog",
    },
  ],
  mobileExtraLinks: [
    { name: "About Us", url: "/about" },
    { name: "Contact Us", url: "/contact" },
    { name: "Privacy Policy", url: "/privacy" },
    { name: "Terms of Service", url: "/terms" },
  ],
  auth: {
    login: { text: "Login", url: "/login" },
    signup: { text: "Sign Up", url: "/signup" },
  },
};

function Navbar1Demo() {
  return <Navbar1 {...demoData} />;
}

export { Navbar1Demo };
