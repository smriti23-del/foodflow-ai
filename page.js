import ProductForm from "./components/ProductForm";
import {
  Leaf,
  ArrowUpRight,
  ArrowRight,
  Factory,
  BrainCircuit,
  ShieldCheck,
  Recycle,
  Sparkles,
  FlaskConical,
  Activity,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Factory,
    title: "Process Intelligence",
    description:
      "Explore structured processing workflows from raw materials to finished products.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Equipment Insights",
    description:
      "Understand the machinery, technology and purpose behind every processing stage.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Quality Intelligence",
    description:
      "Discover important quality checkpoints and understand product characteristics.",
  },
  {
    number: "04",
    icon: Recycle,
    title: "Sustainable Processing",
    description:
      "Explore opportunities to reduce waste and utilize food processing by-products.",
  },
];

const stages = [
  { number: "01", title: "Raw Material", detail: "Fresh mangoes" },
  { number: "02", title: "Preparation", detail: "Sorting & washing" },
  { number: "03", title: "Processing", detail: "Pulp extraction" },
  { number: "04", title: "Final Product", detail: "Mango juice" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8f2] text-[#173b2b]">

      {/* NAVIGATION */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">

        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174b35] text-white">
            <Leaf size={23} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            FoodFlow<span className="text-[#6b9d56]">.</span>
            <span className="ml-1 text-sm font-medium text-[#789080]">
              AI
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-9 text-sm font-medium text-[#617569] md:flex">
          <a href="#home" className="transition hover:text-[#174b35]">
            Home
          </a>
          <a href="#features" className="transition hover:text-[#174b35]">
            Features
          </a>
          <a href="#about" className="transition hover:text-[#174b35]">
            About
          </a>
        </div>

        <a
          href="#generator"
          className="flex items-center gap-2 rounded-full bg-[#174b35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#286548]"
        >
          Get Started <ArrowUpRight size={17} />
        </a>

      </nav>

      {/* HERO */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 md:grid-cols-2 md:px-10 md:pb-32 md:pt-24"
      >

        <div>

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce6d8] bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#477b50]">
            <Sparkles size={15} />
            INTELLIGENCE FOR FOOD PROCESSING
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight text-[#173b2b] md:text-7xl">
            Make food
            <br />
            processing
            <br />
            <span className="text-[#78a65d]">smarter.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#718076] md:text-lg">
            Turn food product ideas into intelligent processing workflows.
            Understand the science, discover the equipment and explore
            sustainable solutions with AI.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#generator"
              className="flex items-center gap-3 rounded-full bg-[#174b35] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#174b35]/10 transition hover:-translate-y-1 hover:bg-[#286548]"
            >
              Explore FoodFlow <ArrowRight size={18} />
            </a>

            <a
              href="#features"
              className="rounded-full border border-[#dce4d9] px-7 py-4 text-sm font-semibold text-[#45614e] transition hover:bg-white"
            >
              Discover Features
            </a>

          </div>

          <div className="mt-12 flex items-center gap-3 text-sm text-[#839087]">
            <div className="flex -space-x-2">
              <span className="h-3 w-3 rounded-full border-2 border-[#f7f8f2] bg-[#80a96b]" />
              <span className="h-3 w-3 rounded-full border-2 border-[#f7f8f2] bg-[#b7c99e]" />
              <span className="h-3 w-3 rounded-full border-2 border-[#f7f8f2] bg-[#174b35]" />
            </div>
            Designed for smarter food innovation
          </div>

        </div>

        {/* PROCESS VISUAL */}
        <div className="relative mx-auto w-full max-w-xl">

          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#dcebd1] blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-[#e4ebd8] blur-3xl" />

          <div className="relative rounded-[28px] border border-[#e3e9df] bg-white p-6 shadow-[0_25px_80px_rgba(29,67,43,0.09)] md:p-8">

            <div className="flex items-center justify-between border-b border-[#edf0e9] pb-5">

              <div>
                <p className="text-xs font-semibold tracking-widest text-[#8b9b8e]">
                  PROCESS OVERVIEW
                </p>
                <h3 className="mt-2 text-xl font-bold">
                  Mango Juice
                </h3>
              </div>

              <div className="rounded-xl bg-[#edf5e9] p-3 text-[#5b9250]">
                <FlaskConical size={25} />
              </div>

            </div>

            <div className="my-7 rounded-2xl bg-[#f4f7ef] p-5">

              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#31553d]">
                  Processing Workflow
                </span>
                <span className="rounded-full bg-[#e0edd9] px-3 py-1 text-xs font-semibold text-[#56804b]">
                  Example
                </span>
              </div>

              <div className="space-y-5">

                {stages.map((stage, index) => (
                  <div key={stage.number} className="relative flex items-center gap-4">

                    {index !== stages.length - 1 && (
                      <div className="absolute left-[17px] top-10 h-9 w-px bg-[#cbdcc4]" />
                    )}

                    <div className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#174b35] text-xs font-bold text-white">
                      {stage.number}
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#294a34]">
                        {stage.title}
                      </p>
                      <p className="mt-1 text-xs text-[#8a988b]">
                        {stage.detail}
                      </p>
                    </div>

                    <ChevronRight size={17} className="text-[#9cad98]" />

                  </div>
                ))}

              </div>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="rounded-xl border border-[#e8eee5] p-4">
                <Activity size={20} className="text-[#719c5d]" />
                <p className="mt-3 text-xs text-[#89968a]">Process stages</p>
                <p className="mt-1 text-xl font-bold">04</p>
              </div>

              <div className="rounded-xl border border-[#e8eee5] p-4">
                <Recycle size={20} className="text-[#719c5d]" />
                <p className="mt-3 text-xs text-[#89968a]">Focus</p>
                <p className="mt-1 text-xl font-bold">Sustainability</p>
              </div>

            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#89968a]">
              <Sparkles size={14} className="text-[#78a65d]" />
              Illustrative AI-generated workflow preview
            </div>

          </div>
        </div>

      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-[#e6eae1] bg-white/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-9 text-center md:grid-cols-4 md:px-10">

          <div>
            <p className="text-lg font-bold">Food Science</p>
            <p className="mt-1 text-xs text-[#89968a]">Scientific understanding</p>
          </div>

          <div>
            <p className="text-lg font-bold">AI Technology</p>
            <p className="mt-1 text-xs text-[#89968a]">Intelligent assistance</p>
          </div>

          <div>
            <p className="text-lg font-bold">Engineering</p>
            <p className="mt-1 text-xs text-[#89968a]">Process understanding</p>
          </div>

          <div>
            <p className="text-lg font-bold">Sustainability</p>
            <p className="mt-1 text-xs text-[#89968a]">Smarter resource use</p>
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">

        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#79a361]">
            THE FOODFLOW ECOSYSTEM
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Everything behind
            <br />
            <span className="text-[#78a65d]">better food processing.</span>
          </h2>

          <p className="mt-5 leading-8 text-[#7b887d]">
            From understanding individual processing stages to exploring
            sustainable production, bring food technology knowledge together.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group rounded-2xl border border-[#e5eae1] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#a9c49a] hover:shadow-xl hover:shadow-[#174b35]/5"
              >

                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-[#edf4e9] p-3 text-[#54834b]">
                    <Icon size={24} />
                  </div>

                  <span className="text-xs font-semibold text-[#a7b3a5]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#849086]">
                  {feature.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#628c53]">
                  Explore <ArrowUpRight size={16} />
                </div>

              </div>
            );
          })}

        </div>

      </section>

      {/* GENERATOR CTA */}
      <section id="start" className="px-6 pb-24 md:px-10 md:pb-32">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#174b35] px-8 py-16 text-center text-white md:px-20 md:py-24">

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-48 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <Sparkles size={27} className="text-[#b8df9e]" />
            </div>

            <p className="mt-7 text-xs font-bold tracking-[0.2em] text-[#b8df9e]">
              YOUR NEXT IDEA STARTS HERE
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Have a food product in mind?
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-white/70">
              Turn your idea into an intelligent processing workflow.
              Discover how food science and AI can work together.
            </p>

            <a
              href="#generator"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#c6e6a9] px-7 py-4 text-sm font-bold text-[#174b35] transition hover:bg-white"
            >
              Explore FoodFlow <ArrowRight size={18} />
            </a>
          </div>

        </div>

      </section>
      <ProductForm />

      {/* FOOTER */}
      <footer id="about" className="border-t border-[#e5eae1] bg-white">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-8 text-center md:flex-row md:px-10 md:text-left">

          <div className="flex items-center gap-2 font-bold">
            <Leaf size={21} className="text-[#639454]" />
            FoodFlow AI
          </div>

          <p className="text-xs text-[#89968a]">
            Making food processing easier to understand.
          </p>

          <p className="text-xs text-[#a0aaa0]">
            © 2026 FoodFlow AI
          </p>

        </div>

      </footer>

    </main>
  );
}