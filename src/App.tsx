import { ArrowLeft, ShieldPlus } from '@phosphor-icons/react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { EvidenceAndProblemSection } from './components/EvidenceAndProblemSection';
import { FaqAndFinalCtaSection } from './components/FaqAndFinalCtaSection';
import { FloatingNav } from './components/FloatingNav';
import { HeroSection } from './components/HeroSection';
import { TaglineRevealSection } from './components/TaglineRevealSection';
import { WorkflowAndProofSection } from './components/WorkflowAndProofSection';
import { WORKBENCH_URL } from './data/medwiseData';

function NotFoundView() {
  return (
    <main className="min-h-screen bg-[#FAFAF8] px-6 py-24 flex items-center justify-center">
      <div className="max-w-[480px] rounded-2xl border border-[#E2E6E3] bg-white p-8 text-center">
        <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B5D56] text-white">
          <ShieldPlus size={24} weight="bold" aria-hidden="true" />
        </span>
        <p className="font-mono caption-3 text-[#0B5D56] mb-2">404</p>
        <h1 className="heading-4 text-[#111312] mb-3">未找到您访问的页面</h1>
        <p className="body-6 text-[#4E5652] mb-6">
          您打开的地址可能已调整。您可以返回药懂你首页，或直接前往 V10.0 审方工作台。
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#111312] px-4 py-2.5 button-sm text-white hover:bg-[#0B5D56] transition-colors min-h-[44px]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>返回官网首页</span>
          </a>
          <a
            href={WORKBENCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-[#E2E6E3] bg-[#FAFAF8] px-4 py-2.5 button-sm text-[#111312] hover:bg-[#F2F4F2] transition-colors min-h-[44px]"
          >
            进入审方工作台
          </a>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isHome = path === '/' || path === '/index.html' || path === '';

  if (!isHome) {
    return <NotFoundView />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111312]">
      <a href="#main-content" className="skip-link">
        跳至主内容
      </a>

      <FloatingNav />

      <main id="main-content">
        <HeroSection />
        <EvidenceAndProblemSection />
        <TaglineRevealSection />
        <CapabilitiesSection />
        <WorkflowAndProofSection />
        <FaqAndFinalCtaSection />
      </main>
    </div>
  );
}
