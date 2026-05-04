'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Sparkles, 
  BookOpen, 
  Wand2, 
  LayoutTemplate, 
  BarChart3, 
  Settings,
  ChevronLeft,
  Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const navigation = [
  { name: 'Mis Cursos', href: '/dashboard/courses', icon: BookOpen },
  { name: 'Generador IA', href: '/dashboard/generate', icon: Wand2 },
  { name: 'Plantillas', href: '/dashboard/templates', icon: LayoutTemplate },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Configuración', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'relative border-r border-white/10 bg-slate-900/30 backdrop-blur-xl transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-500" />
            <span className="font-bold text-gradient">CourseGen</span>
          </Link>
        )}
        {collapsed && (
          <Sparkles className="w-6 h-6 text-purple-500 mx-auto" />
        )}
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-slate-800 border border-white/10 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
      >
        <ChevronLeft
          className={cn(
            'w-4 h-4 transition-transform',
            collapsed && 'rotate-180'
          )}
        />
      </button>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {/* Quick Action */}
        {!collapsed && (
          <Button
            asChild
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50 mb-4"
          >
            <Link href="/dashboard/generate">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Curso
            </Link>
          </Button>
        )}

        {collapsed && (
          <Button
            asChild
            size="icon"
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50 mb-4"
          >
            <Link href="/dashboard/generate">
              <Plus className="w-4 h-4" />
            </Link>
          </Button>
        )}

        {/* Nav Items */}
        {navigation.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
                isActive
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5',
                collapsed && 'justify-center'
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      {!collapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Usuario</p>
              <p className="text-xs text-gray-400 truncate">Plan Free</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
