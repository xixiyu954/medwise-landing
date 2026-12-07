import { useGSAP } from '@gsap/react';
import { ArrowUpRight, GitBranch } from '@phosphor-icons/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { GITHUB_URL, VERIFIED_METRICS, WORKFLOW_STEPS } from '../data/medwiseData';
import CountUp from './reactbits/CountUp/CountUp';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Dark Monograph Section (#181818)
 * Open hairline columns (not 3 identical boxes) + verified open-source metrics (CountUp)
 * + explicit candid boundaries ("药懂你不做什么")
 */
export function WorkflowAndProofSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          allowMotion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const reduce = context.conditions?.reduceMotion;
          if (reduce) {
            gsap.set('.workflow-step-col', { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.from('.workflow-step-col', {
            y: 24,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.workflow-steps-grid',
              start: 'top 82%',
              once: true,
            },
          });
        },
      );

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="bg-[#181818] text-white py-20 md:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-[600px]">
            <h2 className="heading-3 text-white mb-3">
              打开就能查，不用建账号
            </h2>
            <p className="body-3 text-[#B3B9B5]">
              整个过程都在本地完成，查完可直接打印给家里人，或导出到复诊备忘里。
            </p>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#313131] bg-[#1F1F1F] px-4 py-2.5 button-sm text-white transition-[background-color,border-color,transform] duration-300 ease-editorial hover:bg-[#272727] hover:border-[#4A4A4A] active:scale-[0.98] shrink-0 self-start md:self-auto"
          >
            <GitBranch size={16} weight="bold" aria-hidden="true" />
            <span>查看开源代码与 200 题测试集</span>
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </a>
        </div>

        {/* Open Hairline Editorial Columns (replaces 3 identical SaaS boxes) */}
        <div className="workflow-steps-grid grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-20">
          {WORKFLOW_STEPS.map((step) => (
            <article
              key={step.num}
              className="workflow-step-col border-t border-[#313131] pt-6"
            >
              <div className="font-mono caption-3 text-[#7DD3C8] mb-4">{step.num}</div>
              <h3 className="title-1 text-white mb-3">{step.title}</h3>
              <p className="body-6 text-[#B3B9B5] leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>

        {/* Verified Open-Source Metrics Bar (React Bits CountUp) */}
        <div className="border-t border-[#313131] pt-12 mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {VERIFIED_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono heading-2 text-white tabular-nums">
                    <CountUp
                      to={metric.value}
                      from={0}
                      duration={1.25}
                      easing="expo"
                      trigger="view"
                      mode="count"
                    />
                  </span>
                  <span className="title-2 text-[#8D9691]">{metric.unit}</span>
                </div>
                <div className="title-4 text-white">{metric.label}</div>
                <p className="caption-2 text-[#8D9691]">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Candid Limitations Admission (anti-slop honesty per copy-voice.md) */}
        <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-5 sm:p-6 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <span className="caption-3 text-[#7DD3C8] shrink-0">药懂你不做什么</span>
          <p className="body-6 text-[#C7CDC9] max-w-[820px] leading-relaxed">
            不开处方、不替代医生面诊，也不适合急症发作时使用。目前收录的是 10 个科室里最常见的 120 种药与 10 类含西药中成药，清单之外的药品或中药汤剂请直接核对原厂说明书并咨询执业医师、药师。
          </p>
        </div>
      </div>
    </section>
  );
}
