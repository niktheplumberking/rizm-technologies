import React, { useState } from 'react';
import {
  Globe,
  AppWindow,
  Server,
  Workflow,
  Code2,
  Terminal,
  Play,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Search,
  Sparkles,
  Activity,
  Layers,
  FileCode,
  Folder,
  ArrowRight,
  Send,
  Zap,
  Wifi,
  ShieldCheck,
  Maximize2,
  RefreshCw,
  Sliders,
  ExternalLink,
  ChevronRight,
  Check,
} from 'lucide-react';

interface WindowSelectorProps {
  lang?: 'en' | 'ar';
}

type TechnicalTab = 'websites' | 'applications' | 'systems' | 'automations';

export const WindowSelector: React.FC<WindowSelectorProps> = ({ lang = 'en' }) => {
  const isArabic = lang === 'ar';
  const [activeTab, setActiveTab] = useState<TechnicalTab>('websites');

  const dockTabs = [
    {
      id: 'websites' as TechnicalTab,
      icon: Globe,
      label: isArabic ? 'مواقع الويب' : 'Websites',
      title: isArabic ? 'تطوير وتصميم المواقع الرقمية.' : 'Web Engineering & Platforms.',
      desc: isArabic
        ? 'بيئة هندسية متكاملة لتطوير المنصات الرقمية المتقدمة مثل مشروع MindXBridge مع اختبار حي للشفرة البرمجية.'
        : 'High-performance web architecture, modern frontend frameworks, and live reactive code previews.',
    },
    {
      id: 'applications' as TechnicalTab,
      icon: AppWindow,
      label: isArabic ? 'التطبيقات' : 'Applications',
      title: isArabic ? 'هندسة تطبيقات الهواتف والأنظمة.' : 'Full-Stack Application Development.',
      desc: isArabic
        ? 'بناء تطبيقات متجاوبة ذات كفاءة معمارية عالية، أدوات مراقبة الأداء اللحظية، واجهات برمجة التطبيقات وقواعد البيانات.'
        : 'Cross-platform native applications with real-time state inspection, API telemetry, and low-latency client runtimes.',
    },
    {
      id: 'systems' as TechnicalTab,
      icon: Server,
      label: isArabic ? 'الأنظمة المخصصة (CRM / ERP)' : 'Custom Systems (CRM / ERP)',
      title: isArabic ? 'أنظمة إدارة الموارد والمنشآت المؤسسية.' : 'Enterprise ERP & Core Systems.',
      desc: isArabic
        ? 'أنظمة مؤسسية شاملة تدعم الامتثال مع زاتكا، إدارة سلاسل الإمداد، وإشراف العمليات بدقة وموثوقية عالية.'
        : 'Custom enterprise architectures, distributed SQL backends, ZATCA tax compliance, and automated operational pipelines.',
    },
    {
      id: 'automations' as TechnicalTab,
      icon: Workflow,
      label: isArabic ? 'أتمتة الذكاء الاصطناعي' : 'AI Automations',
      title: isArabic ? 'مسارات الأتمتة الذكية والتدفقات.' : 'Autonomous AI Workflow Orchestration.',
      desc: isArabic
        ? 'بناء مسارات عمل مؤتمتة متقدمة تربط نماذج الذكاء الاصطناعي، قواعد البيانات، البوابات الحكومية، ونقاط الربط اللحظية.'
        : 'Visual event-driven workflow engine connecting enterprise LLMs, multi-agent logic, webhooks, and database triggers.',
    },
  ];

  const currentTabInfo = dockTabs.find((t) => t.id === activeTab) || dockTabs[0];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-36 sm:pt-48 md:pt-64 lg:pt-80 xl:pt-96 pb-12 sm:pb-20 flex flex-col items-center select-none relative">
      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-14 relative w-full flex flex-col items-center">
        <h2
          className="relative z-20 text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F3EE] mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          {isArabic ? 'اختر الطرق المختصرة، لا المتاهات.' : 'Take shortcuts, not detours.'}
        </h2>
        <p
          className="relative z-20 text-[#F5F3EE]/75 text-base sm:text-lg md:text-xl font-normal max-w-xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          {isArabic ? 'واجهة واحدة، كل ما تحتاجه.' : 'One interface, everything you need.'}
        </p>
      </div>

      {/* Main macOS Styled Window Container */}
      <div className="w-full rounded-2xl sm:rounded-3xl bg-[#0a0f1d]/90 backdrop-blur-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden transition-all flex flex-col">
        {/* macOS Top Bar */}
        <div className="w-full bg-[#0d1428]/95 px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-xs text-white/70">
          {/* Left: Window Controls + Active project label */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#EF4444] border border-black/20 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#F59E0B] border border-black/20 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#10B981] border border-black/20 inline-block" />
            </div>

            <div className="hidden sm:flex items-center gap-2 text-white/70 font-mono text-[11px] ml-2">
              <span className="text-[#8B5CF6] font-semibold">rizm-env</span>
              <span className="text-white/30">/</span>
              <span className="text-white/90">
                {activeTab === 'websites' && 'mindxbridge-web · Next.js 15'}
                {activeTab === 'applications' && 'rizm-mobile-suite · Expo / React Native'}
                {activeTab === 'systems' && 'enterprise-erp-core · PostgreSQL 16'}
                {activeTab === 'automations' && 'ai-workflow-orchestrator · n8n Engine'}
              </span>
            </div>
          </div>

          {/* Right: Status Indicators */}
          <div className="flex items-center gap-3 text-white/60 text-[11px]">
            <div className="flex items-center gap-1.5 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-medium">LIVE</span>
            </div>
            <span className="hidden md:inline-block text-white/30">|</span>
            <span className="hidden md:inline-block font-mono text-[10px] text-white/50">
              Latency: 1.4ms (Riyadh Edge)
            </span>
            <Wifi className="w-3.5 h-3.5 text-white/50" />
          </div>
        </div>

        {/* Window Inner Content Body */}
        <div className="p-3 sm:p-5 min-h-[460px] sm:min-h-[500px] flex flex-col justify-between overflow-hidden bg-[#070b16]">
          {/* ========================================================================= */}
          {/* TAB 1: WEBSITES — MindXBridge Development & Preview Environment          */}
          {/* ========================================================================= */}
          {activeTab === 'websites' && (
            <div className="w-full flex flex-col gap-3 h-full">
              {/* Project Environment Header */}
              <div className="flex items-center justify-between px-2 py-1 text-[11px] font-mono text-white/60 border-b border-white/8 pb-2">
                <div className="flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span className="text-white font-medium">MindXBridge</span>
                  <span className="text-white/30">·</span>
                  <span className="text-emerald-400">git:(main)</span>
                  <span className="hidden sm:inline text-white/40">✓ TypeScript strict compiled</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-white/70">
                    Next.js 15.2 (Turbopack)
                  </span>
                  <span className="hidden sm:inline text-white/40">SSR: 8ms</span>
                </div>
              </div>

              {/* Split Code Editor + Live Browser View */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1">
                {/* Left: Code Editor Panel (5 cols) */}
                <div className="lg:col-span-5 rounded-xl bg-[#0a0f1e] border border-white/10 overflow-hidden flex flex-col font-mono text-[11px]">
                  {/* Editor Tab Bar */}
                  <div className="flex items-center justify-between bg-[#0d1428] px-3 py-1.5 border-b border-white/10 text-white/70">
                    <div className="flex items-center gap-2">
                      <FileCode className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      <span className="text-white text-[10px] font-medium">MindXInterface.tsx</span>
                    </div>
                    <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                      Saved
                    </span>
                  </div>

                  {/* Code Body */}
                  <div className="p-3 text-white/80 space-y-1 overflow-x-auto leading-relaxed text-[10.5px]">
                    <div className="text-white/40">{'// MindXBridge: Clinical Research Platform'}</div>
                    <div>
                      <span className="text-purple-400">import</span> {'{ useResearchPrograms }'}{' '}
                      <span className="text-purple-400">from</span>{' '}
                      <span className="text-emerald-300">'@mindx/incubator'</span>;
                    </div>
                    <div>
                      <span className="text-purple-400">import</span> {'{ ManuscriptPipeline }'}{' '}
                      <span className="text-purple-400">from</span>{' '}
                      <span className="text-emerald-300">'@/components/research'</span>;
                    </div>
                    <div className="h-1.5" />
                    <div>
                      <span className="text-blue-400">export function</span>{' '}
                      <span className="text-yellow-300">MindXBridgePortal</span>() {'{'}
                    </div>
                    <div className="pl-4">
                      <span className="text-blue-400">const</span> {'{ programs, fellows }'} ={' '}
                      <span className="text-yellow-300">useResearchPrograms</span>({'{'}
                    </div>
                    <div className="pl-8 text-white/60">
                      hub: <span className="text-emerald-300">'riyadh-headquarters'</span>,
                    </div>
                    <div className="pl-8 text-white/60">
                      tracks: [<span className="text-emerald-300">'clinical-trials'</span>, <span className="text-emerald-300">'medical-ai'</span>],
                    </div>
                    <div className="pl-8 text-white/60">
                      accreditation: <span className="text-emerald-300">'IRB-Approved'</span>
                    </div>
                    <div className="pl-4">{'}'});</div>
                    <div className="h-1.5" />
                    <div className="pl-4">
                      <span className="text-purple-400">return</span> (
                    </div>
                    <div className="pl-8">
                      {'<'}<span className="text-blue-300">ManuscriptPipeline</span>{' '}
                      <span className="text-purple-300">active</span>={'true'}{' '}
                      <span className="text-purple-300">fellowsCount</span>={'fellows.length'} {'/>'}
                    </div>
                    <div className="pl-4">);</div>
                    <div>{'}'}</div>
                  </div>

                  {/* Editor Terminal Footer */}
                  <div className="mt-auto bg-[#070b16] border-t border-white/10 p-2 text-[10px] text-white/60 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Terminal className="w-3 h-3 text-emerald-400" />
                      <span className="text-white/70">ready - compiled in 184ms</span>
                    </div>
                    <span className="text-white/40">UTF-8 · TSX</span>
                  </div>
                </div>

                {/* Right: Live Website Preview Panel (7 cols) */}
                <div className="lg:col-span-7 rounded-xl bg-[#090e1d] border border-white/12 overflow-hidden flex flex-col shadow-2xl">
                  {/* Browser Address Bar */}
                  <div className="bg-[#0f172a] px-3 py-2 border-b border-white/10 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2 text-white/50 w-full max-w-[280px]">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <div className="flex-1 bg-black/40 px-2.5 py-1 rounded-md text-[10px] text-white/80 font-mono flex items-center justify-between border border-white/5">
                        <span>https://mindxbridge.com</span>
                        <ExternalLink className="w-2.5 h-2.5 text-white/40" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-white/50">
                      <span className="text-emerald-400">60 FPS</span>
                      <span>·</span>
                      <span className="text-[#8B5CF6]">SSR Ready</span>
                    </div>
                  </div>

                  {/* Browser Viewport: MindXBridge Website Real Screenshot Preview */}
                  <div className="relative w-full flex-1 overflow-hidden bg-[#000814] min-h-[300px] sm:min-h-[340px] flex items-start justify-center group">
                    <img
                      src="/windowphoto.png"
                      alt="MindXBridge: Your Complete Research Incubator & Publication Pipeline"
                      className="w-full h-full object-cover object-top select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                      loading="eager"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/assets/windowphoto.png';
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: APPLICATIONS — Application Development & Inspection Workspace     */}
          {/* ========================================================================= */}
          {activeTab === 'applications' && (
            <div className="w-full flex flex-col gap-3 h-full">
              {/* App Suite Header Bar */}
              <div className="flex items-center justify-between px-2 py-1 text-[11px] font-mono text-white/60 border-b border-white/8 pb-2">
                <div className="flex items-center gap-2">
                  <AppWindow className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span className="text-white font-medium">Rizm Enterprise Mobile & Field Engine</span>
                  <span className="text-white/30">·</span>
                  <span className="text-emerald-400">Simulator: iPhone 16 Pro (Connected)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/50">React Native 0.76 · TurboModules</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400">
                    60 FPS
                  </span>
                </div>
              </div>

              {/* 3-Column Technical Dev Workspace */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 flex-1">
                {/* Left: State Tree & API Inspector (4 cols) */}
                <div className="md:col-span-4 rounded-xl bg-[#0a0f1e] border border-white/10 p-3 flex flex-col justify-between font-mono text-[10px]">
                  <div>
                    <div className="flex items-center justify-between text-white/70 border-b border-white/10 pb-2 mb-2 font-bold text-[11px]">
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-[#8B5CF6]" />
                        <span>State & Network Store</span>
                      </span>
                      <span className="text-[#8B5CF6]">Zustand</span>
                    </div>

                    <div className="space-y-1.5 text-white/80">
                      <div className="p-1.5 rounded bg-white/[0.03] border border-white/5">
                        <span className="text-purple-400">auth.session</span>: <span className="text-emerald-300">"STC_ENTERPRISE_VALID"</span>
                      </div>
                      <div className="p-1.5 rounded bg-white/[0.03] border border-white/5">
                        <span className="text-purple-400">fleet.activeUnits</span>: <span className="text-orange-300">42</span>
                      </div>
                      <div className="p-1.5 rounded bg-white/[0.03] border border-white/5">
                        <span className="text-purple-400">geo.meshZone</span>: <span className="text-emerald-300">"sa-central-riyadh"</span>
                      </div>
                      <div className="p-1.5 rounded bg-white/[0.03] border border-white/5">
                        <span className="text-purple-400">offlineSync.queue</span>: <span className="text-blue-300">0 items</span> (Synced)
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/10">
                    <span className="text-white/40 block mb-1 uppercase tracking-wider text-[9px]">
                      Recent API Transmissions
                    </span>
                    <div className="space-y-1 text-[9.5px]">
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>POST /api/v2/fleet/sync</span>
                        <span>200 (14ms)</span>
                      </div>
                      <div className="flex items-center justify-between text-emerald-400">
                        <span>GET /api/v2/telemetry/ws</span>
                        <span>101 (Connected)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center: Live Mobile App UI Workspace (Ready for screenshot swap) (5 cols) */}
                <div className="md:col-span-5 rounded-xl bg-black border border-white/15 p-3 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                  {/* Subtle Phone Top Notch Bar */}
                  <div className="flex items-center justify-between text-[10px] text-white/60 pb-2 border-b border-white/10 px-1">
                    <span className="font-mono font-bold text-white">9:41</span>
                    <div className="w-14 h-3 rounded-full bg-white/10" />
                    <span className="font-mono">5G · 100%</span>
                  </div>

                  {/* App Screen Content Preview */}
                  <div className="py-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-[10px] text-white/50 uppercase tracking-wider">Enterprise Logistics</span>
                          <h4 className="text-sm font-bold text-white">Riyadh Command Center</h4>
                        </div>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      </div>

                      {/* Metric widgets inside mobile app */}
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10">
                          <span className="text-[10px] text-white/50 block">Active Missions</span>
                          <span className="text-base font-bold text-white">184</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30">
                          <span className="text-[10px] text-purple-300 block">SLA Compliance</span>
                          <span className="text-base font-bold text-purple-200">99.8%</span>
                        </div>
                      </div>

                      {/* Active Dispatch List */}
                      <div className="space-y-1.5">
                        <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-between text-[10px]">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="text-white font-medium">NEOM Cargo Dispatch #882</span>
                          </div>
                          <span className="text-white/60">On Route</span>
                        </div>
                        <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-between text-[10px]">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="text-white font-medium">Jeddah Port Hub Transit</span>
                          </div>
                          <span className="text-white/60">Cleared</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="w-full py-2 rounded-lg bg-[#8B5CF6] text-white text-[11px] font-bold text-center mt-2 shadow-[0_0_16px_rgba(139,92,246,0.4)]"
                    >
                      Authorize Instant Dispatch
                    </button>
                  </div>
                </div>

                {/* Right: Runtime Diagnostics & Performance (3 cols) */}
                <div className="md:col-span-3 rounded-xl bg-[#0a0f1e] border border-white/10 p-3 flex flex-col justify-between font-mono text-[10px]">
                  <div>
                    <div className="text-white/70 border-b border-white/10 pb-2 mb-2 font-bold text-[11px] flex items-center gap-1.5">
                      <Cpu className="w-3 h-3 text-[#8B5CF6]" />
                      <span>Diagnostics</span>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-white/60 text-[9px] mb-0.5">
                          <span>UI Thread</span>
                          <span className="text-emerald-400">16.6ms (60 FPS)</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400 w-[24%]" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-white/60 text-[9px] mb-0.5">
                          <span>Memory Heap</span>
                          <span className="text-white/80">48.2 MB / 512 MB</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-[#8B5CF6] w-[18%]" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-white/60 text-[9px] mb-0.5">
                          <span>Crash Rate</span>
                          <span className="text-emerald-400">0.00%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400 w-[2%]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 text-[9px] text-white/50">
                    <div>Platform: iOS 18.2 SDK</div>
                    <div>Compiler: Hermes V12</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: CUSTOM SYSTEMS — Serious Enterprise CRM / ERP Dashboard & Tables  */}
          {/* ========================================================================= */}
          {activeTab === 'systems' && (
            <div className="w-full flex flex-col gap-3 h-full">
              {/* Enterprise System Master Header */}
              <div className="flex items-center justify-between px-2 py-1 text-[11px] font-mono text-white/60 border-b border-white/8 pb-2">
                <div className="flex items-center gap-2">
                  <Server className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span className="text-white font-medium">Rizm Enterprise OS v4.8</span>
                  <span className="text-white/30">·</span>
                  <span className="text-emerald-400">ZATCA Phase-2 Tax Integration: Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/50">PostgreSQL 16 Multi-AZ</span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-[10px] text-purple-300">
                    Sovereign Cloud Encrypted
                  </span>
                </div>
              </div>

              {/* ERP Master Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 flex-1">
                {/* Left Sidebar Modules (3 cols) */}
                <div className="md:col-span-3 rounded-xl bg-[#0a0f1e] border border-white/10 p-2.5 flex flex-col justify-between font-mono text-[10.5px]">
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[9.5px] uppercase tracking-wider text-white/40 font-bold">
                      Enterprise Modules
                    </div>
                    <div className="p-2 rounded bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-white font-medium flex items-center justify-between">
                      <span>Supply Chain Hub</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="p-2 rounded hover:bg-white/5 text-white/70 flex items-center justify-between transition-colors">
                      <span>ZATCA E-Invoicing</span>
                      <span className="text-[9px] text-emerald-400">100% Valid</span>
                    </div>
                    <div className="p-2 rounded hover:bg-white/5 text-white/70 flex items-center justify-between transition-colors">
                      <span>Qiwa Workforce Sync</span>
                      <span className="text-[9px] text-white/40">Realtime</span>
                    </div>
                    <div className="p-2 rounded hover:bg-white/5 text-white/70 flex items-center justify-between transition-colors">
                      <span>Procurement & POs</span>
                      <span className="text-[9px] text-orange-300">14 Pending</span>
                    </div>
                  </div>

                  <div className="p-2 rounded bg-black/40 border border-white/5 text-[9px] text-white/50">
                    <div>Cluster: sa-central-riyadh</div>
                    <div>TPS Throughput: 12,450 / sec</div>
                  </div>
                </div>

                {/* Right: Data Table & Executive KPI Grid (9 cols) */}
                <div className="md:col-span-9 rounded-xl bg-[#0a0f1e] border border-white/10 p-3 flex flex-col justify-between shadow-2xl">
                  {/* KPI Stat Cards */}
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/8">
                      <span className="text-[9.5px] text-white/50 uppercase font-mono block">Quarterly Volume</span>
                      <span className="text-base sm:text-lg font-bold text-white">SAR 48.9M</span>
                      <span className="text-[9px] text-emerald-400 font-mono block mt-0.5">↑ 22.4% vs Q3</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/8">
                      <span className="text-[9.5px] text-white/50 uppercase font-mono block">ZATCA Cleared</span>
                      <span className="text-base sm:text-lg font-bold text-[#8B5CF6]">184,290</span>
                      <span className="text-[9px] text-emerald-400 font-mono block mt-0.5">100% Cryptographically Stamped</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/8">
                      <span className="text-[9.5px] text-white/50 uppercase font-mono block">Gov System Health</span>
                      <span className="text-base sm:text-lg font-bold text-emerald-400">99.99%</span>
                      <span className="text-[9px] text-white/50 font-mono block mt-0.5">Tier-4 Sovereign DC</span>
                    </div>
                  </div>

                  {/* Master Data Grid Table */}
                  <div className="flex-1 rounded-lg bg-black/40 border border-white/10 overflow-hidden flex flex-col font-mono text-[10px]">
                    <div className="grid grid-cols-12 bg-white/[0.06] p-2 text-white/50 font-bold border-b border-white/10 uppercase tracking-wider text-[9px]">
                      <span className="col-span-3">PO Reference</span>
                      <span className="col-span-4">Enterprise Vendor / Client</span>
                      <span className="col-span-3">Value (SAR)</span>
                      <span className="col-span-2 text-right">Status</span>
                    </div>

                    <div className="divide-y divide-white/5 text-white/80">
                      <div className="grid grid-cols-12 p-2 items-center hover:bg-white/[0.03]">
                        <span className="col-span-3 font-semibold text-white">PO-2026-9812</span>
                        <span className="col-span-4 text-white/70">NEOM Infrastructure Logistics</span>
                        <span className="col-span-3 text-emerald-400 font-bold">4,250,000</span>
                        <span className="col-span-2 text-right">
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] border border-emerald-500/20">
                            Cleared
                          </span>
                        </span>
                      </div>

                      <div className="grid grid-cols-12 p-2 items-center hover:bg-white/[0.03]">
                        <span className="col-span-3 font-semibold text-white">PO-2026-9813</span>
                        <span className="col-span-4 text-white/70">Red Sea Global Marine Ops</span>
                        <span className="col-span-3 text-emerald-400 font-bold">1,890,000</span>
                        <span className="col-span-2 text-right">
                          <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 text-[9px] border border-purple-500/20">
                            In Transit
                          </span>
                        </span>
                      </div>

                      <div className="grid grid-cols-12 p-2 items-center hover:bg-white/[0.03]">
                        <span className="col-span-3 font-semibold text-white">PO-2026-9814</span>
                        <span className="col-span-4 text-white/70">Diriyah Gate Development Authority</span>
                        <span className="col-span-3 text-emerald-400 font-bold">840,000</span>
                        <span className="col-span-2 text-right">
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] border border-emerald-500/20">
                            Cleared
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: AI AUTOMATIONS — n8n Inspired Visual Workflow Builder Canvas       */}
          {/* ========================================================================= */}
          {activeTab === 'automations' && (
            <div className="w-full flex flex-col gap-3 h-full">
              {/* Orchestration Canvas Header Bar */}
              <div className="flex items-center justify-between px-2 py-1 text-[11px] font-mono text-white/60 border-b border-white/8 pb-2">
                <div className="flex items-center gap-2">
                  <Workflow className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span className="text-white font-medium">Saudi Enterprise Lead Ingestion & ZATCA-AI Pipeline</span>
                  <span className="text-white/30">·</span>
                  <span className="text-emerald-400">Status: Active (Continuous Trigger)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/50">842,109 Executions (0 errors)</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400">
                    Avg 134ms
                  </span>
                </div>
              </div>

              {/* n8n Node Workflow Canvas */}
              <div className="flex-1 rounded-xl bg-[#060913] border border-white/12 p-3 sm:p-4 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                {/* Canvas Grid Background */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                {/* Workflow Node Graph */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-2 my-auto items-center">
                  {/* Node 1: Webhook Trigger */}
                  <div className="rounded-xl bg-[#0e162d] border border-white/15 p-2.5 shadow-lg relative group">
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                      <span className="flex items-center gap-1.5 text-white font-bold">
                        <Zap className="w-3 h-3 text-amber-400" />
                        <span>Webhook Trigger</span>
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <div className="text-[9.5px] text-white/60 font-mono">POST /v1/incoming-lead</div>
                    <div className="mt-2 text-[9px] text-emerald-400 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 w-max">
                      200 OK · 12ms
                    </div>
                  </div>

                  {/* Node 2: Saudi Gov Enrichment */}
                  <div className="rounded-xl bg-[#0e162d] border border-white/15 p-2.5 shadow-lg relative group">
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                      <span className="flex items-center gap-1.5 text-white font-bold">
                        <Database className="w-3 h-3 text-blue-400" />
                        <span>Gov Registry Sync</span>
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <div className="text-[9.5px] text-white/60 font-mono">Qiwa / CR / ZATCA verify</div>
                    <div className="mt-2 text-[9px] text-emerald-400 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 w-max">
                      CR #1010 Valid
                    </div>
                  </div>

                  {/* Node 3: AI Reasoning Node (Gemini 2.5) */}
                  <div className="rounded-xl bg-[#1a1236] border-2 border-[#8B5CF6] p-2.5 shadow-[0_0_20px_rgba(139,92,246,0.3)] relative group">
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                      <span className="flex items-center gap-1.5 text-purple-200 font-bold">
                        <Sparkles className="w-3 h-3 text-[#8B5CF6]" />
                        <span>Gemini Enterprise</span>
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-ping" />
                    </div>
                    <div className="text-[9.5px] text-purple-300 font-mono">SLA & Contract Reasoning</div>
                    <div className="mt-2 text-[9px] text-purple-200 font-mono bg-[#8B5CF6]/30 px-1.5 py-0.5 rounded border border-[#8B5CF6]/50 w-max">
                      Confidence 99.4%
                    </div>
                  </div>

                  {/* Node 4: Action & Dispatch */}
                  <div className="rounded-xl bg-[#0e162d] border border-white/15 p-2.5 shadow-lg relative group">
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
                      <span className="flex items-center gap-1.5 text-white font-bold">
                        <Send className="w-3 h-3 text-emerald-400" />
                        <span>ERP & Exec Dispatch</span>
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <div className="text-[9.5px] text-white/60 font-mono">Upsert DB + WhatsApp</div>
                    <div className="mt-2 text-[9px] text-emerald-400 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 w-max">
                      Dispatched · 8ms
                    </div>
                  </div>
                </div>

                {/* Workflow Execution Payload Inspector */}
                <div className="relative z-10 bg-black/60 border border-white/10 rounded-lg p-2.5 font-mono text-[10px] text-white/70">
                  <div className="flex items-center justify-between text-white/50 text-[9px] mb-1">
                    <span>LIVE PAYLOAD STREAM (JSON)</span>
                    <span className="text-emerald-400">Pipeline Total: 134ms</span>
                  </div>
                  <div className="text-emerald-300 overflow-x-auto whitespace-nowrap">
                    {`{"event": "enterprise_lead", "cr_number": "101098412", "ai_risk_score": 0.02, "zatca_cleared": true, "routed_to": "Tier-1 Account Exec"}`}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dock Bar Selector with 4 Technical Pages */}
        <div className="w-full pb-5 pt-2 flex flex-col items-center justify-center relative bg-[#070b16] border-t border-white/10">
          {/* Active Tooltip Pill above Selected Dock Item */}
          <div className="mb-2">
            <span className="px-3 py-1 rounded-md bg-[#161f38] border border-white/15 text-[11px] font-medium text-white shadow-lg">
              {currentTabInfo.label}
            </span>
          </div>

          {/* Dock Capsule Container */}
          <div
            id="window-dock-capsule"
            className="rounded-2xl bg-[#0c1224]/95 backdrop-blur-2xl border border-white/20 p-1.5 flex items-center gap-2 shadow-[0_12px_32px_rgba(0,0,0,0.8)]"
          >
            {dockTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'text-white border-2 border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.5),inset_0_0_8px_rgba(139,92,246,0.3)] bg-white/10 scale-105'
                      : 'text-white/60 hover:text-white border-2 border-transparent hover:bg-white/[0.05]'
                  }`}
                  aria-label={tab.label}
                >
                  <IconComponent className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  <span className="hidden sm:inline text-xs font-semibold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Dynamic Tagline */}
      <div className="mt-8 text-center max-w-xl">
        <p
          className="text-xs sm:text-sm text-[#F5F3EE]/70 leading-relaxed font-normal"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          <strong className="text-white font-bold mr-1.5">
            {currentTabInfo.title}
          </strong>
          <span>{currentTabInfo.desc}</span>
        </p>
      </div>
    </div>
  );
};

