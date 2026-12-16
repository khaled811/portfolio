"use client"

import { Github, Linkedin, Twitter, Dribbble, Heart } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t, language } = useLanguage()

  return (
    <footer className="relative py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo and copyright */}
          <div className="flex items-center gap-4">
            <Image
                src="/avatar-head.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full bg-secondary ring-2 ring-primary/30"
              />
            <div>
              <p className="font-semibold">{language === "ar" ? "خالد عصام" : "Khaled Issam"}</p>
              <p className="text-sm text-muted-foreground">
                {language === "ar" ? "مطور تطبيقات ومواقع" : "Mobile & Web Developer"}
              </p>
            </div>
          </div>

        

        
        </div>
      </div>
    </footer>
  )
}
