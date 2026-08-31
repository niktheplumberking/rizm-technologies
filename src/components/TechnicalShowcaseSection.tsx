import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Folder,
  FolderOpen,
  FileCode,
  FileJson,
  FileText,
  ChevronRight,
  ChevronDown,
  Play,
  Bug,
  Terminal as TerminalIcon,
  Layers,
  Settings,
  Search,
  GitBranch,
  Copy,
  Check,
  Cpu,
  ShieldCheck,
  Zap,
  Boxes,
  Code2,
  Workflow,
  Sparkles,
} from 'lucide-react';
import { LanguageType } from './Navbar';

interface TechnicalShowcaseSectionProps {
  lang?: LanguageType;
}

interface FileTreeItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  icon?: 'code' | 'json' | 'config' | 'python' | 'ts';
  children?: FileTreeItem[];
  codeSnippet?: {
    filename: string;
    language: string;
    lines: string[];
    highlightLine?: number;
  };
}

interface StepData {
  id: string;
  category: 'past-work' | 'how-we-work';
  tag: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  activeFileId: string;
  ideBadge: string;
  techStack: string[];
}

export const TechnicalShowcaseSection: React.FC<TechnicalShowcaseSectionProps> = ({
  lang = 'en',
}) => {
  const isArabic = lang === 'ar';
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Section Steps: 2 Past Work + 4 How We Work
  const steps: StepData[] = [
    {
      id: 'step-1',
      category: 'past-work',
      tag: 'CASE STUDY 01',
      title: 'Saudi Enterprise FinTech Infrastructure',
      titleAr: 'البنية التحتية للمؤسسات المالية السعودية',
      description:
        'Engineered an ultra low-latency banking engine handling 45,000+ RPS with automated ZATCA Phase-2 cryptographic stamping and instant reconciliation.',
      descriptionAr:
        'بناء وتطوير محرك مصرفي فائق السرعة يعالج أكثر من 45,000 طلب/ثانية مع ربط زاتكا للمرحلة الثانية والمطابقة الفورية.',
      activeFileId: 'zatca_worker',
      ideBadge: 'Rust / TypeScript',
      techStack: ['ZATCA API', 'Rust', 'Kafka', 'PostgreSQL', 'Redis'],
    },
    {
      id: 'step-2',
      category: 'past-work',
      tag: 'CASE STUDY 02',
      title: 'Spatial Web & 3D Interactive Platform',
      titleAr: 'منصة الويب التفاعلية ثلاثية الأبعاد',
      description:
        'Designed custom WebGL shader pipelines and real-time physics simulations enabling immersive 3D digital experiences with 60 FPS on mobile devices.',
      descriptionAr:
        'تصميم وبناء مسارات معالجة WebGL مخصصة ومحاكاة فيزيائية فورية لتجارب رقمية ثلاثية الأبعاد بسرعة 60 إطاراً على الهواتف.',
      activeFileId: 'cube_shader',
      ideBadge: 'GLSL / Three.js',
      techStack: ['Three.js', 'GLSL', 'WebGL 2.0', 'React 18', 'Tailwind'],
    },
    {
      id: 'step-3',
      category: 'how-we-work',
      tag: 'METHODOLOGY 01',
      title: 'Zero-Latency Microservices & Edge Routing',
      titleAr: 'معمارية الخدمات المصغرة والتوجيه الطرفي الفوري',
      description:
        'We decouple critical workflows into edge-deployed micro-workers located directly inside Saudi data centers (Riyadh & Jeddah regions) for sub-15ms response times.',
      descriptionAr:
        'نقوم بفصل المسارات الحرجة إلى عمال معالجة طرفية داخل مراكز البيانات السعودية (الرياض وجدة) لضمان استجابة أقل من 15 مللي ثانية.',
      activeFileId: 'edge_router',
      ideBadge: 'Edge Worker',
      techStack: ['Cloudflare Workers', 'gRPC', 'Envoy', 'Terraform'],
    },
    {
      id: 'step-4',
      category: 'how-we-work',
      tag: 'METHODOLOGY 02',
      title: 'Automated CI/CD & Cryptographic Testing',
      titleAr: 'الأتمتة المستمرة والاختبارات التشفيرية الصارمة',
      description:
        'Every pull request undergoes deterministic stress-testing, automated vulnerability scanning, and schema migration dry-runs before touching production.',
      descriptionAr:
        'تخضع كل مراجعة برمجية لاختبارات ضغط دقيقة، وفحص أمني مؤتمت، ومحاكاة لترقية قواعد البيانات قبل الوصول للإنتاج.',
      activeFileId: 'cicd_pipeline',
      ideBadge: 'GitHub Actions',
      techStack: ['Docker', 'K8s', 'SonarQube', 'Playwright'],
    },
    {
      id: 'step-5',
      category: 'how-we-work',
      tag: 'METHODOLOGY 03',
      title: 'Autonomous AI Copilots & Data Pipelines',
      titleAr: 'وكلاء الذكاء الاصطناعي وخطوط معالجة البيانات',
      description:
        'We integrate domain-specific AI models that autonomously digest organizational data, automate document processing, and trigger transactional workflows.',
      descriptionAr:
        'دمج نماذج ذكاء اصطناعي مخصصة تفهم بيانات المؤسسة، وتؤتمت معالجة المستندات، وتطلق الإجراءات التجارية دون تدخل بشري.',
      activeFileId: 'ai_copilot',
      ideBadge: 'Gemini / PyTorch',
      techStack: ['Gemini 2.5', 'FastAPI', 'PgVector', 'LangChain'],
    },
  ];

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = steps[activeStepIndex];

  // Code definitions for files
  const fileContentsMap: Record<string, { filename: string; language: string; lines: string[]; highlightLine?: number }> = {
    zatca_worker: {
      filename: 'zatca_worker.rs',
      language: 'rust',
      lines: [
        'use zatca_core::{Invoice, CryptographicStamp, QrGenerator};',
        'use tokio::sync::mpsc;',
        '',
        'pub async fn process_invoice_batch(invoices: Vec<Invoice>) -> Result<BatchSummary, ZatcaError> {',
        '    let mut stream = mpsc::channel(1024);',
        '    for invoice in invoices {',
        '        let csr_hash = invoice.compute_sha256_hash()?;',
        '        let stamped = CryptographicStamp::sign_with_private_key(&csr_hash, &ENV.KSA_PRIVATE_KEY)?;',
        '        let qr_payload = QrGenerator::encode_phase2_tlv(&stamped)?;',
        '        stream.send((stamped, qr_payload)).await?;',
        '    }',
        '    // Verified: 0.8ms average execution per certificate',
        '    Ok(BatchSummary::success(invoices.len()))',
        '}',
      ],
      highlightLine: 7,
    },
    cube_shader: {
      filename: 'cube_shader.glsl',
      language: 'glsl',
      lines: [
        'precision highp float;',
        'varying vec2 vUv;',
        'varying vec3 vNormal;',
        'uniform float uTime;',
        'uniform vec3 uColor;',
        '',
        'void main() {',
        '    vec3 lightDir = normalize(vec3(1.0, 2.0, 3.0));',
        '    float diffuse = max(dot(vNormal, lightDir), 0.0);',
        '    vec3 purpleAura = vec3(0.545, 0.361, 0.965);',
        '    float rim = 1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);',
        '    vec3 finalColor = mix(uColor, purpleAura, pow(rim, 3.0));',
        '    gl_FragColor = vec4(finalColor * (diffuse + 0.35), 1.0);',
        '}',
      ],
      highlightLine: 10,
    },
    edge_router: {
      filename: 'edge_router.ts',
      language: 'typescript',
      lines: [
        'import { createEdgeRouter, Hono } from "rizm-edge";',
        'import { verifySaudiTenant } from "./middleware/auth";',
        '',
        'const app = new Hono();',
        '',
        'app.use("*", verifySaudiTenant({ allowedRegions: ["sa-central-1", "sa-west-1"] }));',
        '',
        'app.post("/api/v1/checkout", async (c) => {',
        '  const { cartId, currency } = await c.req.json();',
        '  const latencyStart = performance.now();',
        '  const gateway = await routeToLowestLatencyNode(c.env.DATACENTERS);',
        '  return c.json({ status: "AUTHORIZED", latencyMs: performance.now() - latencyStart });',
        '});',
      ],
      highlightLine: 8,
    },
    cicd_pipeline: {
      filename: 'deploy-saudi.yml',
      language: 'yaml',
      lines: [
        'name: Production Deploy (Riyadh Cluster)',
        'on:',
        '  push:',
        '    branches: [ main ]',
        '',
        'jobs:',
        '  audit-and-deploy:',
        '    runs-on: self-hosted-saudi',
        '    steps:',
        '      - name: Validate ZATCA & Security Posture',
        '        run: npx rizm-guard --strict --compliance=ksa-cyber',
        '      - name: Deploy Zero-Downtime Blue/Green Pods',
        '        run: kubectl rollout restart deployment/rizm-core-api',
      ],
      highlightLine: 10,
    },
    ai_copilot: {
      filename: 'copilot_agent.py',
      language: 'python',
      lines: [
        'from rizm_ai import AutonomousAgent, GoogleGenAI',
        'from db.vector_store import pgvector_search',
        '',
        'class EnterpriseCopilot(AutonomousAgent):',
        '    def __init__(self, tenant_id: str):',
        '        self.model = GoogleGenAI(model="gemini-2.5-flash")',
        '        self.context = pgvector_search.load_saudi_regulations(tenant_id)',
        '',
        '    async def execute_task(self, prompt: str) -> dict:',
        '        plan = await self.model.generate_action_plan(prompt, self.context)',
        '        return await self.dispatch_secure_rpc(plan)',
      ],
      highlightLine: 9,
    },
  };

  // State for interactive code file selection
  const [selectedFileKey, setSelectedFileKey] = useState<string>('zatca_worker');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    root: true,
    src: true,
    services: true,
    pipelines: true,
  });

  const [activeTabCode, setActiveTabCode] = useState<string>('zatca_worker');
  const [contextMenuOpen, setContextMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string | null>(null);

  // Sync active file when step changes
  useEffect(() => {
    setSelectedFileKey(currentStep.activeFileId);
    setActiveTabCode(currentStep.activeFileId);
  }, [activeStepIndex]);

  const toggleFolder = (folderKey: string) => {
    setOpenFolders((prev) => ({ ...prev, [folderKey]: !prev[folderKey] }));
  };

  const handleSelectFile = (fileKey: string) => {
    setSelectedFileKey(fileKey);
    setActiveTabCode(fileKey);
    // Find if a step maps to this file
    const matchedStepIdx = steps.findIndex((s) => s.activeFileId === fileKey);
    if (matchedStepIdx !== -1) {
      setActiveStepIndex(matchedStepIdx);
    }
  };

  const handleRunCode = () => {
    setIsRunningCode(true);
    setConsoleOutput('Compiling & Executing in sandbox...');
    setTimeout(() => {
      setIsRunningCode(false);
      setConsoleOutput(
        `✓ [EXEC OK] Target: sa-central-1 (Riyadh Node)\n✓ 100% test coverage passed in 14ms\n✓ Memory Footprint: 2.1MB | Latency: 0.4ms`
      );
    }, 900);
  };

  const handleCopyCode = () => {
    const file = fileContentsMap[selectedFileKey];
    if (file && navigator?.clipboard?.writeText) {
      try {
        navigator.clipboard.writeText(file.lines.join('\n')).catch(() => {});
      } catch {
        // Safe fallback for restricted iframe contexts
      }
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1500);
    }
  };

  const activeCodeObj = fileContentsMap[selectedFileKey] || fileContentsMap['zatca_worker'];

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0,
        },
      });

      // Multi-layer parallax
      tl.to(
        section.querySelectorAll('[data-parallax-layer="bg-video"]'),
        { yPercent: 15, ease: 'none' },
        0
      )
        .to(
          section.querySelectorAll('[data-parallax-layer="glow"]'),
          { yPercent: 35, ease: 'none' },
          0
        )
        .to(
          section.querySelectorAll('[data-parallax-layer="header"]'),
          { yPercent: 8, ease: 'none' },
          0
        )
        .to(
          section.querySelectorAll('[data-parallax-layer="left-col"]'),
          { yPercent: -4, ease: 'none' },
          0
        )
        .to(
          section.querySelectorAll('[data-parallax-layer="ide-window"]'),
          { yPercent: 6, ease: 'none' },
          0
        );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="technical-showcase-section"
      className="relative w-full overflow-hidden bg-transparent py-16 sm:py-28 z-10"
    >
      {/* Background Video Layer with Parallax */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div data-parallax-layer="bg-video" className="w-full h-full will-change-transform">
          <video
            ref={videoRef}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260721_194026_53c6f9fd-f0d7-4d7d-be62-cdd53b253fb3.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105"
          />
        </div>

        {/* Ambient Blending Gradients */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#07080f] via-[#07080f]/80 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[#07080f]/45 backdrop-blur-[1.5px]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#07080f] to-transparent pointer-events-none" />

        {/* Purple Radial Aura with Parallax */}
        <div
          data-parallax-layer="glow"
          className="w-[900px] max-w-[90vw] h-[450px] opacity-35 bg-[#8B5CF6] blur-[160px] absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Main Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header with Parallax */}
        <div data-parallax-layer="header" className="text-center mb-12 sm:mb-16">
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F3EE] mb-4"
            style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
          >
            {isArabic ? (
              <>
                موثوق به في البنية التحتية{' '}
                <span className="text-[#8B5CF6] font-extrabold">الرقمية المتقدمة</span>
              </>
            ) : (
              <>
                Engineered with{' '}
                <span className="text-[#8B5CF6] font-extrabold">production-grade precision</span>
              </>
            )}
          </h2>
          <p
            className="text-[#F5F3EE]/75 text-base sm:text-lg md:text-xl font-normal max-w-2xl mx-auto"
            style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
          >
            {isArabic
              ? 'نظرة معمقة في أدواتنا البرمجية، مشاريعنا السابقة، ومنهجيتنا التقنية في بناء الأنظمة السحابية المعقدة.'
              : 'An inside look into our technical stack, past delivery architectures, and execution methodologies.'}
          </p>
        </div>

        {/* Two-Column Interactive Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Technical Bullet Points & Case Studies (5 cols) */}
          <div data-parallax-layer="left-col" className="lg:col-span-5 flex flex-col gap-4">
            {/* Filter Tabs (Past Work vs. How We Work) */}
            <div className="flex items-center gap-2 p-1 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/15 w-fit mb-2">
              <button
                type="button"
                onClick={() => setActiveStepIndex(0)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  currentStep.category === 'past-work'
                    ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6] text-white shadow-[0_0_12px_rgba(139,92,246,0.3)]'
                    : 'text-white/70 hover:text-white border border-transparent'
                }`}
              >
                {isArabic ? 'سجل الإنجازات (2)' : 'Past Work (2)'}
              </button>
              <button
                type="button"
                onClick={() => setActiveStepIndex(2)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  currentStep.category === 'how-we-work'
                    ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6] text-white shadow-[0_0_12px_rgba(139,92,246,0.3)]'
                    : 'text-white/70 hover:text-white border border-transparent'
                }`}
              >
                {isArabic ? 'كيف نعمل (3)' : 'How We Work (3)'}
              </button>
            </div>

            {/* Step Cards List */}
            <div className="flex flex-col gap-3">
              {steps.map((step, idx) => {
                const isActive = activeStepIndex === idx;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer border select-none ${
                      isActive
                        ? 'bg-[#11182f]/90 border-[#8B5CF6] shadow-[0_8px_24px_rgba(139,92,246,0.25)] ring-1 ring-[#8B5CF6]/40'
                        : 'bg-black/40 border-white/10 hover:bg-white/[0.04] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-[#8B5CF6]">
                        {step.tag}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60 font-mono">
                        {step.ideBadge}
                      </span>
                    </div>

                    <h3
                      className={`text-base sm:text-lg font-bold mb-1.5 transition-colors ${
                        isActive ? 'text-white' : 'text-white/80'
                      }`}
                      style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
                    >
                      {isArabic ? step.titleAr : step.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isActive ? 'text-white/80' : 'text-white/50'
                      }`}
                      style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
                    >
                      {isArabic ? step.descriptionAr : step.description}
                    </p>

                    {/* Tech Stack Badges */}
                    {isActive && (
                      <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                        {step.techStack.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-white text-[10px] font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive IDE & Project Explorer Window (7 cols) */}
          <div data-parallax-layer="ide-window" className="lg:col-span-7 w-full sticky top-8">
            <div className="w-full rounded-2xl sm:rounded-3xl bg-[#0e1428]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden transition-all">
              {/* IDE Top Window Header Bar */}
              <div className="w-full bg-[#131b34] px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-xs text-white/70 select-none">
                {/* Traffic lights + IDE Project Tag */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#EF4444] border border-black/20" />
                    <span className="w-3 h-3 rounded-full bg-[#F59E0B] border border-black/20" />
                    <span className="w-3 h-3 rounded-full bg-[#10B981] border border-black/20" />
                  </div>

                  {/* IDE Badge (Reference Photo Style) */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white text-[11px] font-mono font-bold">
                    <Code2 className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>Rizm Studio IDE</span>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5 text-white/50 text-[11px] font-mono">
                    <span>rizm-core-saudi</span>
                    <span>/</span>
                    <span className="text-white/80">{activeCodeObj.filename}</span>
                  </div>
                </div>

                {/* Window Actions */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                    title="Copy code"
                  >
                    {copiedCode ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRunCode}
                    disabled={isRunningCode}
                    className="px-3 py-1 rounded-lg bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-medium flex items-center gap-1.5 shadow-[0_0_12px_rgba(139,92,246,0.5)] cursor-pointer disabled:opacity-50"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>{isRunningCode ? 'Running...' : 'Run'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContextMenuOpen(!contextMenuOpen)}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                    title="Context Actions"
                  >
                    <Settings className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* IDE Workspace Split: Left File Explorer Tree | Right Editor Canvas */}
              <div className="grid grid-cols-12 min-h-[380px] sm:min-h-[460px] text-xs">
                {/* Left File Tree Sidebar (4 cols) */}
                <div className="col-span-4 sm:col-span-4 bg-[#0a0f20]/90 border-r border-white/10 p-3 flex flex-col justify-between select-none">
                  <div>
                    {/* Explorer Header */}
                    <div className="flex items-center justify-between text-[10px] uppercase font-mono tracking-widest text-white/50 mb-3 px-1">
                      <span>PROJECT EXPLORER</span>
                      <GitBranch className="w-3 h-3 text-[#8B5CF6]" />
                    </div>

                    {/* Folder Structure */}
                    <div className="space-y-1 font-mono text-[11px]">
                      {/* Root Project */}
                      <div>
                        <div
                          onClick={() => toggleFolder('root')}
                          className="flex items-center gap-1.5 py-1 px-1.5 rounded text-white/80 hover:bg-white/5 cursor-pointer"
                        >
                          {openFolders.root ? (
                            <ChevronDown className="w-3.5 h-3.5 text-white/50" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                          )}
                          <FolderOpen className="w-3.5 h-3.5 text-[#8B5CF6]" />
                          <span className="font-semibold text-white">rizm-saudi</span>
                        </div>

                        {openFolders.root && (
                          <div className="pl-3.5 space-y-1 mt-1 border-l border-white/10 ml-2">
                            {/* Services Folder */}
                            <div>
                              <div
                                onClick={() => toggleFolder('services')}
                                className="flex items-center gap-1.5 py-0.5 px-1 rounded text-white/70 hover:bg-white/5 cursor-pointer"
                              >
                                {openFolders.services ? (
                                  <ChevronDown className="w-3 h-3 text-white/40" />
                                ) : (
                                  <ChevronRight className="w-3 h-3 text-white/40" />
                                )}
                                <Folder className="w-3 h-3 text-amber-400" />
                                <span>services</span>
                              </div>

                              {openFolders.services && (
                                <div className="pl-3 space-y-0.5 border-l border-white/10 ml-1.5 mt-0.5">
                                  <div
                                    onClick={() => handleSelectFile('zatca_worker')}
                                    className={`flex items-center gap-1.5 py-1 px-1.5 rounded cursor-pointer transition-colors ${
                                      selectedFileKey === 'zatca_worker'
                                        ? 'bg-[#8B5CF6]/30 text-white font-medium border-l-2 border-[#8B5CF6]'
                                        : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                                  >
                                    <FileCode className="w-3 h-3 text-emerald-400" />
                                    <span>zatca_worker.rs</span>
                                  </div>

                                  <div
                                    onClick={() => handleSelectFile('edge_router')}
                                    className={`flex items-center gap-1.5 py-1 px-1.5 rounded cursor-pointer transition-colors ${
                                      selectedFileKey === 'edge_router'
                                        ? 'bg-[#8B5CF6]/30 text-white font-medium border-l-2 border-[#8B5CF6]'
                                        : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                                  >
                                    <FileCode className="w-3 h-3 text-blue-400" />
                                    <span>edge_router.ts</span>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Shaders Folder */}
                            <div>
                              <div
                                onClick={() => handleSelectFile('cube_shader')}
                                className={`flex items-center gap-1.5 py-1 px-1.5 rounded cursor-pointer transition-colors ${
                                  selectedFileKey === 'cube_shader'
                                    ? 'bg-[#8B5CF6]/30 text-white font-medium border-l-2 border-[#8B5CF6]'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <Sparkles className="w-3 h-3 text-purple-400" />
                                <span>cube_shader.glsl</span>
                              </div>
                            </div>

                            {/* AI Copilot */}
                            <div>
                              <div
                                onClick={() => handleSelectFile('ai_copilot')}
                                className={`flex items-center gap-1.5 py-1 px-1.5 rounded cursor-pointer transition-colors ${
                                  selectedFileKey === 'ai_copilot'
                                    ? 'bg-[#8B5CF6]/30 text-white font-medium border-l-2 border-[#8B5CF6]'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <FileCode className="w-3 h-3 text-yellow-400" />
                                <span>copilot_agent.py</span>
                              </div>
                            </div>

                            {/* CI/CD Pipeline */}
                            <div>
                              <div
                                onClick={() => handleSelectFile('cicd_pipeline')}
                                className={`flex items-center gap-1.5 py-1 px-1.5 rounded cursor-pointer transition-colors ${
                                  selectedFileKey === 'cicd_pipeline'
                                    ? 'bg-[#8B5CF6]/30 text-white font-medium border-l-2 border-[#8B5CF6]'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                }`}
                              >
                                <FileJson className="w-3 h-3 text-pink-400" />
                                <span>deploy-saudi.yml</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Bottom Status */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-white/50 font-mono">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Riyadh Cluster</span>
                    </span>
                    <span>v2.4.0</span>
                  </div>
                </div>

                {/* Right Code Editor Viewport (8 cols) */}
                <div className="col-span-8 sm:col-span-8 bg-[#0b1020]/95 flex flex-col justify-between relative overflow-hidden">
                  {/* File Tabs Top Bar */}
                  <div className="flex items-center bg-[#090d1c] border-b border-white/10 px-2 overflow-x-auto">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0b1020] border-r border-t border-white/10 text-white font-mono text-[11px]">
                      <FileCode className="w-3 h-3 text-[#8B5CF6]" />
                      <span>{activeCodeObj.filename}</span>
                    </div>
                  </div>

                  {/* Code Editor Body */}
                  <div className="p-3 sm:p-4 font-mono text-[11px] sm:text-xs overflow-x-auto leading-relaxed flex-1">
                    {activeCodeObj.lines.map((line, lIdx) => {
                      const lineNum = lIdx + 1;
                      const isHighlighted = activeCodeObj.highlightLine === lineNum;
                      return (
                        <div
                          key={lIdx}
                          className={`flex items-start gap-3 py-0.5 px-1.5 rounded ${
                            isHighlighted
                              ? 'bg-[#8B5CF6]/15 border-l-2 border-[#8B5CF6] text-white'
                              : 'text-white/80'
                          }`}
                        >
                          <span className="text-white/30 select-none w-5 text-right flex-shrink-0 text-[10px]">
                            {lineNum}
                          </span>
                          <span className="whitespace-pre break-all">
                            {formatSyntaxColor(line)}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Floating Context Actions Menu (Reference Photo Style) */}
                  {contextMenuOpen && (
                    <div className="absolute right-4 top-10 w-52 rounded-xl bg-[#141c38]/95 backdrop-blur-2xl border border-white/20 shadow-2xl p-2 z-30 space-y-1 text-xs select-none">
                      <div className="px-2 py-1 text-[10px] uppercase font-mono tracking-wider text-white/40">
                        Context Actions
                      </div>
                      <button
                        type="button"
                        onClick={handleRunCode}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <Play className="w-3 h-3 text-emerald-400" />
                          <span>Run Target</span>
                        </span>
                        <span className="text-white/40 font-mono text-[10px]">⌘R</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setConsoleOutput('Debug listener attached to port 9229. No memory leaks detected.');
                          setContextMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <Bug className="w-3 h-3 text-amber-400" />
                          <span>Debug Module</span>
                        </span>
                        <span className="text-white/40 font-mono text-[10px]">⌘D</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <Copy className="w-3 h-3 text-[#8B5CF6]" />
                          <span>Copy Buffer</span>
                        </span>
                        <span className="text-white/40 font-mono text-[10px]">⌘C</span>
                      </button>
                    </div>
                  )}

                  {/* Bottom Console / Execution Output */}
                  {consoleOutput && (
                    <div className="bg-black/90 border-t border-white/15 p-2.5 font-mono text-[10px] text-white/80 flex items-start justify-between">
                      <div className="flex items-start gap-2">
                        <TerminalIcon className="w-3.5 h-3.5 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                        <pre className="whitespace-pre-wrap">{consoleOutput}</pre>
                      </div>
                      <button
                        type="button"
                        onClick={() => setConsoleOutput(null)}
                        className="text-white/40 hover:text-white text-[10px] px-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  )}

                  {/* Bottom Status Bar */}
                  <div className="bg-[#080c1a] border-t border-white/10 px-3 py-1.5 flex items-center justify-between text-[10px] text-white/50 font-mono">
                    <div className="flex items-center gap-3">
                      <span>UTF-8</span>
                      <span>LF</span>
                      <span className="text-[#8B5CF6]">{activeCodeObj.language.toUpperCase()}</span>
                    </div>
                    <div>
                      <span>Line {activeCodeObj.highlightLine || 1}, Col 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Basic syntax color helper for clean aesthetic display
 */
function formatSyntaxColor(line: string) {
  if (line.trim().startsWith('//') || line.trim().startsWith('#')) {
    return <span className="text-emerald-400/80">{line}</span>;
  }
  if (line.includes('import') || line.includes('from') || line.includes('use ') || line.includes('pub ') || line.includes('async') || line.includes('fn ') || line.includes('class ')) {
    return (
      <span>
        {line.split(' ').map((word, i) => {
          if (['import', 'from', 'use', 'pub', 'async', 'fn', 'class', 'const', 'let', 'return', 'def', 'void'].includes(word)) {
            return (
              <span key={i} className="text-[#8B5CF6] font-bold">
                {word}{' '}
              </span>
            );
          }
          if (word.startsWith('"') || word.startsWith("'")) {
            return (
              <span key={i} className="text-emerald-300">
                {word}{' '}
              </span>
            );
          }
          return word + ' ';
        })}
      </span>
    );
  }
  return line;
}
