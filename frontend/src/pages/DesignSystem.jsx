import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const ShowcaseRow = ({ children }) => (
  <div className="flex flex-wrap items-center gap-4">{children}</div>
);

const Token = ({ name, value, style }) => (
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 rounded-lg glass-premium flex items-center justify-center text-sm font-semibold text-[#A1A1AA]"> </div>
    <div>
      <div className="text-sm text-[#A1A1AA]">{name}</div>
      <div className="font-mono text-sm text-white">{value}</div>
    </div>
  </div>
);

const TypographySample = ({ size, weight, label }) => (
  <div className="mb-4">
    <div className={`text-${size} font-${weight} text-white`}>{label}</div>
    <div className="text-sm text-[#A1A1AA]">The quick brown fox — responsive scale</div>
  </div>
);

const DesignSystem = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Design System — Dark Luxury</h1>
            <p className="text-sm text-[#A1A1AA] mt-2">Tokens, components and responsive examples (Satoshi/Geist support available).</p>
          </div>
          <div className="text-sm text-[#A1A1AA]">Preview • Responsive • Accessible</div>
        </header>

        {/* Tokens */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Color & Tokens</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 glass-light">
              <div className="mb-4 text-sm text-[#A1A1AA]">Primary</div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg" style={{ background: 'var(--bg)', border: '1px solid rgba(255,255,255,0.06)' }} />
                <div className="text-white font-semibold">--bg</div>
                <div className="text-sm text-[#A1A1AA]">#000000</div>
              </div>
            </Card>

            <Card className="p-6 glass-light">
              <div className="mb-4 text-sm text-[#A1A1AA]">Accent</div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg" style={{ background: 'var(--accent)' }} />
                <div className="text-white font-semibold">--accent</div>
                <div className="text-sm text-[#A1A1AA]">#3B82F6</div>
              </div>
            </Card>

            <Card className="p-6 glass-light">
              <div className="mb-4 text-sm text-[#A1A1AA]">Muted</div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg" style={{ background: 'var(--muted)' }} />
                <div className="text-white font-semibold">--muted</div>
                <div className="text-sm text-[#A1A1AA]">#A1A1AA</div>
              </div>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Typography</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Display</div>
              <div className="text-4xl font-black">Display / Headline</div>
              <div className="text-sm text-[#A1A1AA] mt-3">Inter (fallbacks) — replace with Satoshi/Geist if available</div>
            </Card>

            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Heading / Body</div>
              <div className="text-xl font-semibold">Heading 1</div>
              <div className="text-base text-[#A1A1AA] mt-3">Body / UI text — contrast optimized</div>
            </Card>

            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Monospace</div>
              <div className="font-mono text-base">console.log('focuszen')</div>
            </Card>
          </div>
        </section>

        {/* Components */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Buttons</div>
              <ShowcaseRow>
                <Button variant="primary" size="sm">Primary</Button>
                <Button variant="primary" size="md" glow>Primary + Glow</Button>
                <Button variant="ghost" size="md">Ghost</Button>
                <Button variant="outline" size="md">Outline</Button>
              </ShowcaseRow>
            </Card>

            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Cards & Elevation</div>
              <div className="space-y-4">
                <Card variant="default">Default card — glass effect, rounded 12px</Card>
                <Card variant="glow">Glowing card — subtle blue glow on hover</Card>
                <Card variant="gradient">Accent border variant</Card>
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Form Elements</div>
              <div className="space-y-3">
                <input className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-white" placeholder="Input / search" />
                <textarea className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-white" rows={3} placeholder="Textarea" />
                <div className="flex gap-3">
                  <Button variant="primary">Submit</Button>
                  <Button variant="ghost">Cancel</Button>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-4 text-sm text-[#A1A1AA]">Spacing & Grid</div>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg glass">8px</div>
                <div className="p-4 rounded-lg glass">16px</div>
                <div className="p-4 rounded-lg glass">24px</div>
              </div>
            </Card>
          </div>
        </section>

        {/* Responsive preview */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Responsive QA</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="text-sm text-[#A1A1AA] mb-4">Mobile (375×812)</div>
              <div className="w-full h-60 rounded-lg bg-black/60 border border-white/6 flex items-center justify-center text-sm text-[#A1A1AA]">Compact layout</div>
            </Card>

            <Card className="p-6">
              <div className="text-sm text-[#A1A1AA] mb-4">Tablet (768×1024)</div>
              <div className="w-full h-60 rounded-lg bg-black/60 border border-white/6 flex items-center justify-center text-sm text-[#A1A1AA]">Two column</div>
            </Card>

            <Card className="p-6">
              <div className="text-sm text-[#A1A1AA] mb-4">Desktop (1440×900)</div>
              <div className="w-full h-60 rounded-lg bg-black/60 border border-white/6 flex items-center justify-center text-sm text-[#A1A1AA]">Three column</div>
            </Card>
          </div>
        </section>

        <footer className="pt-12 text-center text-sm text-[#A1A1AA]">Design System • Dark Luxury • Ready for production</footer>
      </div>
    </div>
  );
};

export default DesignSystem;
