'use client'


import { useState, useEffect } from 'react'
import {
  Heart,
  Users,
  Shield,
  Server,
  Settings,
  Zap,
  Code,
  Play,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Skull,
  Wrench
} from 'lucide-react'

export const metadata = {
  title: "Project Zomboid - PixelHost",
  description: "Bem-vindo à PixelHost",
}

export default function ZomboidFeatures() {
  const [activeFeature, setActiveFeature] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  /* animação de entrada + carrossel automático */
  useEffect(() => {
    setIsVisible(true)
    const id = setInterval(
      () => setActiveFeature(prev => (prev + 1) % mainFeatures.length),
      4000
    )
    return () => clearInterval(id)
  }, [])

  /* -------- dados -------- */
  const mainFeatures = [
    {
      id: 'hardcore',
      title: 'Morte permanente.',
      description:
        'Quando morrer, acabou. Sobreviva o máximo que conseguir neste mundo brutal.',
      icon: <Skull className="h-8 w-8" />,
      gradient: 'from-[#7649FE] to-[#9780FE]',
      stats: { value: 'Só 1', label: 'Vida' },
      details: ['Lesões realistas', 'Sistema de doenças', 'Ansiedade e depressão']
    },
    {
      id: 'crafting',
      title: 'Sistema de crafting profundo.',
      description:
        'Construa barricadas, cozinhe alimentos, costure roupas e mantenha geradores funcionando.',
      icon: <Wrench className="h-8 w-8" />,
      gradient: 'from-rose-600 to-pink-500',
      stats: { value: '200+', label: 'Receitas' },
      details: ['Multiferramentas', 'Habilidade por uso', 'Árvores de skill']
    },
    {
      id: 'multiplayer',
      title: 'Co-op ou PvP desafiador.',
      description:
        'Monte grupos de sobrevivência, compartilhe recursos ou lute por territórios.',
      icon: <Users className="h-8 w-8" />,
      gradient: 'from-teal-600 to-emerald-500',
      stats: { value: '16-64', label: 'Jogadores' },
      details: ['VoIP integrado', 'Admin tools', 'Eventos sazonais']
    },
    {
      id: 'mods',
      title: 'Workshop fervilhante.',
      description:
        'Milhares de mods expandindo mapas, tipos de zumbis e mecânicas de jogo.',
      icon: <Code className="h-8 w-8" />,
      gradient: 'from-amber-500 to-amber-400',
      stats: { value: '4 000+', label: 'Mods ativos' },
      details: ['Instalação 1-click', 'Backups automáticos', 'FTP/SFTP']
    }
  ]

  const additionalFeatures = [
    {
      icon: <Zap className="h-5 w-5" />,
      title: 'Setup rápido',
      desc: 'Servidor sobe em menos de 90 s'
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: 'DDoS 1 Tbps',
      desc: 'Proteção total contra ataques'
    },
    {
      icon: <Server className="h-5 w-5" />,
      title: 'Slots flexíveis',
      desc: 'Ajuste quando precisar'
    }
  ]

  const plans = [
    {
      name: 'Básico',
      price: '13/mês',
      features: ['3 GB RAM', '2 CPU Cores', '15 GB SSD', 'Processamento Básico'],
      grad: 'from-[#0F0F12] via-[#141416] to-[#0F0F12]',
      badge: null
    },
    {
      name: 'Avançado',
      price: '35/mês',
      features: ['8 GB RAM', '3 CPU Cores', '35 GB SSD', 'Processamento Avançado'],
      grad: 'from-[#141416] via-[#1C1C1F] to-[#141416]',
      badge: null
    },
    {
      name: 'Premium',
      price: '103/mês',
      features: ['12 GB RAM', '3 CPU Cores', '60 GB SSD', 'Processamento Premium'],
      grad: 'from-[#7649FE]/20 via-[#32018A] to-[#7649FE]/20',
      badge: (
        <span className="absolute top-4 right-4 px-2 py-1 bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-xs font-semibold text-white rounded-full flex items-center gap-1 shadow-md">
          <Sparkles className="w-3 h-3" />
          Mais popular
        </span>
      )
    },
    {
      name: 'Ultimate',
      price: '115/mês',
      features: ['24 GB RAM', '5 CPU Cores', '120 GB SSD', 'Processamento Ultimate'],
      grad: 'from-[#32018A] via-[#7649FE]/30 to-[#32018A]',
      badge: null
    }
  ]

  /* -------- markup -------- */
  return (
    <section className="relative bg-[var(--bg-deep)] py-20 overflow-hidden">
      {/* efeito de background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(118,73,254,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(140,221,4,0.08),transparent_50%)]" />
      </div>

      {/* partículas */}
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

      {/* -------- header -------- */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#7649FE]/10 to-[#9780FE]/10 backdrop-blur-sm border border-[#7649FE]/30 rounded-full px-4 py-2 mb-6">
            <Heart className="h-4 w-4 text-[#9780FE]" />
            <span className="text-sm font-medium text-[#9780FE]">
              Recursos Premium Incluídos
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Tudo o que seu servidor</span>
            <br />
            <span className="bg-gradient-to-r from-[#9780FE] via-[#7649FE] to-[#8CDD04] bg-clip-text text-transparent">
              Project Zomboid precisa
            </span>
          </h2>

          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
            Performance, estabilidade e suporte para a experiência de sobrevivência definitiva.
          </p>
        </div>

        {/* -------- main features -------- */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* card grande */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-8'
              }`}
          >
            <div className="relative bg-gradient-to-br from-[#0F0F12]/80 to-[#141416]/80 backdrop-blur-xl rounded-3xl border border-white/[0.06] p-8 shadow-2xl">
              <div key={activeFeature} className="animate-fadeIn">
                <div className="flex items-center space-x-4 mb-6">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${mainFeatures[activeFeature].gradient
                      } rounded-2xl flex items-center justify-center text-white shadow-lg`}
                  >
                    {mainFeatures[activeFeature].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {mainFeatures[activeFeature].title}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-2xl font-bold text-[#9780FE]">
                        {mainFeatures[activeFeature].stats.value}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {mainFeatures[activeFeature].stats.label}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
                  {mainFeatures[activeFeature].description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {mainFeatures[activeFeature].details.map((d, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#9780FE] flex-shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <button className="group flex items-center space-x-2 text-[#9780FE] hover:text-[#9780FE] font-semibold transition-colors">
                  <span>Saiba mais sobre este recurso</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* dots */}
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

          {/* lista lateral */}
          <div
            className={`transition-all duration-1000 delay-500 ${isVisible
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-8'
              }`}
          >
            <div className="space-y-4">
              {mainFeatures.map((f, idx) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFeature(idx)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${idx === activeFeature
                    ? 'bg-gradient-to-r from-[#7649FE]/10 to-[#9780FE]/10 border-[#7649FE]/30 shadow-lg shadow-[#7649FE]/10'
                    : 'bg-[var(--bg-surface)]/30 border-[rgba(255,255,255,0.1)]/50 hover:border-gray-600/50 hover:bg-[var(--bg-surface)]/50'
                    }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${idx === activeFeature
                        ? `bg-gradient-to-br ${f.gradient} text-white`
                        : 'bg-gray-700 text-[var(--text-secondary)]'
                        }`}
                    >
                      {f.icon}
                    </div>
                    <div className="flex-1">
                      <h4
                        className={`font-semibold ${idx === activeFeature
                          ? 'text-white'
                          : 'text-[var(--text-secondary)]'
                          }`}
                      >
                        {f.title}
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">{f.description}</p>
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

        {/* -------- recursos adicionais -------- */}
        <div
          className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              E muito mais incluído em todos os planos
            </h3>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              Recursos extras que garantem sua sobrevivência no apocalipse zumbi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((a, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-[#0F0F12]/50 to-[#141416]/50 backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 hover:border-[#7649FE]/30 hover:shadow-lg hover:shadow-[#7649FE]/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#7649FE]/10 to-[#9780FE]/10 rounded-xl flex items-center justify-center text-[#9780FE] group-hover:from-[#7649FE]/20 group-hover:to-[#9780FE]/20 transition-all duration-300">
                    {a.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white group-hover:text-[#9780FE] transition-colors">
                      {a.title}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">{a.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* -------- planos -------- */}
          <div className="text-center mt-16 mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Escolha seu Plano
            </h3>
            <p className="text-[var(--text-secondary)] mb-8">
              Encontre o equilíbrio perfeito entre custo e poder!
            </p>
          </div>

          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 max-w-7xl mx-auto mb-16">
            {plans.map((p, idx) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl p-7 border bg-gradient-to-br shadow-lg transition-all duration-300 ${p.grad} border-[rgba(255,255,255,0.1)] hover:scale-[1.04] hover:ring-2 hover:ring-[#7649FE]/30`}
              >
                {p.badge}
                <h4 className="text-2xl font-bold text-white mb-2">{p.name}</h4>
                <div className="mb-2">
                  <div className="text-3xl font-extrabold text-[#9780FE] whitespace-nowrap">
                    R$ {p.price}
                  </div>
                </div>
                <ul className="flex-1 space-y-2 mb-6 mt-2">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-[#9780FE] flex-shrink-0" />
                      <span className="text-base text-gray-200">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* LINKS – ajuste para seus produtos reais */}
                {idx === 0 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-peoject-zomboid/plano-basico"
                    className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
                {idx === 1 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-peoject-zomboid/plano-avancado"
                    className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
                {idx === 2 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-peoject-zomboid/plano-premium"
                    className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
                {idx === 3 && (
                  <a
                    href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-peoject-zomboid/plano-ultimate"
                    className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
                  >
                    Contratar
                  </a>
                )}
              </div>
            ))}

            {/* cartão personalizado */}
            <div className="relative overflow-visible flex flex-col rounded-3xl p-7 border bg-gradient-to-br from-purple-700/30 to-pink-700/30 shadow-lg border-[#7649FE]/30 hover:scale-[1.04] transition-all duration-300 hover:ring-2 hover:ring-[#7649FE]/30">
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#7649FE] to-[#9780FE] text-white px-4 py-1 text-xs font-bold shadow-lg select-none">
                Plano personalizado
              </span>
              <h4 className="text-2xl font-bold text-white mb-2">Personalize</h4>
              <div className="text-4xl font-extrabold text-[#9780FE] mb-2">Sob consulta</div>
              <p className="text-base text-gray-200 mb-6 mt-2">
                Nenhum dos planos atende sua necessidade?
                <br />
                <span className="font-bold text-[#9780FE]">Crie o seu plano!</span>
              </p>
              <a
                href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-peoject-zomboid/plano-personalizavel"
                className="mt-auto bg-gradient-to-r from-[#7649FE] to-[#5504DD] text-white py-3 rounded-xl font-bold shadow-inner shadow-[#32018A]/10 hover:from-[#5504DD] hover:to-[#32018A] transition-all duration-200 flex justify-center"
              >
                Customizar
              </a>
            </div>
          </div>
        </div>

        {/* -------- call to action final -------- */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="bg-[#141416]/40 backdrop-blur-sm border border-white/[0.06] rounded-xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Pronto para enfrentar o apocalipse?
                </h3>
                <p className="text-[var(--text-secondary)]">
                  Configure seu servidor Project Zomboid conosco e sobreviva com máxima performance.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://pixelhostbr.com/financeiro/index.php?rp=/store/hospedagem-peoject-zomboid" className="btn-primary btn-lg flex-1 flex justify-center">
                  Começar Agora
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* animação fadeIn */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </section>
  )
}
