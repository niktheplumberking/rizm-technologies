import React, { useState } from 'react';
import {
  Search,
  BarChart3,
  Smile,
  Sparkles,
  Terminal,
  LayoutGrid,
  Wifi,
  Zap,
  Check,
  Command,
  CornerDownLeft,
} from 'lucide-react';

interface WindowSelectorProps {
  lang?: 'en' | 'ar';
}

type DockTab = 'analytics' | 'emoji' | 'ai' | 'terminal' | 'integrations';

export const WindowSelector: React.FC<WindowSelectorProps> = ({ lang = 'en' }) => {
  const isArabic = lang === 'ar';
  const [activeTab, setActiveTab] = useState<DockTab>('emoji');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('❤️');
  const [copiedToast, setCopiedToast] = useState<string | null>(null);

  // Emojis for the Emoji Picker tab
  const pinnedEmojis = [
    { char: '❤️', name: 'Red Heart' },
    { char: '👏', name: 'Clapping Hands' },
    { char: '👍', name: 'Thumbs Up' },
    { char: '🚀', name: 'Rocket' },
    { char: '🎉', name: 'Party Popper' },
    { char: '🙏', name: 'Folded Hands' },
  ];

  const smileysList = [
    { char: '😀', name: 'Grinning' },
    { char: '😃', name: 'Smiley' },
    { char: '😄', name: 'Smile' },
    { char: '😆', name: 'Grin' },
    { char: '😅', name: 'Sweat Smile' },
    { char: '🤣', name: 'ROFL' },
    { char: '😂', name: 'Joy' },
    { char: '🙂', name: 'Slightly Smiling' },
    { char: '🙃', name: 'Upside Down' },
    { char: '😉', name: 'Wink' },
    { char: '😊', name: 'Blush' },
    { char: '😇', name: 'Innocent' },
    { char: '🥰', name: 'Hearts Face' },
    { char: '😍', name: 'Heart Eyes' },
    { char: '🤩', name: 'Star Struck' },
    { char: '😘', name: 'Blow Kiss' },
    { char: '😗', name: 'Kiss' },
    { char: '😚', name: 'Kissing Smiling' },
    { char: '😙', name: 'Kissing' },
    { char: '😋', name: 'Yum' },
    { char: '😛', name: 'Tongue' },
    { char: '😜', name: 'Wink Tongue' },
    { char: '🤪', name: 'Zany Face' },
    { char: '😝', name: 'Squint Tongue' },
    { char: '🤑', name: 'Money Face' },
    { char: '🤗', name: 'Hugs' },
    { char: '🤭', name: 'Hand Over Mouth' },
    { char: '🤫', name: 'Shushing' },
    { char: '🤔', name: 'Thinking' },
    { char: '🤐', name: 'Zipper Mouth' },
    { char: '🤨', name: 'Raised Eyebrow' },
    { char: '😐', name: 'Neutral' },
  ];

  const filteredSmileys = smileysList.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyEmoji = (char: string, name: string) => {
    setSelectedEmoji(char);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(char);
    }
    setCopiedToast(char);
    setTimeout(() => {
      setCopiedToast(null);
    }, 1600);
  };

  const dockTabs = [
    {
      id: 'analytics' as DockTab,
      icon: BarChart3,
      label: isArabic ? 'تحليلات الأداء' : 'Analytics',
      title: isArabic ? 'مؤشرات الأداء اللحظية' : 'Real-time Metrics',
      desc: isArabic
        ? 'راقب كفاءة تدفق العمل ومعدل الاستجابة للأعمال في جميع أنحاء المملكة.'
        : 'Monitor workflow efficiency and latency metrics across Saudi enterprise nodes.',
    },
    {
      id: 'emoji' as DockTab,
      icon: Smile,
      label: isArabic ? 'منتقي الرموز' : 'Emoji Picker',
      title: isArabic ? 'عبّر عن نفسك.' : 'Express Yourself.',
      desc: isArabic
        ? 'ابحث عن الرموز التعبيرية والصور الرمزية والصقها في أي سياق فوري.'
        : 'Search for emojis and symbols and paste them into any context.',
    },
    {
      id: 'ai' as DockTab,
      icon: Sparkles,
      label: isArabic ? 'الذكاء الاصطناعي' : 'AI Copilot',
      title: isArabic ? 'الأتمتة الذكية.' : 'Autonomous Copilot.',
      desc: isArabic
        ? 'تحويل الأوامر النصية إلى إجراءات برمجية فورية مدعومة بنماذج الذكاء الاصطناعي.'
        : 'Transform natural language instructions into execute-ready Saudi business actions.',
    },
    {
      id: 'terminal' as DockTab,
      icon: Terminal,
      label: isArabic ? 'الطرفية السحابية' : 'Cloud Terminal',
      title: isArabic ? 'تحكم برمجي مباشر.' : 'Direct CLI Execution.',
      desc: isArabic
        ? 'إدارة الحزم وتدفقات البيانات من خلال سطر أوامر آمن وموثوق.'
        : 'Run automated sync pipelines, schema migrations, and deployment workers.',
    },
    {
      id: 'integrations' as DockTab,
      icon: LayoutGrid,
      label: isArabic ? 'التكاملات الحكومية' : 'Integrations',
      title: isArabic ? 'ربط متكامل مع المنظومة.' : 'Unified Gateway.',
      desc: isArabic
        ? 'ربط مباشر مع منصات زاتكا، مُدد، قوى، وأبشر للأعمال.'
        : 'Plug-and-play connections to ZATCA, Mudad, Qiwa, and Absher Business.',
    },
  ];

  const currentTabInfo = dockTabs.find((t) => t.id === activeTab) || dockTabs[1];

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
      <div className="w-full rounded-2xl sm:rounded-3xl bg-[#0d1222]/85 backdrop-blur-2xl border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden transition-all">
        {/* macOS Top Bar */}
        <div className="w-full bg-[#11182c]/90 px-4 py-3 border-b border-white/10 flex items-center justify-between text-xs text-white/70">
          {/* Left: Window Controls + Menu items */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EF4444] border border-black/20 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#F59E0B] border border-black/20 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#10B981] border border-black/20 inline-block" />
            </div>

            <div className="hidden sm:flex items-center gap-4 text-white/80 font-medium ml-2">
              <span className="text-white font-bold">Finder</span>
              <span className="hover:text-white cursor-pointer transition-colors">File</span>
              <span className="hover:text-white cursor-pointer transition-colors">Edit</span>
              <span className="hover:text-white cursor-pointer transition-colors">View</span>
              <span className="hover:text-white cursor-pointer transition-colors">Go</span>
              <span className="hover:text-white cursor-pointer transition-colors">Window</span>
              <span className="hover:text-white cursor-pointer transition-colors">Help</span>
            </div>
          </div>

          {/* Right: Status Indicators */}
          <div className="flex items-center gap-3 text-white/60 text-[11px] sm:text-xs">
            <div className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>49</span>
            </div>
            <span className="hidden sm:inline-block">Lunch · 37m left</span>
            <Wifi className="w-3.5 h-3.5" />
            <span>Mon Jun 22 9:41 AM</span>
          </div>
        </div>

        {/* Window Inner Content Body */}
        <div className="p-4 sm:p-8 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between">
          {/* TAB 1: EMOJI PICKER (Reference Image 2) */}
          {activeTab === 'emoji' && (
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-5">
              {/* Inner Modal Card Frame */}
              <div className="rounded-2xl bg-[#141b34]/70 border border-white/12 p-4 sm:p-6 shadow-inner">
                {/* Search Bar Input */}
                <div className="relative mb-5">
                  <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isArabic
                        ? 'البحث في الرموز والأشكال التعبيرية...'
                        : 'Search Emoji & Symbols...'
                    }
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                {/* Pinned Section */}
                <div className="mb-5">
                  <div className="text-[10px] uppercase font-mono tracking-widest text-white/50 mb-2.5">
                    {isArabic ? 'المثبتة' : 'PINNED'}
                  </div>
                  <div className="grid grid-cols-6 gap-2 sm:gap-3">
                    {pinnedEmojis.map((emoji, idx) => {
                      const isSelected = selectedEmoji === emoji.char;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleCopyEmoji(emoji.char, emoji.name)}
                          className={`h-11 sm:h-13 rounded-xl flex items-center justify-center text-xl sm:text-2xl transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#8B5CF6]/20 border-2 border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.4)] scale-105'
                              : 'bg-white/[0.04] border border-white/8 hover:bg-white/[0.08] hover:border-white/20'
                          }`}
                          title={emoji.name}
                        >
                          <span>{emoji.char}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Smileys & People Section */}
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-white/50 mb-2.5">
                    {isArabic ? 'الوجوه التعبيرية' : 'SMILEYS & PEOPLE'}
                  </div>
                  <div className="grid grid-cols-8 gap-1.5 sm:gap-2 max-h-[160px] sm:max-h-[180px] overflow-y-auto pr-1">
                    {filteredSmileys.map((emoji, idx) => {
                      const isSelected = selectedEmoji === emoji.char;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleCopyEmoji(emoji.char, emoji.name)}
                          className={`h-9 sm:h-10 rounded-lg flex items-center justify-center text-lg sm:text-xl transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#8B5CF6]/30 border border-[#8B5CF6] shadow-[0_0_10px_rgba(139,92,246,0.4)]'
                              : 'bg-white/[0.03] border border-transparent hover:bg-white/[0.08] hover:border-white/10'
                          }`}
                          title={emoji.name}
                        >
                          <span>{emoji.char}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Info Bar inside Modal */}
              <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 px-2 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                  <span>
                    {isArabic ? 'البحث في الرموز والأشكال' : 'Search Emoji & Symbols'}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[11px]">
                  <span className="flex items-center gap-1 text-white/70">
                    <span>{isArabic ? 'نسخ إلى الحافظة' : 'Copy to Clipboard'}</span>
                    <CornerDownLeft className="w-3 h-3 text-[#8B5CF6]" />
                  </span>
                  <span className="flex items-center gap-1 text-white/70">
                    <span>{isArabic ? 'الإجراءات' : 'Actions'}</span>
                    <Command className="w-3 h-3 text-[#8B5CF6]" />
                    <span>K</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
              <div className="rounded-2xl bg-[#141b34]/70 border border-white/12 p-6 shadow-inner">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">Saudi Enterprise Traffic</h3>
                    <p className="text-xs text-white/60">Live telemetry across Riyadh & Jeddah regions</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-medium border border-emerald-500/30">
                    ● 99.99% Healthy
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8">
                    <span className="text-xs text-white/50 block">RPS Throughput</span>
                    <span className="text-2xl font-bold text-white">48,210</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8">
                    <span className="text-xs text-white/50 block">Avg Response</span>
                    <span className="text-2xl font-bold text-[#8B5CF6]">12ms</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/8">
                    <span className="text-xs text-white/50 block">Error Rate</span>
                    <span className="text-2xl font-bold text-white">0.001%</span>
                  </div>
                </div>
                <div className="h-24 w-full flex items-end gap-2 pt-2 border-b border-white/10">
                  {[40, 65, 55, 80, 95, 70, 85, 90, 100, 80, 95, 110, 105, 120].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${(h / 120) * 100}%` }}
                      className="flex-1 rounded-t bg-gradient-to-t from-[#8B5CF6]/30 to-[#8B5CF6] hover:brightness-125 transition-all"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AI COPILOT */}
          {activeTab === 'ai' && (
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
              <div className="rounded-2xl bg-[#141b34]/70 border border-white/12 p-6 shadow-inner">
                <div className="flex items-center gap-2 text-[#8B5CF6] mb-4">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-bold text-sm text-white">Rizm Autonomous Agent</span>
                </div>
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/8 text-white/90">
                    <span className="text-[#8B5CF6] font-bold">User:</span> Generate ZATCA Phase 2 compliant invoice synchronization pipeline.
                  </div>
                  <div className="p-3 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-white/90">
                    <span className="text-emerald-400 font-bold">Agent:</span> Synthesized cryptographic cryptographic stamping worker with automated CSR generation. Ready to deploy.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TERMINAL */}
          {activeTab === 'terminal' && (
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
              <div className="rounded-2xl bg-black/80 border border-white/15 p-5 font-mono text-xs text-white/80 shadow-inner">
                <div className="text-emerald-400 mb-2">$ rizm deploy --target=sa-central-1 --env=production</div>
                <div className="text-white/60 mb-1">✔ Validating enterprise credentials...</div>
                <div className="text-white/60 mb-1">✔ Packaging 3D spatial models & webhooks...</div>
                <div className="text-white/60 mb-1">✔ Establishing low-latency VPC peering in Riyadh...</div>
                <div className="text-[#8B5CF6] font-bold mt-3">⚡ Deployment complete. Live at https://app.rizm.sa (120ms)</div>
              </div>
            </div>
          )}

          {/* TAB 5: INTEGRATIONS */}
          {activeTab === 'integrations' && (
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
              <div className="rounded-2xl bg-[#141b34]/70 border border-white/12 p-6 shadow-inner">
                <h3 className="text-base font-bold text-white mb-4">Connected Saudi Gateways</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['ZATCA e-Invoice', 'Mudad Payroll', 'Qiwa Workforce', 'Absher Business'].map((gw, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col items-center justify-center text-center">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 mb-2 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                      <span className="text-xs font-medium text-white">{gw}</span>
                      <span className="text-[10px] text-white/50 mt-1">Active Sync</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dock Bar Selector (Reference Image 2) */}
        <div className="w-full pb-6 pt-2 flex flex-col items-center justify-center relative">
          {/* Active Tooltip Pill above Selected Dock Item */}
          <div className="mb-2">
            <span className="px-3 py-1 rounded-md bg-[#1d2238] border border-white/15 text-[11px] font-medium text-white shadow-lg">
              {currentTabInfo.label}
            </span>
          </div>

          {/* Dock Pill Container */}
          <div
            id="window-dock-capsule"
            className="rounded-2xl bg-[#0e1428]/95 backdrop-blur-2xl border border-white/20 p-1.5 flex items-center gap-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.8)]"
          >
            {dockTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative p-2.5 sm:p-3 rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    isActive
                      ? 'text-white border-2 border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.5),inset_0_0_8px_rgba(139,92,246,0.3)] bg-white/10 scale-105'
                      : 'text-white/60 hover:text-white border-2 border-transparent hover:bg-white/[0.05]'
                  }`}
                  aria-label={tab.label}
                >
                  <IconComponent className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Copy Toast Feedback */}
      {copiedToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#8B5CF6] text-white text-xs font-medium flex items-center gap-2 shadow-2xl animate-bounce">
          <Check className="w-3.5 h-3.5" />
          <span>Copied {copiedToast} to clipboard!</span>
        </div>
      )}

      {/* Bottom Dynamic Tagline (Reference Image 2) */}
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
