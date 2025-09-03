import { Component } from "@/components/ui/blog-posts";

export default function BlogPostsDemo() {
  return (
    <Component
        title="Master Your Habits with Expert Insights"
        description="Discover proven strategies and inspiring stories from our community of habit builders and productivity experts"
        backgroundLabel="HABITS"
        backgroundPosition="left"
        posts={[
        {
          id: 1,
          title: "The Science Behind Building Lasting Habits",
          category: "Habit Formation",
          imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&crop=entropy&auto=format",
          href: "#",
          views: 3420,
          readTime: 7,
          rating: 5
        },
        {
          id: 2,
          title: "Morning Routines That Transform Your Day",
          category: "Productivity",
          imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=entropy&auto=format",
          href: "#",
          views: 2890,
          readTime: 5,
          rating: 5
        },
        {
          id: 3,
          title: "Breaking Bad Habits: A Step-by-Step Guide",
          category: "Self Improvement",
          imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop&crop=entropy&auto=format",
          href: "#",
          views: 1967,
          readTime: 8,
          rating: 4
        }
      ]}
        className="mb-16"
        onPostClick={(post) => {
          console.log('Clicked post:', post);
          // Navigate to blog post or open in modal
        }}
      />
  )
}
