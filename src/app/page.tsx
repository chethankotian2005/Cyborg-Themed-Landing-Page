import { TopNavBar } from "@/components/ui/TopNavBar";
import { Footer } from "@/components/ui/Footer";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import { HumanoidSvg } from "@/components/ui/HumanoidSvg";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { TerminalEmulator } from "@/components/ui/TerminalEmulator";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MemoryStick, Settings2, WifiHigh } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <TopNavBar />

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <ShaderBackground />
        
        <div className="container mx-auto px-grid-margin relative z-10 flex flex-col lg:flex-row justify-between items-center gap-[5%]">
          <div className="flex flex-col space-y-md w-full lg:w-[45%]">
            <div className="font-display-lg text-display-lg md:text-[80px] leading-none uppercase flex flex-col">
              <span className="text-on-surface">AUGMENT</span>
              <span className="text-on-surface-variant opacity-60">YOUR</span>
              <span className="text-primary-fixed-dim glitch-text glitch-active" data-text="REALITY">REALITY</span>
            </div>
            <p className="font-body-md max-w-[480px] text-[16px] leading-[1.7] whitespace-normal text-on-surface-variant mt-lg border-l-2 border-primary-fixed-dim pl-md">
              Seamless neural-machine interface protocols. Transcend biological limitations. Enter the next phase of human evolution with the NEXUS-7 core.
            </p>
            <div className="flex flex-wrap gap-md mt-xl">
              <button className="bg-primary-fixed-dim text-surface font-data-label text-data-label px-xl py-md uppercase tracking-widest hover:bg-primary-fixed transition-colors shadow-[0_0_20px_rgba(0,220,229,0.3)] cursor-pointer">
                INITIALIZE SEQUENCE
              </button>
              <button className="btn-ghost font-data-label text-data-label px-xl py-md uppercase tracking-widest bg-surface/40 backdrop-blur-sm cursor-pointer">
                VIEW SPECS
              </button>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-center items-center h-[600px] w-[50%] relative">
            {/* Data ID Tag */}
            <div className="absolute top-0 right-0 font-data-label text-data-value text-primary-fixed-dim bg-surface-variant/50 px-sm py-xs border border-primary-fixed-dim/30 z-20">
              REF.770-X // CYBORG_DIAGNOSTIC
            </div>
            <HumanoidSvg />
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <ScrollReveal>
        <section className="border-y border-[rgba(0,245,255,0.15)] bg-surface-container-lowest/80 backdrop-blur-md py-lg relative z-20">
          <div className="container mx-auto px-grid-margin">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
              <div className="flex flex-col border-l-[3px] border-l-[#00F5FF] pl-sm">
                <span className="font-data-label text-data-label text-on-surface-variant uppercase tracking-wider text-xs">Neural Latency</span>
                <span className="font-data-label font-bold text-headline-md text-primary-fixed-dim">0.3ms</span>
              </div>
              <div className="flex flex-col border-l-[3px] border-l-[#00F5FF] pl-sm">
                <span className="font-data-label text-data-label text-on-surface-variant uppercase tracking-wider text-xs">Sync Accuracy</span>
                <span className="font-data-label font-bold text-headline-md text-primary-fixed-dim">99.97%</span>
              </div>
              <div className="flex flex-col border-l-[3px] border-l-[#00F5FF] pl-sm">
                <span className="font-data-label text-data-label text-on-surface-variant uppercase tracking-wider text-xs">Active Nodes</span>
                <span className="font-data-label font-bold text-headline-md text-primary-fixed-dim">4.2M</span>
              </div>
              <div className="flex flex-col border-l-[3px] border-l-[#00F5FF] pl-sm">
                <span className="font-data-label text-data-label text-on-surface-variant uppercase tracking-wider text-xs">System Uptime</span>
                <span className="font-data-label font-bold text-headline-md text-primary-fixed-dim">99.999%</span>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Features Grid */}
      <ScrollReveal>
        <section className="py-24 container mx-auto px-grid-margin relative">
          <div className="mb-xl">
            <h2 className="font-display-lg text-headline-md text-on-surface uppercase border-b border-outline-variant/30 pb-sm inline-block">Core Augments</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-grid-gutter">
            <FeatureCard 
              id="AUG-01"
              icon={<MemoryStick size={40} />}
              title="Neural Sync"
              description="Direct cortex integration. Thought-to-action translation with near-zero degradation."
            />
            <FeatureCard 
              id="AUG-02"
              icon={<Settings2 size={40} />}
              title="Exo-Skeleton"
              description="Carbon-nanotube reinforced structural augmentation. 400% increase in baseline physical output."
            />
            <FeatureCard 
              id="AUG-03"
              icon={<WifiHigh size={40} />}
              title="Data Bridge"
              description="Secure, encrypted connection to the Nexus-Net global grid. Instantaneous data retrieval."
            />
          </div>
        </section>
      </ScrollReveal>

      {/* Immersive Terminal Section */}
      <ScrollReveal>
        <section className="py-32 relative flex flex-col items-center justify-center bg-surface-container-lowest/50 border-y border-[rgba(0,245,255,0.15)] overflow-hidden">
          <TerminalEmulator />
        </section>
      </ScrollReveal>

      {/* CTA Section */}
      <ScrollReveal>
        <section className="py-32 relative text-center overflow-hidden bg-gradient-to-b from-surface to-surface-container-low">
          <div className="orbs-bg">
            <div className="orb-cyan"></div>
            <div className="orb-green"></div>
          </div>
          
          <div className="container mx-auto px-grid-margin relative z-10">
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-lg">READY TO EVOLVE?</h2>
            <p className="font-body-md text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-xl">
              The flesh is weak. The code is eternal. Begin your augmentation process today and join the top 1% of enhanced operatives.
            </p>
            <button 
              className="bg-transparent border-2 border-[#00F5FF] text-[#00F5FF] font-data-label text-data-label px-xl py-lg uppercase tracking-widest hover:bg-[#00F5FF] hover:text-[#050A0E] hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] transition-all duration-300 ease-in-out text-lg cursor-pointer"
              style={{ textShadow: "0 0 12px #00F5FF" }}
            >
              BEGIN AUGMENTATION
            </button>
          </div>
        </section>
      </ScrollReveal>

      <Footer />
    </main>
  );
}
