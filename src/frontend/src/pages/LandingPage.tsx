import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { ASSET_PATHS, getCategoryName } from '../lib/assetPaths';
import { Sparkles, Trophy, BookOpen, Award, Zap, Target } from 'lucide-react';

const careerPaths = [
  {
    name: 'AI & Data Science',
    icon: ASSET_PATHS.icons.ai,
    description: 'Master Python, ML, Deep Learning, and NLP',
    skillCount: '25+ skills',
  },
  {
    name: 'Software Development',
    icon: ASSET_PATHS.icons.software,
    description: 'Build web apps with React, Node.js, and APIs',
    skillCount: '30+ skills',
  },
  {
    name: 'Game Development',
    icon: ASSET_PATHS.icons.game,
    description: 'Create games with Unity, Unreal, and C++',
    skillCount: '20+ skills',
  },
  {
    name: 'Cybersecurity',
    icon: ASSET_PATHS.icons.security,
    description: 'Learn ethical hacking and security practices',
    skillCount: '15+ skills',
  },
  {
    name: 'Robotics & IoT',
    icon: ASSET_PATHS.icons.robotics,
    description: 'Build IoT systems with Arduino and sensors',
    skillCount: '15+ skills',
  },
];

const features = [
  {
    icon: BookOpen,
    title: '100+ Skills',
    description: 'Comprehensive skill catalog from beginner to pro level',
  },
  {
    icon: Zap,
    title: 'XP & Leveling',
    description: 'Gamified learning with rewards and progression',
  },
  {
    icon: Award,
    title: 'Verified Certificates',
    description: 'Earn certificates with unique verification IDs',
  },
  {
    icon: Target,
    title: 'Job Readiness',
    description: 'Track your readiness for high-tech companies',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { login, identity } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate({ to: '/dashboard' });
    } else {
      login();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url(${ASSET_PATHS.hero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-pulse">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Learning Platform</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
            SkillForge AI
          </h1>
          
          <p className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Learn. Build. Prove. Get Hired.
          </p>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Master 100+ future-ready skills, complete real-world projects, and build your path to high-tech companies.
          </p>
          
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Start Learning Free'}
          </Button>
        </div>
      </section>

      {/* Career Paths Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Career Path</h2>
            <p className="text-muted-foreground text-lg">
              Explore 5 domains with comprehensive skill tracks
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {careerPaths.map((path) => (
              <div
                key={path.name}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img src={path.icon} alt={path.name} className="w-12 h-12" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-center">{path.name}</h3>
                <p className="text-sm text-muted-foreground mb-3 text-center">{path.description}</p>
                <div className="text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {path.skillCount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why SkillForge AI?</h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to become job-ready
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-chart-1/20 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-chart-1/10 to-chart-2/10">
        <div className="container mx-auto px-4 text-center">
          <Trophy className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Future?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of learners mastering skills for high-tech careers
          </p>
          <Button
            size="lg"
            onClick={handleGetStarted}
            className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {isAuthenticated ? 'Continue Learning' : 'Get Started Now'}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} SkillForge AI. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'skillforge-ai'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
