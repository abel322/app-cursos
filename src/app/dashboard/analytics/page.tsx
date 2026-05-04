'use client'

import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  TrendingUp, 
  Users, 
  Eye, 
  Clock,
  BookOpen,
  Award,
  ArrowUp,
  ArrowDown
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { glassEffect } from '@/lib/design-system'

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics</h1>
          <p className="text-gray-400">Métricas y estadísticas de tus cursos</p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium">
            Últimos 7 días
          </button>
          <button className="px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-sm font-medium hover:border-purple-500/30">
            Últimos 30 días
          </button>
          <button className="px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-sm font-medium hover:border-purple-500/30">
            Este año
          </button>
        </div>

        {/* Main Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Estudiantes"
            value="1,234"
            change={12.5}
            icon={Users}
            trend="up"
          />
          <StatCard
            title="Vistas Totales"
            value="8,456"
            change={8.2}
            icon={Eye}
            trend="up"
          />
          <StatCard
            title="Tiempo Promedio"
            value="24 min"
            change={-3.1}
            icon={Clock}
            trend="down"
          />
          <StatCard
            title="Tasa de Completado"
            value="68%"
            change={5.4}
            icon={Award}
            trend="up"
          />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Views Chart */}
          <Card className={cn(glassEffect)}>
            <CardHeader>
              <CardTitle className="text-lg">Vistas por Día</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-purple-500 to-blue-500 rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-gray-500">
                <span>Lun</span>
                <span>Mar</span>
                <span>Mié</span>
                <span>Jue</span>
                <span>Vie</span>
                <span>Sáb</span>
                <span>Dom</span>
              </div>
            </CardContent>
          </Card>

          {/* Top Courses */}
          <Card className={cn(glassEffect)}>
            <CardHeader>
              <CardTitle className="text-lg">Cursos Más Populares</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <CourseRankItem
                  rank={1}
                  name="Marketing Digital"
                  views={2345}
                  students={456}
                />
                <CourseRankItem
                  rank={2}
                  name="Programación Python"
                  views={1876}
                  students={389}
                />
                <CourseRankItem
                  rank={3}
                  name="Diseño UX/UI"
                  views={1543}
                  students={312}
                />
                <CourseRankItem
                  rank={4}
                  name="Finanzas Personales"
                  views={1234}
                  students={267}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Engagement Metrics */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className={cn(glassEffect)}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-500" />
                Lecciones Completadas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">3,456</div>
              <p className="text-sm text-gray-400">Total de lecciones finalizadas</p>
              <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 w-3/4" />
              </div>
            </CardContent>
          </Card>

          <Card className={cn(glassEffect)}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Certificados Emitidos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">842</div>
              <p className="text-sm text-gray-400">Estudiantes certificados</p>
              <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 w-2/3" />
              </div>
            </CardContent>
          </Card>

          <Card className={cn(glassEffect)}>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                Tasa de Retención
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">85%</div>
              <p className="text-sm text-gray-400">Estudiantes que regresan</p>
              <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-5/6" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  trend 
}: { 
  title: string
  value: string
  change: number
  icon: any
  trend: 'up' | 'down'
}) {
  return (
    <Card className={cn(glassEffect)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Icon className="w-5 h-5 text-purple-400" />
          </div>
          <div className={cn(
            'flex items-center gap-1 text-sm font-medium',
            trend === 'up' ? 'text-green-400' : 'text-red-400'
          )}>
            {trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            {Math.abs(change)}%
          </div>
        </div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <p className="text-sm text-gray-400">{title}</p>
      </CardContent>
    </Card>
  )
}

function CourseRankItem({ 
  rank, 
  name, 
  views, 
  students 
}: { 
  rank: number
  name: string
  views: number
  students: number
}) {
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg">
      <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-bold text-purple-400">#{rank}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium truncate">{name}</h4>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {views.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {students}
          </span>
        </div>
      </div>
    </div>
  )
}
