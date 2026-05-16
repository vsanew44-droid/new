'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ParticlesBackground } from '@/components/particles-background'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center animated-gradient p-4 relative overflow-hidden">
      <ParticlesBackground />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-2xl p-8 max-w-md w-full text-center relative z-10"
      >
        <motion.div 
          className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Mail className="w-10 h-10 text-primary" />
        </motion.div>
        
        <h1 className="text-2xl font-bold mb-2 text-glow">تم إنشاء الحساب بنجاح!</h1>
        <p className="text-muted-foreground mb-6">
          تم إرسال رابط التفعيل إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد 
          (وأيضاً مجلد الرسائل غير المرغوب فيها) والضغط على الرابط لتفعيل حسابك.
        </p>
        
        <div className="space-y-3">
          <Button asChild className="w-full glow-primary">
            <Link href="/auth/login">
              الذهاب لتسجيل الدخول
              <ArrowRight className="w-4 h-4 mr-2" />
            </Link>
          </Button>
          
          <p className="text-xs text-muted-foreground">
            لم تستلم البريد؟ تحقق من مجلد الرسائل غير المرغوب فيها أو انتظر بضع دقائق
          </p>
        </div>
      </motion.div>
    </div>
  )
}
