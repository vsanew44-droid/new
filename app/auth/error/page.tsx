'use client'

import Link from 'next/link'
import { AlertCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center animated-gradient p-4">
      <div className="glass-card rounded-2xl p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-destructive" />
        </div>
        
        <h1 className="text-2xl font-bold mb-2">خطأ في المصادقة</h1>
        <p className="text-muted-foreground mb-6">
          حدث خطأ أثناء عملية تسجيل الدخول. يرجى المحاولة مرة أخرى.
        </p>
        
        <Button asChild className="w-full">
          <Link href="/auth/login">
            العودة لتسجيل الدخول
            <ArrowRight className="w-4 h-4 mr-2" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
