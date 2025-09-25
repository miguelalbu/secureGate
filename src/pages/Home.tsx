import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Car, Smartphone, Lock, Clock, Users, CheckCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        <div className="container relative z-10 text-center max-w-4xl">
          <div className="animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-glow">
                <Shield className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Abertura Inteligente de{' '}
              <span className="gradient-hero bg-clip-text text-transparent">
                Portões
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Sistema avançado de reconhecimento de placas veiculares para acesso 
              automatizado e seguro em residências e condomínios.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="hero" size="xl">
                <Link to="/login">
                  Entrar no Sistema
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="#como-funciona">Saiba Mais</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Funciona</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tecnologia de ponta para reconhecimento automático de placas veiculares
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Car,
                title: 'Detecção da Placa',
                description: 'Câmeras de alta resolução identificam e capturam a placa do veículo automaticamente.'
              },
              {
                icon: Smartphone,
                title: 'Processamento IA',
                description: 'Inteligência artificial processa a imagem e compara com a base de dados autorizada.'
              },
              {
                icon: Lock,
                title: 'Acesso Liberado',
                description: 'Portão abre automaticamente para veículos autorizados em segundos.'
              }
            ].map((step, index) => (
              <Card key={index} className="gradient-card shadow-card border-0 animate-scale-in hover:shadow-glow transition-smooth">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary">
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Principais Vantagens</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Segurança, praticidade e tecnologia trabalhando juntas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Máxima Segurança',
                description: 'Controle total de acesso com registro detalhado de todos os veículos.'
              },
              {
                icon: Clock,
                title: 'Economia de Tempo',
                description: 'Acesso instantâneo sem necessidade de parar ou abrir janelas.'
              },
              {
                icon: Users,
                title: 'Múltiplos Usuários',
                description: 'Gerenciamento de diversos veículos e moradores em um só sistema.'
              },
              {
                icon: Smartphone,
                title: 'Controle Remoto',
                description: 'Monitore e gerencie o sistema através do seu smartphone.'
              },
              {
                icon: CheckCircle,
                title: 'Alta Precisão',
                description: 'Reconhecimento de placas com 99.9% de precisão mesmo com chuva.'
              },
              {
                icon: Lock,
                title: 'Backup de Energia',
                description: 'Sistema funciona mesmo em falta de energia com bateria de emergência.'
              }
            ].map((feature, index) => (
              <div key={index} className="animate-fade-in hover:scale-105 transition-bounce">
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg gradient-security flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 gradient-hero text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Modernizar seu Acesso?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Experimente o futuro da segurança residencial com nosso sistema 
              de reconhecimento de placas veiculares.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="secondary" size="xl" className="bg-white text-primary hover:bg-white/90">
                <Link to="/login">
                  Acessar Sistema
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}