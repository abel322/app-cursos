import Link from 'next/link'
import { Sparkles, Zap, TrendingUp, Code, BookOpen, DollarSign } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Fondo atmosférico con arcos de luz */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <span className="text-xl font-bold text-gradient">CourseGen AI</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm hover:text-purple-400 transition-colors">
                Características
              </Link>
              <Link href="#pricing" className="text-sm hover:text-purple-400 transition-colors">
                Precios
              </Link>
              <Link href="#demo" className="text-sm hover:text-purple-400 transition-colors">
                Demo
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-sm hover:text-purple-400 transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Comenzar Gratis
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="inline-block px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-sm">
              🚀 Genera 100+ cursos en minutos
            </div>
            
            <h1 className="text-5xl sm:text-7xl font-bold leading-tight">
              Crea Cursos Digitales
              <br />
              <span className="text-gradient">Con Inteligencia Artificial</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Sistema automatizado que genera cursos completos, profesionales y listos para monetizar.
              De la idea a la publicación en minutos, no en meses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/register"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
              >
                Comenzar Ahora
              </Link>
              <Link
                href="#demo"
                className="px-8 py-4 border border-white/20 rounded-lg font-semibold hover:bg-white/5 transition-all"
              >
                Ver Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12">
              <div>
                <div className="text-3xl font-bold text-gradient">100+</div>
                <div className="text-sm text-gray-400">Cursos en horas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">10x</div>
                <div className="text-sm text-gray-400">Más rápido</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">$0</div>
                <div className="text-sm text-gray-400">Para empezar</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Todo lo que necesitas</h2>
            <p className="text-gray-400">Herramientas profesionales para crear y monetizar cursos</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Generación Instantánea"
              description="Crea cursos completos con estructura, contenido y evaluaciones en minutos usando IA avanzada"
            />
            <FeatureCard
              icon={<Code className="w-8 h-8" />}
              title="Editor Visual"
              description="Edita y personaliza tus cursos con un editor tipo Notion, intuitivo y poderoso"
            />
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Contenido de Calidad"
              description="Contenido pedagógicamente estructurado con ejemplos, ejercicios y quizzes"
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="SEO Optimizado"
              description="Cursos optimizados para posicionar en Google y atraer estudiantes orgánicamente"
            />
            <FeatureCard
              icon={<DollarSign className="w-8 h-8" />}
              title="Monetización"
              description="Sistema de afiliados integrado y múltiples opciones de monetización"
            />
            <FeatureCard
              icon={<Sparkles className="w-8 h-8" />}
              title="Publicación Automática"
              description="De la generación a la web en un clic. URLs automáticas y listas para compartir"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-12">
            <h2 className="text-4xl font-bold mb-4">
              ¿Listo para crear tu primer curso?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Únete a cientos de creadores que ya están generando cursos con IA
            </p>
            <Link
              href="/register"
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-all transform hover:scale-105"
            >
              Comenzar Gratis Ahora
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <span className="font-semibold">CourseGen AI</span>
            </div>
            <div className="text-sm text-gray-400">
              © 2024 CourseGen AI. Todos los derechos reservados.
            </div>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="hover:text-purple-400 transition-colors">
                Privacidad
              </Link>
              <Link href="/terms" className="hover:text-purple-400 transition-colors">
                Términos
              </Link>
              <Link href="/contact" className="hover:text-purple-400 transition-colors">
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-6 bg-slate-900/50 border border-white/10 rounded-xl hover:border-purple-500/50 transition-all group">
      <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}
