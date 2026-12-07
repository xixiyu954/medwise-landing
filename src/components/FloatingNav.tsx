import { ArrowUpRight, List, ShieldPlus, X } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { WORKBENCH_URL } from '../data/medwiseData';

const NAV_LINKS = [
  { id: 'demo', label: '核对示例' },
  { id: 'capabilities', label: '收录范围' },
  { id: 'workflow', label: '怎么使用' },
  { id: 'faq', label: '常见疑问' },
];

export function FloatingNav() {
  const [activeId, setActiveId] = useState<string>('demo');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const syncActiveSection = () => {
      rafId = 0;
      const anchorY = window.innerHeight * 0.32;
      let current = NAV_LINKS[0].id;
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncActiveSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E2E6E3] bg-[#FAFAF8]/95 backdrop-blur-sm">
        <nav
          aria-label="主导航"
          className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#111312] transition-opacity duration-300 ease-editorial hover:opacity-75"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0B5D56] text-white">
              <ShieldPlus size={16} weight="bold" aria-hidden="true" />
            </span>
            <span className="title-3 text-[#111312] tracking-tight whitespace-nowrap">
              药懂你
              <span className="ml-1.5 font-mono caption-4 text-[#6B7470]">MedWise</span>
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-active={isActive}
                    aria-current={isActive ? 'page' : undefined}
                    className={`editorial-link-underline title-4 py-1 transition-colors duration-300 ease-editorial whitespace-nowrap ${
                      isActive ? 'text-[#111312]' : 'text-[#4E5652] hover:text-[#111312]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#111312] px-3.5 py-2 button-sm text-white transition-[transform,background-color] duration-300 ease-editorial hover:bg-[#0B5D56] active:scale-[0.98] whitespace-nowrap min-h-[40px]"
            >
              <span>打开工作台</span>
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? '关闭导航菜单' : '打开导航菜单'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E6E3] bg-white text-[#111312] transition-transform duration-300 ease-editorial active:scale-[0.98]"
            >
              <span
                className={`inline-flex transition-transform duration-300 ease-editorial ${
                  menuOpen ? 'rotate-90' : 'rotate-0'
                }`}
              >
                {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Solid full-height mobile drawer (zero bleed-through, 60ms staggered reveal) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden bg-[#FAFAF8] transition-opacity duration-300 ease-editorial ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-24 pb-10">
          <ul className="flex flex-col gap-6">
            {NAV_LINKS.map((item, idx) => (
              <li
                key={item.id}
                style={{
                  transitionDelay: menuOpen ? `${Math.min(idx * 60, 360)}ms` : '0ms',
                }}
                className={`transition-[transform,opacity] duration-500 ease-editorial ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
              >
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="heading-4 text-[#111312] block py-1"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            style={{ transitionDelay: menuOpen ? '240ms' : '0ms' }}
            className={`border-t border-[#E2E6E3] pt-6 transition-[transform,opacity] duration-500 ease-editorial ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <a
              href={WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B5D56] px-4 py-3 button-md text-white transition-[transform,background-color] duration-300 ease-editorial hover:bg-[#084742] active:scale-[0.98] min-h-[48px]"
            >
              <span>打开 V10.0 审方工作台</span>
              <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <p className="caption-2 text-[#6B7470] mt-3">
              纯浏览器本地离线运行 · 不注册账号 · 不替代医师诊疗
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
