'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { 
  User, 
  Bell, 
  Lock, 
  CreditCard,
  Palette,
  Globe,
  Zap,
  Save
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { glassEffect } from '@/lib/design-system'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'notifications', label: 'Notificaciones', icon: Bell },
    { id: 'security', label: 'Seguridad', icon: Lock },
    { id: 'billing', label: 'Facturación', icon: CreditCard },
    { id: 'appearance', label: 'Apariencia', icon: Palette },
    { id: 'integrations', label: 'Integraciones', icon: Zap },
  ]

  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Configuración</h1>
          <p className="text-gray-400">Gestiona tu cuenta y preferencias</p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Tabs */}
          <div className="w-64 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left',
                    activeTab === tab.id
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && <ProfileSettings />}
            {activeTab === 'notifications' && <NotificationSettings />}
            {activeTab === 'security' && <SecuritySettings />}
            {activeTab === 'billing' && <BillingSettings />}
            {activeTab === 'appearance' && <AppearanceSettings />}
            {activeTab === 'integrations' && <IntegrationSettings />}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function ProfileSettings() {
  return (
    <div className="space-y-6">
      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Información Personal</CardTitle>
          <CardDescription>Actualiza tu información de perfil</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-2xl font-bold">
              U
            </div>
            <div>
              <Button size="sm" variant="outline" className="border-white/10">
                Cambiar Foto
              </Button>
              <p className="text-xs text-gray-500 mt-1">JPG, PNG. Max 2MB</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nombre</label>
              <Input
                defaultValue="Usuario"
                className="bg-slate-800/50 border-white/10"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Apellido</label>
              <Input
                defaultValue="Demo"
                className="bg-slate-800/50 border-white/10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              type="email"
              defaultValue="usuario@example.com"
              className="bg-slate-800/50 border-white/10"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
              placeholder="Cuéntanos sobre ti..."
            />
          </div>

          <Button className="bg-gradient-to-r from-purple-500 to-blue-500">
            <Save className="w-4 h-4 mr-2" />
            Guardar Cambios
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function NotificationSettings() {
  return (
    <div className="space-y-6">
      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Preferencias de Notificaciones</CardTitle>
          <CardDescription>Elige cómo quieres recibir notificaciones</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <NotificationToggle
            title="Nuevos estudiantes"
            description="Recibe una notificación cuando alguien se inscriba"
            defaultChecked={true}
          />
          <NotificationToggle
            title="Comentarios en cursos"
            description="Notificaciones de nuevos comentarios"
            defaultChecked={true}
          />
          <NotificationToggle
            title="Actualizaciones del producto"
            description="Novedades y mejoras de la plataforma"
            defaultChecked={false}
          />
          <NotificationToggle
            title="Resumen semanal"
            description="Estadísticas y métricas semanales"
            defaultChecked={true}
          />
          <NotificationToggle
            title="Marketing"
            description="Ofertas y promociones especiales"
            defaultChecked={false}
          />
        </CardContent>
      </Card>
    </div>
  )
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Cambiar Contraseña</CardTitle>
          <CardDescription>Actualiza tu contraseña regularmente</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Contraseña Actual</label>
            <Input
              type="password"
              className="bg-slate-800/50 border-white/10"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Nueva Contraseña</label>
            <Input
              type="password"
              className="bg-slate-800/50 border-white/10"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Confirmar Contraseña</label>
            <Input
              type="password"
              className="bg-slate-800/50 border-white/10"
            />
          </div>
          <Button className="bg-gradient-to-r from-purple-500 to-blue-500">
            Actualizar Contraseña
          </Button>
        </CardContent>
      </Card>

      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Autenticación de Dos Factores</CardTitle>
          <CardDescription>Añade una capa extra de seguridad</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium mb-1">2FA no activado</p>
              <p className="text-sm text-gray-400">Protege tu cuenta con 2FA</p>
            </div>
            <Button variant="outline" className="border-white/10">
              Activar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function BillingSettings() {
  return (
    <div className="space-y-6">
      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Plan Actual</CardTitle>
          <CardDescription>Gestiona tu suscripción</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-6 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold">Plan Free</h3>
                <p className="text-gray-400">10 cursos por mes</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">$0</div>
                <p className="text-sm text-gray-400">/mes</p>
              </div>
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500">
              Actualizar a Pro
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Método de Pago</CardTitle>
          <CardDescription>Gestiona tus métodos de pago</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="border-white/10">
            Añadir Tarjeta
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function AppearanceSettings() {
  return (
    <div className="space-y-6">
      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Tema</CardTitle>
          <CardDescription>Personaliza la apariencia</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <ThemeOption name="Oscuro" active={true} />
            <ThemeOption name="Claro" active={false} />
            <ThemeOption name="Auto" active={false} />
          </div>
        </CardContent>
      </Card>

      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Idioma</CardTitle>
          <CardDescription>Selecciona tu idioma preferido</CardDescription>
        </CardHeader>
        <CardContent>
          <select className="w-full px-3 py-2 bg-slate-800/50 border border-white/10 rounded-lg focus:border-purple-500 focus:outline-none">
            <option>Español</option>
            <option>English</option>
            <option>Français</option>
            <option>Deutsch</option>
          </select>
        </CardContent>
      </Card>
    </div>
  )
}

function IntegrationSettings() {
  return (
    <div className="space-y-6">
      <Card className={cn(glassEffect)}>
        <CardHeader>
          <CardTitle>Integraciones Disponibles</CardTitle>
          <CardDescription>Conecta con tus herramientas favoritas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <IntegrationItem
            name="OpenAI"
            description="Generación de contenido con IA"
            connected={true}
          />
          <IntegrationItem
            name="Stripe"
            description="Procesar pagos"
            connected={false}
          />
          <IntegrationItem
            name="Mailchimp"
            description="Email marketing"
            connected={false}
          />
          <IntegrationItem
            name="Google Analytics"
            description="Análisis de tráfico"
            connected={false}
          />
        </CardContent>
      </Card>
    </div>
  )
}

function NotificationToggle({ title, description, defaultChecked }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="w-10 h-6 rounded-full appearance-none bg-slate-700 checked:bg-purple-500 relative cursor-pointer transition-colors
                   before:content-[''] before:absolute before:w-4 before:h-4 before:rounded-full before:bg-white before:top-1 before:left-1
                   before:transition-transform checked:before:translate-x-4"
      />
    </div>
  )
}

function ThemeOption({ name, active }: any) {
  return (
    <button
      className={cn(
        'p-4 rounded-lg border-2 transition-all',
        active
          ? 'border-purple-500 bg-purple-500/10'
          : 'border-white/10 hover:border-purple-500/50'
      )}
    >
      <div className="w-full h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded mb-2" />
      <p className="text-sm font-medium">{name}</p>
    </button>
  )
}

function IntegrationItem({ name, description, connected }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg">
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-sm text-gray-400">{description}</p>
      </div>
      <Button
        size="sm"
        variant={connected ? 'outline' : 'default'}
        className={connected ? 'border-white/10' : 'bg-purple-500'}
      >
        {connected ? 'Desconectar' : 'Conectar'}
      </Button>
    </div>
  )
}
