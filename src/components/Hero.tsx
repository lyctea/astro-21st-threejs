"use client"

import React from "react"
import { motion } from "framer-motion"
import { Download, Play, Star, Users, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroProps {
  title?: string
  subtitle?: string
  description?: string
  appName?: string
  rating?: number
  downloads?: string
  features?: string[]
  productImage?: string
  downloadLinks?: {
    ios?: string
    android?: string
    web?: string
  }
}

export default function Hero({
  title = "Focusaur - Habits Your Way, Master Your Life",
  subtitle = "Focusaur App: Your Smart Planner, Your Pocket Cheerleader",
  description = "From planning each day to building lasting habits, helping you become a better version of yourself.",
  appName = "Focusaur",
  rating = 4.9,
  downloads = "100K+",
  features = ["Smart Planning", "Habit Building", "Caring Companion"],
  productImage = "https://www.focusaur.com/cdn/shop/files/focusaur_phone_v6.png?v=1755743373&width=1994",
  downloadLinks = {
    ios: "#",
    android: "/gallery",
    web: "#"
  }
}: HeroProps) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Star className="w-4 h-4 fill-current" />
              {rating} Rating • {downloads} Downloads
            </motion.div>

            {/* Title */}
            <div className="space-y-4">
              <motion.h1 
                className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {title}
              </motion.h1>
              <motion.h2 
                className="text-xl md:text-2xl text-muted-foreground font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {subtitle}
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {description}
            </motion.p>

            {/* Features */}
            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg">
                  {index === 0 && <Shield className="w-4 h-4 text-green-500" />}
                  {index === 1 && <Zap className="w-4 h-4 text-yellow-500" />}
                  {index === 2 && <Users className="w-4 h-4 text-blue-500" />}
                  <span className="text-sm font-medium">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* Download Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <a href={downloadLinks.ios}>
                  <Download className="w-5 h-5 mr-2" />
                  Download App
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6" asChild>
                <a href={downloadLinks.android}>
                  <Download className="w-5 h-5 mr-2" />
                  Learn More
                </a>
              </Button>
            </motion.div>

            {/* Try Web Version */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Button variant="ghost" className="text-primary hover:text-primary/80" asChild>
                <a href={downloadLinks.web} className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Try Web Version
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Product Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-3xl scale-105" />
              
              {/* Product Image Container */}
              <motion.div 
                className="relative bg-gradient-to-br from-background to-muted rounded-3xl p-8 shadow-2xl border"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="aspect-[4/5] relative overflow-hidden rounded-2xl">
                  <img
                    src={productImage}
                    alt={appName}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay with App Info */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">{appName}</h3>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-current text-yellow-400" />
                        <span>{rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        <span>{downloads}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-3 rounded-full shadow-lg"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Zap className="w-6 h-6" />
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-green-500 text-white p-3 rounded-full shadow-lg"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <Shield className="w-6 h-6" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
