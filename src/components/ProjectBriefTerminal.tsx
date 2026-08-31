import React, { useState } from "react";
import {
  Terminal as TerminalIcon,
  Check,
  ArrowUpRight,
  AlertCircle,
  Sparkles,
} from "lucide-react";

interface ProjectBriefTerminalProps {
  lang?: "en" | "ar";
}

interface QuestionOption {
  id: string;
  labelEn: string;
  labelAr: string;
  cmdEn: string;
  cmdAr: string;
}

const PROJECT_OPTIONS: QuestionOption[] = [
  {
    id: "digital-product",
    labelEn: "Website or digital product",
    labelAr: "موقع أو منتج رقمي",
    cmdEn: "website-digital-product",
    cmdAr: "موقع-أو-منتج-رقمي",
  },
  {
    id: "business-system",
    labelEn: "Business system",
    labelAr: "نظام أعمال",
    cmdEn: "business-system",
    cmdAr: "نظام-أعمال",
  },
  {
    id: "ai-automation",
    labelEn: "AI automation",
    labelAr: "أتمتة بالذكاء الاصطناعي",
    cmdEn: "ai-automation",
    cmdAr: "أتمتة-ذكاء-اصطناعي",
  },
  {
    id: "payment-integration",
    labelEn: "Payment integration",
    labelAr: "ربط بوابات الدفع",
    cmdEn: "payment-integration",
    cmdAr: "ربط-بوابات-الدفع",
  },
];

const SOLVE_OPTIONS: QuestionOption[] = [
  {
    id: "manual-work",
    labelEn: "Replace manual work",
    labelAr: "تقليل العمل اليدوي",
    cmdEn: "replace-manual-work",
    cmdAr: "تقليل-العمل-اليدوي",
  },
  {
    id: "connect-systems",
    labelEn: "Connect existing systems",
    labelAr: "ربط الأنظمة الحالية",
    cmdEn: "connect-existing-systems",
    cmdAr: "ربط-الأنظمة-الحالية",
  },
  {
    id: "customer-journey",
    labelEn: "Improve the customer journey",
    labelAr: "تحسين رحلة العميل",
    cmdEn: "improve-customer-journey",
    cmdAr: "تحسين-رحلة-العميل",
  },
  {
    id: "new-service",
    labelEn: "Launch a new service",
    labelAr: "إطلاق خدمة جديدة",
    cmdEn: "launch-new-service",
    cmdAr: "إطلاق-خدمة-جديدة",
  },
];

const TIMELINE_OPTIONS: QuestionOption[] = [
  {
    id: "asap",
    labelEn: "As soon as possible",
    labelAr: "في أقرب وقت",
    cmdEn: "asap",
    cmdAr: "في-أقرب-وقت",
  },
  {
    id: "1-3-months",
    labelEn: "Within 1 to 3 months",
    labelAr: "خلال شهر إلى ثلاثة أشهر",
    cmdEn: "1-to-3-months",
    cmdAr: "خلال-1-إلى-3-أشهر",
  },
  {
    id: "exploring",
    labelEn: "Still exploring",
    labelAr: "ما زلت أستكشف الخيارات",
    cmdEn: "exploring",
    cmdAr: "استكشاف",
  },
];

export const ProjectBriefTerminal: React.FC<ProjectBriefTerminalProps> = ({
  lang = "en",
}) => {
  const isAr = lang === "ar";

  const [projectType, setProjectType] = useState<string>("");
  const [priority, setPriority] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("");
  const [context, setContext] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isExecuting, setIsExecuting] = useState<boolean>(false);

  const selectedProjectObj = PROJECT_OPTIONS.find((p) => p.id === projectType);
  const selectedPriorityObj = SOLVE_OPTIONS.find((s) => s.id === priority);
  const selectedTimelineObj = TIMELINE_OPTIONS.find((t) => t.id === timeline);

  const isReadyToRun = Boolean(projectType && priority);

  const handleRunBrief = () => {
    setError("");

    if (!projectType || !priority) {
      setError(
        isAr
          ? "اختر إجابة للسؤالين الأول والثاني للمتابعة."
          : "Select answers for the first two questions to proceed."
      );
      return;
    }

    const rawWhatsappNumber = import.meta.env.VITE_RIZM_WHATSAPP_NUMBER || "";
    const whatsappNumber = rawWhatsappNumber.replace(/\D/g, "");

    if (!whatsappNumber) {
      setError(
        isAr
          ? "رقم واتساب غير مهيأ بعد في الإعدادات (VITE_RIZM_WHATSAPP_NUMBER)."
          : "The WhatsApp number has not been configured (VITE_RIZM_WHATSAPP_NUMBER)."
      );
      return;
    }

    setIsExecuting(true);

    const projectText = isAr
      ? selectedProjectObj?.labelAr
      : selectedProjectObj?.labelEn;
    const priorityText = isAr
      ? selectedPriorityObj?.labelAr
      : selectedPriorityObj?.labelEn;
    const timelineText = selectedTimelineObj
      ? isAr
        ? selectedTimelineObj.labelAr
        : selectedTimelineObj.labelEn
      : "";

    const message = isAr
      ? [
          "مرحباً فريق ريزم، أود مناقشة مشروع جديد.",
          `نوع المشروع: ${projectText}`,
          `الأولوية: ${priorityText}`,
          timelineText ? `موعد البدء: ${timelineText}` : "",
          context.trim() ? `التفاصيل: ${context.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          "Hello RIZM, I would like to discuss a new project.",
          `Project type: ${projectText}`,
          `Priority: ${priorityText}`,
          timelineText ? `Timeline: ${timelineText}` : "",
          context.trim() ? `Context: ${context.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n");

    setTimeout(() => {
      setIsExecuting(false);
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        message
      )}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }, 350);
  };

  return (
    <div
      className="relative w-full max-w-2xl ltr:mr-auto rtl:ml-auto rounded-xl sm:rounded-2xl bg-[#0D0E15]/95 border border-white/15 p-4 sm:p-5 md:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl text-[#F5F3EE] transition-all duration-300"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Terminal Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          {/* Terminal Window Controls */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80 border border-[#E0443E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80 border border-[#DEA123]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80 border border-[#1AAB29]" />
          </div>

          <div
            className="flex items-center gap-1.5 font-mono text-[11px] text-white/70 tracking-tight"
            dir="ltr"
          >
            <TerminalIcon className="w-3 h-3 text-[#8B5CF6]" />
            <span className="text-[#A78BFA] font-medium">rizm@saudi:~$</span>
            <span>configure --brief</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#8B5CF6]"></span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A78BFA]/90 bg-[#8B5CF6]/10 px-2 py-0.5 rounded border border-[#8B5CF6]/30">
            {isReadyToRun
              ? isAr
                ? "جاهز للتنفيذ"
                : "READY"
              : isAr
              ? "في انتظار الإدخال"
              : "AWAITING INPUT"}
          </span>
        </div>
      </div>

      {/* Form Questionnaire Content */}
      <div className="mt-4 space-y-4">
        {/* Question 1 */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs text-[#8B5CF6] font-bold">01.</span>
            <h3 className="text-xs sm:text-sm font-semibold text-[#F5F3EE]">
              {isAr ? "ماذا تريد أن نبني؟" : "What are you building?"}
              <span className="text-[#8B5CF6] ml-1 text-xs font-mono">*</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PROJECT_OPTIONS.map((opt) => {
              const isSelected = projectType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setProjectType(isSelected ? "" : opt.id);
                    setError("");
                  }}
                  aria-pressed={isSelected}
                  className={`group relative flex items-center justify-between p-2 sm:p-2.5 px-3 rounded-lg border text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 ${
                    isSelected
                      ? "bg-[#8B5CF6]/20 border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.25)] text-white"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06] text-white/80"
                  } ${isAr ? "text-right flex-row-reverse" : ""}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-[10px] sm:text-[11px] transition-colors ${
                        isSelected ? "text-[#A78BFA]" : "text-white/40 group-hover:text-white/60"
                      }`}
                    >
                      --{opt.cmdEn}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium truncate">
                      {isAr ? opt.labelAr : opt.labelEn}
                    </span>
                    <div
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center border transition-all ${
                        isSelected
                          ? "bg-[#8B5CF6] border-[#8B5CF6] text-white"
                          : "border-white/20 bg-transparent opacity-40 group-hover:opacity-80"
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Question 2 */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs text-[#8B5CF6] font-bold">02.</span>
            <h3 className="text-xs sm:text-sm font-semibold text-[#F5F3EE]">
              {isAr ? "ما المشكلة التي يجب أن يحلها؟" : "What should this solve?"}
              <span className="text-[#8B5CF6] ml-1 text-xs font-mono">*</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SOLVE_OPTIONS.map((opt) => {
              const isSelected = priority === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setPriority(isSelected ? "" : opt.id);
                    setError("");
                  }}
                  aria-pressed={isSelected}
                  className={`group relative flex items-center justify-between p-2 sm:p-2.5 px-3 rounded-lg border text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 ${
                    isSelected
                      ? "bg-[#8B5CF6]/20 border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.25)] text-white"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06] text-white/80"
                  } ${isAr ? "text-right flex-row-reverse" : ""}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-[10px] sm:text-[11px] transition-colors ${
                        isSelected ? "text-[#A78BFA]" : "text-white/40 group-hover:text-white/60"
                      }`}
                    >
                      --{opt.cmdEn}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium truncate">
                      {isAr ? opt.labelAr : opt.labelEn}
                    </span>
                    <div
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center border transition-all ${
                        isSelected
                          ? "bg-[#8B5CF6] border-[#8B5CF6] text-white"
                          : "border-white/20 bg-transparent opacity-40 group-hover:opacity-80"
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Question 3 (Optional) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs text-[#8B5CF6] font-bold">03.</span>
              <h3 className="text-xs sm:text-sm font-semibold text-[#F5F3EE]">
                {isAr ? "متى تريد البدء؟" : "When do you want to move?"}
              </h3>
            </div>
            <span className="font-mono text-[10px] text-white/40">
              {isAr ? "(اختياري)" : "(optional)"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {TIMELINE_OPTIONS.map((opt) => {
              const isSelected = timeline === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTimeline(isSelected ? "" : opt.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex items-center justify-between p-2 sm:p-2.5 px-3 rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 ${
                    isSelected
                      ? "bg-[#8B5CF6]/20 border-[#8B5CF6] text-white shadow-[0_0_12px_rgba(139,92,246,0.2)]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06] text-white/80"
                  } ${isAr ? "flex-row-reverse" : ""}`}
                >
                  <span className="text-xs font-medium truncate">
                    {isAr ? opt.labelAr : opt.labelEn}
                  </span>
                  <div
                    className={`w-3.5 h-3.5 rounded flex items-center justify-center border transition-all ${
                      isSelected
                        ? "bg-[#8B5CF6] border-[#8B5CF6] text-white"
                        : "border-white/20 bg-transparent opacity-40 group-hover:opacity-80"
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Textarea Context */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="brief-context-input"
              className="text-xs font-medium text-white/80 flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-[#A78BFA]" />
              <span>
                {isAr
                  ? "أضف سؤالك أو أي تفاصيل مفيدة"
                  : "Add a question or useful context"}
              </span>
            </label>
            <span
              className={`font-mono text-[10px] ${
                context.length > 250 ? "text-[#FFBD2E]" : "text-white/40"
              }`}
            >
              {context.length} / 280
            </span>
          </div>

          <textarea
            id="brief-context-input"
            value={context}
            maxLength={280}
            onChange={(e) => setContext(e.target.value)}
            rows={2}
            placeholder={
              isAr
                ? "اكتب نبذة عن نظامك أو تفاصيل الربط المطلوب..."
                : "Describe your system stack or timeline specifics..."
            }
            className="w-full rounded-lg bg-black/40 border border-white/15 p-2.5 text-xs sm:text-sm text-[#F5F3EE] placeholder-white/25 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] focus:outline-none transition-all resize-none font-sans"
          />
        </div>

        {/* Live Command Preview Box */}
        <div
          className="rounded-lg bg-black/60 border border-white/10 p-2.5 sm:p-3 font-mono text-[11px] text-white/70 overflow-x-auto"
          dir="ltr"
        >
          <div className="flex items-center gap-1.5 text-[#A78BFA] mb-0.5 font-semibold">
            <span>$</span>
            <span>rizm brief</span>
          </div>
          <div className="space-y-0.5 pl-3 text-white/60">
            {selectedProjectObj ? (
              <div>
                <span className="text-[#8B5CF6]">--project</span>=
                <span className="text-[#27C93F]">
                  &quot;{selectedProjectObj.cmdEn}&quot;
                </span>
              </div>
            ) : (
              <div className="text-white/30"># --project=[select above]</div>
            )}

            {selectedPriorityObj ? (
              <div>
                <span className="text-[#8B5CF6]">--priority</span>=
                <span className="text-[#27C93F]">
                  &quot;{selectedPriorityObj.cmdEn}&quot;
                </span>
              </div>
            ) : (
              <div className="text-white/30"># --priority=[select above]</div>
            )}

            {selectedTimelineObj && (
              <div>
                <span className="text-[#8B5CF6]">--timeline</span>=
                <span className="text-[#27C93F]">
                  &quot;{selectedTimelineObj.cmdEn}&quot;
                </span>
              </div>
            )}

            {context.trim() && (
              <div>
                <span className="text-[#8B5CF6]">--context</span>=
                <span className="text-[#27C93F]">
                  &quot;{context.trim().slice(0, 40)}
                  {context.trim().length > 40 ? "..." : ""}&quot;
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Inline Error Message */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Terminal Run CTA Button */}
        <div className="pt-1">
          <button
            type="button"
            onClick={handleRunBrief}
            disabled={!isReadyToRun || isExecuting}
            aria-disabled={!isReadyToRun || isExecuting}
            className={`w-full relative group overflow-hidden flex items-center justify-between px-4 py-3 rounded-lg sm:rounded-xl font-mono text-xs sm:text-sm font-semibold transition-all duration-300 ${
              isReadyToRun && !isExecuting
                ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white shadow-[0_0_24px_rgba(139,92,246,0.45)] cursor-pointer"
                : "bg-white/5 text-white/30 border border-white/10 cursor-not-allowed"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] sm:text-xs tracking-wider ${
                  isReadyToRun
                    ? "bg-black/30 text-[#F5F3EE]"
                    : "bg-white/5 text-white/30"
                }`}
              >
                {isExecuting ? "[ EXECUTING ]" : "[ RUN ]"}
              </span>
              <span className="font-sans text-xs sm:text-sm font-bold">
                {isAr ? "تشغيل الموجز عبر واتساب" : "RUN BRIEF IN WHATSAPP"}
              </span>
            </div>

            <div className="flex items-center gap-1 text-[11px] opacity-80 group-hover:opacity-100 transition-opacity">
              <span className="hidden sm:inline font-mono">open://whatsapp</span>
              <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
