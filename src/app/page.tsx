import SajuForm from "@/components/SajuForm";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/30 via-slate-950 to-slate-950"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-20 h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-20 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col px-4 py-10 sm:px-6 sm:py-16">
        <header className="mb-10 text-center">
          <p className="mb-3 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium tracking-wide text-violet-300">
            사주 기반 가사 생성 SaaS
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            나만의 사주 가사
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-base">
            생년월일과 태어난 시간을 입력하면
            <br className="hidden sm:block" />
            당신의 사주에 맞는 가사를 만들어 드립니다.
          </p>
        </header>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-8">
          <SajuForm />
        </div>

        <footer className="mt-8 text-center text-xs text-slate-500">
          1단계 · 폼 UI 프로토타입
        </footer>
      </div>
    </main>
  );
}
