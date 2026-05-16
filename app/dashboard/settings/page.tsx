'use client'

import { useState } from 'react'
import { Settings, User, Bell, Shield, Database } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

export default function SettingsPage() {
  const [profileData, setProfileData] = useState({
    fullName: '',
    phone: '',
  })
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  })

  const handleUpdateProfile = async () => {
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({
      data: profileData,
    })

    if (error) {
      toast.error('فشل تحديث الملف الشخصي')
    } else {
      toast.success('تم تحديث الملف الشخصي بنجاح')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-glow">الإعدادات</h1>
        <p className="text-muted-foreground">إدارة إعدادات حسابك وتطبيقك</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">
            <User className="w-4 h-4 ml-2" />
            الملف الشخصي
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 ml-2" />
            الإشعارات
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="w-4 h-4 ml-2" />
            الأمان
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>الملف الشخصي</CardTitle>
              <CardDescription>قم بتحديث معلوماتك الشخصية</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">الاسم الكامل</Label>
                <Input
                  id="fullName"
                  value={profileData.fullName}
                  onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                  placeholder="محمد أحمد"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">رقم الهاتف</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  placeholder="+966 5X XXX XXXX"
                />
              </div>
              <Button onClick={handleUpdateProfile} className="glow-primary">
                حفظ التغييرات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>الإشعارات</CardTitle>
              <CardDescription>إدارة تفضيلات الإشعارات</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>إشعارات البريد الإلكتروني</Label>
                  <p className="text-sm text-muted-foreground">استلام إشعارات عبر البريد الإلكتروني</p>
                </div>
                <Input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                  className="w-5 h-5"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>إشعارات الرسائل النصية</Label>
                  <p className="text-sm text-muted-foreground">استلام إشعارات SMS</p>
                </div>
                <Input
                  type="checkbox"
                  checked={notifications.sms}
                  onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
                  className="w-5 h-5"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>إشعارات الدفع</Label>
                  <p className="text-sm text-muted-foreground">استلام إشعارات على جهازك</p>
                </div>
                <Input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
                  className="w-5 h-5"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>الأمان</CardTitle>
              <CardDescription>إدارة إعدادات الأمان</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>تغيير كلمة المرور</Label>
                <Input type="password" placeholder="كلمة المرور الجديدة" />
              </div>
              <div className="space-y-2">
                <Label>تأكيد كلمة المرور</Label>
                <Input type="password" placeholder="تأكيد كلمة المرور" />
              </div>
              <Button className="glow-primary">تحديث كلمة المرور</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}