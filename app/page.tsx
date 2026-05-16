'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  BookOpen, 
  Shield, 
  BarChart3,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ParticlesBackground } from '@/components/particles-background'

const features = [
  {
    icon: GraduationCap,
    title: 'إدارة الطلاب',
    description: 'تسجيل وإدارة بيانات الطلاب بسهولة مع إنشاء تلقائي لرموز الطلاب ورموز QR',
  },
  {
    icon: Calendar,
    title: 'الحضور والغياب',
    description: 'تتبع الحضور اليومي وإنشاء تقارير مفصلة عن الغياب والتأخير',
  },
  {
    icon: BookOpen,
    title: 'الدرجات والاختبارات',
    description: 'إدارة الاختبارات وتسجيل الدرجات مع تحليلات أداء متقدمة',
  },
  {
    icon: Users,
    title: 'بوابة أولياء الأمور',
    description: 'تمكين أولياء الأمور من متابعة أداء أبنائهم والتواصل مع المدرسة',
  },
  {
    icon: Shield,
    title: 'أمان متقدم',
    description: 'نظام صلاحيات متعدد المستويات لحماية البيانات والخصوصية',
  },
  {
    icon: BarChart3,
    title: 'تقارير وإحصائيات',
    description: 'لوحة تحكم تفاعلية مع رسوم بيانية وتقارير قابلة للتصدير',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen animated-gradient relative overflow-hidden">
      <ParticlesBackground />

      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center animate-pulse-glow">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <span className="font-bold text-lg">شؤون الطلاب</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">تسجيل الدخول</Link>
            </Button>
            <Button asChild className="glow-primary">
              <Link href="/auth/sign-up">إنشاء حساب</Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-8 animate-float"
          >
            <GraduationCap className="w-12 h-12 text-primary" />
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow text-balance">
            نظام شؤون الطلاب المتكامل
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            منصة حديثة لإدارة شؤون الطلاب بكفاءة عالية، من التسجيل إلى التخرج.
            تتبع الحضور، إدارة الدرجات، والتواصل مع أولياء الأمور في مكان واحد.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="glow-primary text-lg px-8">
              <Link href="/auth/sign-up">
                ابدأ الآن مجاناً
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8">
              <Link href="/auth/login">
                تسجيل الدخول
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">مميزات النظام</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              كل ما تحتاجه لإدارة المدرسة بكفاءة في منصة واحدة متكاملة
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-card rounded-xl p-6 hover:glow-accent transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass-card rounded-2xl p-10 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            جاهز للبدء؟
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            انضم إلى مئات المدارس التي تستخدم نظامنا لإدارة شؤون طلابها بكفاءة
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            {['إعداد سهل', 'دعم فني', 'تحديثات مستمرة', 'آمن ومحمي'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-5 h-5 text-success" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Button size="lg" asChild className="glow-primary">
            <Link href="/auth/sign-up">
              أنشئ حسابك الآن
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-border/30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              نظام شؤون الطلاب - جميع الحقوق محفوظة 2024
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">الشروط والأحكام</Link>
            <Link href="#" className="hover:text-foreground transition-colors">سياسة الخصوصية</Link>
            <Link href="#" className="hover:text-foreground transition-colors">تواصل معنا</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
