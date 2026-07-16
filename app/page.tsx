"use client";

import { motion } from "framer-motion";
import { Download, MessageSquare, Video, GalleryVerticalEnd, UserCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Real-time Private Messaging",
    description: "Connect with friends seamlessly in secure, fluid chat interfaces.",
    icon: MessageSquare,
  },
  {
    title: "Immersive Reels & Video Feed",
    description: "Swipe through an endless, full-screen video feed.",
    icon: Video,
  },
  {
    title: "Interactive Story Gallery",
    description: "Share the moments that matter with ephemeral stories.",
    icon: GalleryVerticalEnd,
  },
  {
    title: "Dynamic Social Profiles",
    description: "Curate your digital presence and personalized home feeds.",
    icon: UserCircle,
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center">
        {/* Hero Section */}
        <section className="text-center w-full max-w-4xl flex flex-col items-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Welcome to <span className="text-primary">Sadeem</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-primary/80 mb-10 max-w-2xl"
          >
            Experience the next generation of social networking. Immersive, private, and seamlessly designed for your mobile life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="https://phmspsawyqvsezisldqy.supabase.co/storage/v1/object/public/releases/app-debug%20(10).apk"
              className="inline-flex items-center gap-2 bg-primary text-secondary px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105 active:scale-95"
            >
              <Download className="w-6 h-6" />
              Download APK
            </Link>
          </motion.div>
        </section>

        {/* App Mockup Showcase */}
        <section className="w-full flex justify-center mb-32">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full max-w-[300px] aspect-[1/2] rounded-[2.5rem] bg-black/60 backdrop-blur-xl border-4 border-secondary/50 shadow-2xl overflow-hidden flex items-center justify-center"
          >
            <Image
              src="https://phmspsawyqvsezisldqy.supabase.co/storage/v1/object/public/images/Screenshot_2026-07-16-18-35-08-663_com.zain.sadeem-edit.jpg"
              alt="Sadeem App Mockup"
              width={300}
              height={600}
              className="object-cover w-full h-full"
            />
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="w-full mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black/60 backdrop-blur-xl rounded-2xl p-8 border border-white/5 transition-transform hover:scale-105 active:scale-95"
              >
                <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-primary/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* App Showcase */}
        <section className="w-full overflow-hidden flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Beautifully Crafted
            </h2>
            <p className="text-primary/70 text-lg max-w-2xl mx-auto">
              Every pixel designed with intent to give you the most fluid, immersive experience possible.
            </p>
          </motion.div>

          <div className="relative w-full max-w-[100vw] left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden flex pb-12">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex gap-8 px-4"
            >
              {/* Double the images for seamless loop */}
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-8">
                  <div className="relative w-[250px] md:w-[300px] aspect-[1/2] rounded-[2rem] border-[3px] border-secondary/30 shadow-2xl overflow-hidden flex-shrink-0 bg-black">
                    <Image
                      src="https://phmspsawyqvsezisldqy.supabase.co/storage/v1/object/public/images/Screenshot_2026-07-16-18-35-08-663_com.zain.sadeem-edit.jpg"
                      alt="Sadeem Screen 1"
                      width={300}
                      height={600}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="relative w-[250px] md:w-[300px] aspect-[1/2] rounded-[2rem] border-[3px] border-secondary/30 shadow-2xl overflow-hidden flex-shrink-0 bg-black">
                    <Image
                      src="https://phmspsawyqvsezisldqy.supabase.co/storage/v1/object/public/images/Screenshot_2026-07-16-18-35-36-575_com.zain.sadeem-edit.jpg"
                      alt="Sadeem Screen 2"
                      width={300}
                      height={600}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="relative w-[250px] md:w-[300px] aspect-[1/2] rounded-[2rem] border-[3px] border-secondary/30 shadow-2xl overflow-hidden flex-shrink-0 bg-black">
                    <Image
                      src="https://phmspsawyqvsezisldqy.supabase.co/storage/v1/object/public/images/Screenshot_2026-07-16-18-35-51-737_com.zain.sadeem.jpg"
                      alt="Sadeem Screen 3"
                      width={300}
                      height={600}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="relative w-[250px] md:w-[300px] aspect-[1/2] rounded-[2rem] border-[3px] border-secondary/30 shadow-2xl overflow-hidden flex-shrink-0 bg-black">
                    <Image
                      src="https://phmspsawyqvsezisldqy.supabase.co/storage/v1/object/public/images/Screenshot_2026-07-16-18-36-00-183_com.zain.sadeem-edit.jpg"
                      alt="Sadeem Screen 4"
                      width={300}
                      height={600}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Gradient fading edges for the marquee */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          </div>
        </section>
      </div>
    </main>
  );
}
