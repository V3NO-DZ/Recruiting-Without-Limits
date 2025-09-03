import React, { useState } from 'react';
import { ArrowRight, Zap, TrendingUp, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import Header from '../components/Header';
import FeatureCard from '../components/FeatureCard';
import AIRecommender from '../components/AIRecommender';
import CommunityCard from '../components/CommunityCard';

const Index = () => {
  const [currentSection, setCurrentSection] = useState('home');

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header onNavigate={handleNavigate} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <section id="home" className="py-16 sm:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-display text-foreground mb-6">
              Recruiting Without Limits.
            </h1>
            <h2 className="text-hero text-muted-foreground mb-8">
              Speed and Scale.
            </h2>

            <p className="text-body-large text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              We're building a new model for recruitment. One that combines revenue sharing,
              a marketing engine, a competitive broker community, and an AI-driven learning platform.
              This is recruitment rewritten for the modern era.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => handleNavigate('features')}
                className="btn-primary group"
              >
                Explore Features
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleNavigate('ai')}
                className="btn-secondary"
              >
                View AI Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 sm:py-24">
          <div className="text-center mb-16">
            <h3 className="text-section text-foreground mb-4">
              Core Features
            </h3>
            <p className="text-body text-muted-foreground max-w-2xl mx-auto">
              Built for modern recruitment challenges with transparency and scalability at the core.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard
              title="Revenue Sharing"
              description="A transparent model that rewards contributors and brokers based on performance and value delivered to the network."
            />
            <FeatureCard
              title="Marketing Engine"
              description="Advanced tools to amplify job postings and attract top talent at scale through targeted campaigns."
            />
            <FeatureCard
              title="Broker Community"
              description="Competitive community features for collaboration, knowledge sharing, and role discovery across the network."
            />
          </div>
        </section>

        {/* AI & Community Section */}
        <section id="ai" className="py-16 sm:py-24">
          <div className="text-center mb-16">
            <h3 className="text-section text-foreground mb-4">
              AI & Community — Future Vision
            </h3>
            <p className="text-body text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Below are interactive mockups showing how an AI-driven recommender and community elements
              might appear in future iterations. These demos illustrate our vision for intelligent,
              community-driven recruitment.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <AIRecommender />
            <CommunityCard />
          </div>

          {/* Future Improvements Section */}
          <div className="mt-16 p-8 bg-secondary/30 border border-border rounded-lg">
            <h4 className="text-xl font-semibold text-foreground mb-6 text-center">
              Future Enhancements
            </h4>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h5 className="font-semibold text-foreground mb-2">AI Matching</h5>
                <p className="text-body-small text-muted-foreground">
                  Advanced ML algorithms for precise candidate-role matching
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h5 className="font-semibold text-foreground mb-2">Social Features</h5>
                <p className="text-body-small text-muted-foreground">
                  Professional networking and referral systems
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h5 className="font-semibold text-foreground mb-2">Analytics</h5>
                <p className="text-body-small text-muted-foreground">
                  Real-time insights and performance tracking
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center text-body-small text-muted-foreground">
            © 2025 Recruiting Without Limits — Professional Demo Application
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;