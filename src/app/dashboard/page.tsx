import { Sparkles, BookOpen, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DashboardLayout } from '@/components/dashboard/DashboardLayout'

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            Bienvenido de vuelta 👋
          </h1>
          <p className="text-gray-400">
            Aquí está el resumen de tu actividad
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-slate-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="w-5 h-5 text-purple-500" />
                Cursos Creados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gradient">0</div>
              <p className="text-sm text-gray-400 mt-1">Total de cursos generados</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Publicados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gradient">0</div>
              <p className="text-sm text-gray-400 mt-1">Cursos activos</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Zap className="w-5 h-5 text-yellow-500" />
                Este Mes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gradient">0</div>
              <p className="text-sm text-gray-400 mt-1">Cursos generados</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-4">¿Listo para crear tu primer curso?</h2>
          <p className="text-gray-400 mb-6">
            Genera un curso completo con IA en minutos. Solo necesitas una idea.
          </p>
          <Link href="/dashboard/generate">
            <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:shadow-lg hover:shadow-purple-500/50">
              <Zap className="w-4 h-4 mr-2" />
              Generar Curso Ahora
            </Button>
          </Link>
        </div>

        {/* Recent Courses */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Cursos Recientes</h2>
          <div className="bg-slate-900/50 border border-white/10 rounded-xl p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No tienes cursos aún</h3>
            <p className="text-gray-400 mb-6">
              Comienza generando tu primer curso con IA
            </p>
            <Link href="/dashboard/generate">
              <Button variant="outline" className="border-white/10">
                Crear Primer Curso
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
