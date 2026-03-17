'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import {
  CheckCircle2,
  Rocket,
  Shield,
  Headphones,
  Settings,
  Server,
  Zap,
  Users,
  Database,
  Globe,
  Code,
  Heart,
  ArrowRight,
  Play,
  Sparkles
} from 'lucide-react'

export const metadata = {
  title: "Palworld - PixelHost",
  description: "Bem-vindo à PixelHost",
}

// Componente com infos de Palworld (mesmo estilo do MinecraftFeatures)
export default function PalworldFeatures() {
  const [activeFeature, setActiveFeature] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % mainFeatures.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const mainFeatures = [
    {
      id: 'open-world',
      title: 'Mundo aberto incrível.',
      description: 'Explore ambientes diversos com gráficos vibrantes e detalhados.',
      icon: <Globe className="h-8 w-8" />,
      gradient: 'from-[#7649FE] to-[#9780FE]',
      stats: { value: '100%', label: 'Liberdade Total' },
      details: ['Ambientes variados', 'Exploração dinâmica', 'Flora e fauna únicas']
    },
    {
      id: 'creatures',
      title: 'Captura e treino de Pals.',
      description: 'Colete, treine e utilize criaturas fantásticas para batalhas e trabalho.',
      icon: <Users className="h-8 w-8" />,
      gradient: 'from-purple-500 to-pink-500',
      stats: { value: '50+', label: 'Espécies de Pals' },
      details: ['Treinamento detalhado', 'Criação e cultivo', 'Batalhas estratégicas']
    },
    {
      id: 'multiplayer',
      title: 'Modo multiplayer interativo.',
      description: 'Jogue com amigos, construa juntos e enfrente desafios cooperativos.',
      icon: <Server className="h-8 w-8" />,
      gradient: 'from-green-500 to-emerald-500',
      stats: { value: '24/7', label: 'Servidores estáveis' },
      details: ['Canais privados', 'Chat integrado', 'Eventos multiplayer']
    },
    {
      id: 'crafting',
      title: 'Construção e fabricação avançada.',
      description: 'Construa bases, crie equipamentos e explore mecânicas de crafting.',
      icon: <Settings className="h-8 w-8" />,
      gradient: 'from-yellow-500 to-orange-400',
      stats: { value: '200+', label: 'Itens únicos' },
      details: ['Construção modular', 'Fabricação customizada', 'Atualizações regulares']
    }
  ]

  const additionalFeatures = [
    { icon: <Zap className="h-5 w-5" />, title: 'Instalação rápida', desc: 'Pronto para jogar em menos de 1 minuto' },
    { icon: <Database className="h-5 w-5" />, title: 'Salvamento automático', desc: 'Seus dados sempre protegidos' },
    { icon: <Heart className="h-5 w-5" />, title: 'Comunidade ativa', desc: 'Fóruns e suporte dedicado' },
    { icon: <Rocket className="h-5 w-5" />, title: 'Atualizações constantes', desc: 'Novos Pals e recursos frequentes' },
    { icon: <Code className="h-5 w-5" />, title: 'API para desenvolvedores', desc: 'Integre e crie mods facilmente' },
    { icon: <Users className="h-5 w-5" />, title: 'Suporte 24/7', desc: 'Estamos sempre à disposição' }
  ]

  const plans = [
    {
      name: 'Básico',
      price: '55/mês',
      features: ['8GB RAM', '2 CPU Cores', '15GB SSD', 'Processamento Básico'],
      grad: 'from-[#0F0F12] via-[#141416] to-[#0F0F12]',
      badge: null
    },
    {
      name: 'Avançado',
      price: '70/mês',
      features: ['12GB RAM', '3 CPU Cores', '30GB SSD', 'Processamento Avançado'],
      grad: 'from-[#141416] via-[#1C1C1F] to-[#141416]',
      badge: null
    },
    {
      name: 'Premium',
      price: '107/mês',
      features: ['16GB RAM', '3 CPU Cores', '60GB SSD', 'Processamento Premium'],
      grad: 'from-[#1A2E00] via-[#243E00] to-[#1A2E00]',
      badge: (
        <span className="absolute top-4 right-4 px-2 py-1 bg-gradient-to-r from-green-400 to-green-600 text-xs font-semibold text-white rounded-full flex items-center gap-1 shadow-md">
          <Sparkles className="w-3 h-3" />
          Mais Popular
        </span>
      )
    },
    {
      name: 'Ultimate',
      price: '170/mês',
      features: ['26GB RAM', '5 CPU Cores', '120GB SSD', 'Processamento Ultimate'],
      grad: 'from-[#32018A] via-[#7649FE]/30 to-[#32018A]',
      badge: null
    }
  ]

  return (
    <section className="relative bg-[var(--bg-deep)] py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(118,73,254,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(140,221,4,0.08),transparent_50%)]" />
      </div>
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#9780FE]/15 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* ----------- HEADER ----------- */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7649FE]/10 to-[#9780FE]/10 backdrop-blur-sm border border-[#7649FE]/30 rounded-full px-4 py-2 mb-6">
            <Heart className="h-4 w-4 text-[#9780FE]" />
            <span className="text-sm font-medium text-[#9780FE]">Recursos avançados incluídos</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Tudo o que seu jogo</span><br />
            <span className="bg-gradient-to-r from-[#9780FE] via-[#7649FE] to-[#8CDD04] bg-clip-text text-transparent">
              Palworld precisa
            </span>
          </h2>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            Recursos profissionais que garantem a melhor experiência para você e seus aliados.
          </p>
        </div>

        {/* ----------- MAIN FEATURES ----------- */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative bg-gradient-to-br from-[#0F0F12]/80 to-[#141416]/80 backdrop-blur-xl rounded-3xl border border-white/[0.06] p-8 shadow-2xl">
              <div key={activeFeature} className="animate-fadeIn">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${mainFeatures[activeFeature].gradient} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    {mainFeatures[activeFeature].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{mainFeatures[activeFeature].title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-2xl font-bold text-[#9780FE]">{mainFeatures[activeFeature].stats.value}</span>
                      <span className="text-sm text-[var(--text-secondary)]">{mainFeatures[activeFeature].stats.label}</span>
                    </div>
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
                  {mainFeatures[activeFeature].description}
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {mainFeatures[activeFeature].details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#9780FE] flex-shrink-0" />
                      <span className="text-sm text-[var(--text-secondary)]">{detail}</span>
                    </div>
                  ))}
                </div>
                <button className="group flex items-center space-x-2 text-[#9780FE] hover:text-[#9780FE] font-semibold transition-colors">
                  <span>Saiba mais sobre este recurso</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="flex justify-center space-x-3 mt-8">
                {mainFeatures.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveFeature(idx)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === activeFeature
                      ? 'bg-[#7649FE] scale-125 shadow-lg shadow-[#7649FE]/50'
                      : 'bg-[var(--bg-surface)] hover:bg-gray-500'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="space-y-4">
              {mainFeatures.map((feature, idx) => (
                <button
                  key={feature.id}
                  onClick={() => setActiveFeature(idx)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${idx === activeFeature
                    ? 'bg-gradient-to-r from-[#7649FE]/10 to-[#9780FE]/10 border-[#7649FE]/30 shadow-lg shadow-[#7649FE]/10'
                    : 'bg-[var(--bg-surface)]/30 border-[rgba(255,255,255,0.1)]/50 hover:border-gray-600/50 hover:bg-[var(--bg-surface)]/50'
                    }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${idx === activeFeature
                      ? `bg-gradient-to-br ${feature.gradient} text-white`
                      : 'bg-gray-700 text-[var(--text-secondary)]'
                      }`}>
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold ${idx === activeFeature ? 'text-white' : 'text-[var(--text-secondary)]'}`}>
                        {feature.title}
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        {feature.description}
                      </p>
                    </div>
                    {idx === activeFeature && (
                      <Play className="h-5 w-5 text-[#9780FE] animate-pulse" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ----------- RECURSOS ADICIONAIS ----------- */}
        <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              E muito mais incluído em todos os planos
            </h3>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              Recursos adicionais que fazem a diferença na experiência dos seus jogadores
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-[#0F0F12]/50 to-[#141416]/50 backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 hover:border-[#7649FE]/30 hover:shadow-lg hover:shadow-[#7649FE]/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#7649FE]/10 to-[#9780FE]/10 rounded-xl flex items-center justify-center text-[#9780FE] group-hover:from-[#7649FE]/20 group-hover:to-[#9780FE]/20 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white group-hover:text-[#9780FE] transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ----------- PLANS GRID ----------- */}
          <div className="text-center mt-16 mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Escolha seu Plano</h3>
            <p className="text-[var(--text-secondary)] mb-8">Encontre o equilíbrio perfeito entre custo e poder!</p>
          </div>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 max-w-7xl mx-auto mb-16">
            {/* Quatro planos */}
            {plans.map((plan, idx) =>
              <div key={plan.name}
                className={`relative overflow-visible flex flex-col rounded-3xl p-7 border bg-gradient-to-br shadow-lg transition-all duration-300
                  ${plan.grad} border-[rgba(255,255,255,0.1)] hover:scale-[1.04] hover:ring-2 hover:ring-[#7649FE]/30`}
              >
                {plan.badge}
                <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
                <div className="mb-2">
                  <div className="text-3xl font-extrabold text-[#9780FE] whitespace-nowrap">
                    R$ {plan.price}
                  </div>
                </div>
                <ul className="flex-1 space-y-2 mb-6 mt-2">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-[#9780FE] flex-shrink-0" />
                      <span className="text-base text-gray-200">{f}</span>
                    </li>
                  ))}
                </ul>
                {/* Ajuste de link para planos (exemplo fictício) */}
                {idx === 0 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-palworld/basico"
                    className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
                {idx === 1 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-palworld/avancado"
                    className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
                {idx === 2 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-palworld/premium"
                    className="mt-auto bg-gradient-to-r from-[#8CDD04] to-[#70B202] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#8CDD04]/10 hover:from-[#70B202] hover:to-[#8CDD04] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
                {idx === 3 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-palworld/plano-ultimate"
                    className="mt-auto bg-gradient-to-r from-[#9780FE] to-[#7649FE] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#7649FE]/10 hover:from-[#7649FE] hover:to-[#5504DD] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
              </div>
            )}
            {/* Card Customizado */}
            <div className="relative overflow-visible flex flex-col rounded-3xl p-7 border bg-gradient-to-br from-purple-700/30 to-pink-700/30 shadow-lg border-[#7649FE]/30 hover:scale-[1.04] transition-all duration-300 hover:ring-2 hover:ring-[#7649FE]/30">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7649FE] to-[#9780FE] text-white px-4 py-1 text-xs font-bold shadow-lg select-none">
                Plano personalizado
              </span>
              <h4 className="text-2xl font-bold text-white mb-2">Personalize</h4>
              <div className="text-4xl font-extrabold text-[#9780FE] mb-2">Sob consulta</div>
              <p className="text-base text-gray-200 mb-6 mt-2">
                Nenhum dos planos atende sua necessidade?<br />
                <span className="font-bold text-[#9780FE]">Crie o seu plano!</span>
              </p>
              <a
                href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-palworld/plano-personalizavel"
                className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
              >
                Customizar
              </a>
            </div>
          </div>
        </div>

        {/* ----------- CHAMADA FINAL ----------- */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-[#141416]/40 backdrop-blur-sm border border-white/[0.06] rounded-xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Pronto para embarcar nessa aventura?</h3>
                <p className="text-[var(--text-secondary)]">
                  Crie sua jornada no Palworld agora e aproveite a melhor hospedagem para seu servidor.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-palworld" className="btn-primary btn-lg flex-1 flex justify-center">
                  Começar Agora
                </a>
                {/* Comentado para caso queira no futuro
                <button className="flex-1 bg-[var(--bg-surface)] hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg border border-gray-600 hover:border-cyan-500/50 transition-all duration-300">
                  Ver Demonstração
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </section>
  )
}
