import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import FeatureCard from "@/components/FeatureCard";
import { impactStats, features, howItWorks } from "@/data/mockData";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-courtroom.jpg";
import step1Img from "@/assets/file-report.jpg";
import step2Img from "@/assets/ai-analysis.jpg";
import step3Img from "@/assets/generate-fir.jpg";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative text-primary-foreground py-24 px-6 overflow-hidden">
        <img src={heroImg} alt="Courtroom interior" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-brown-dark/80" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
            INTELLIGENT LEGAL ASSISTANCE IN ACTION
          </h1>
          <p className="text-lg text-silver max-w-2xl mx-auto mb-8 leading-relaxed">
            Empowering law enforcement with AI-driven crime classification, IPC mapping, and automated FIR generation for faster, accurate justice delivery.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-brown-primary text-primary-foreground px-8 py-3 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Login to System
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-brown-dark text-center mb-10">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {impactStats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-brown-dark text-center mb-10">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-brown-dark text-center mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((item, i) => {
              const stepImages = [step1Img, step2Img, step3Img];
              return (
                <div key={item.step} className="text-center">
                  <div className="w-24 h-24 rounded-xl overflow-hidden mx-auto mb-4">
                    <img src={stepImages[i]} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-brown-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-brown-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown-dark text-primary-foreground py-10 px-6 mt-auto">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-silver/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-silver">© 2024 LegalSarthi. All rights reserved.</p>
            <p className="text-sm text-silver">An initiative for smarter law enforcement.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
