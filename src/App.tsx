/** Figma 에셋은 데스크톱 Figma가 켜져 있을 때 localhost:3845 에서 제공됩니다. */
const HERO_BG =
  "http://localhost:3845/assets/4150670b6904e78f9d97b074475c28b6b6c37887.png";

function IconChevron() {
  return (
    <svg width={10} height={5} viewBox="0 0 10 5" className="shrink-0" aria-hidden>
      <path
        d="M1 1.5L5 4L9 1.5"
        stroke="#858699"
        strokeWidth={1.2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconAttach() {
  return (
    <svg width={14} height={14} viewBox="0 0 14 14" fill="none" aria-hidden className="opacity-80">
      <path
        d="M11.5 5.25L6.65 10.1C5.59 11.16 3.91 11.16 2.85 10.1C1.79 9.04 1.79 7.36 2.85 6.3L7.7 1.45"
        stroke="white"
        strokeWidth={1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 3.85L4.55 8.4"
        stroke="white"
        strokeWidth={1.15}
        strokeLinecap="round"
      />
    </svg>
  );
}

function Background() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-10"
      aria-hidden
    >
      <div className="absolute inset-0 bg-black" />
      <img
        alt=""
        className="absolute left-0 top-0 h-[110%] w-full max-w-[1440px] object-cover"
        src={HERO_BG}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
    </div>
  );
}

function Header() {
  return (
    <header className="relative z-20 flex w-full max-w-[1440px] items-center justify-between px-8 py-4 sm:px-14">
      <div className="flex flex-wrap items-center gap-8 text-white sm:gap-[50px]">
        <p className="font-['Inter',sans-serif] text-[19.375px] font-bold leading-[19.375px]">
          ScreenFlow
        </p>
        <nav className="flex gap-6 text-[14px] font-normal leading-[14px] sm:gap-[23px]">
          <a className="text-white/90 hover:text-white" href="#">
            아카이브
          </a>
          <a className="text-white/90 hover:text-white" href="#">
            내 프로필
          </a>
        </nav>
      </div>
      <div className="flex items-center gap-6 sm:gap-8">
        <a className="whitespace-nowrap text-[14px] text-white/90 hover:text-white" href="#">
          로그인
        </a>
        <button
          type="button"
          className="rounded border border-[#575bc7] bg-[#575bc7] px-3.5 py-2 text-[13px] font-normal text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.09)] transition hover:brightness-110"
        >
          무료로 시작하기
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 pb-16 pt-8 sm:px-8">
      <div className="flex max-w-[472px] flex-col items-center gap-2 text-center">
        <h1 className="text-[28px] font-semibold leading-[1.3] text-white sm:text-[36px]">
          <span className="block">레퍼런스 플로우</span>
          <span className="block">아직도 수작업으로 캡쳐하시나요?</span>
        </h1>
        <div className="h-px w-full max-w-[472px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <p className="text-[15px] font-normal leading-[22px] text-white/50">
          이제 링크 한 줄로 레퍼런스를 자동으로 수집하고, 공유하세요.
        </p>
      </div>

      <div className="mt-10 w-full max-w-[700px] rounded-2xl border-[0.5px] border-[#292b41] bg-[#1f2130] p-3 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] sm:p-4">
        <div className="min-h-[101px] px-1 pt-1">
          <p className="text-left text-[15px] leading-[22px] text-[#4c4f6b]">
            시작할 웹 페이지 URL을 입력하세요.(기본 값으로 Https:// 설정)
          </p>
        </div>
        <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <label className="sr-only">캡쳐 깊이</label>
            <div className="w-full min-w-[160px] sm:w-[173px]">
              <div className="flex items-center justify-between rounded-md border border-[#393a4b] bg-[#292a35] py-0.5 pl-2.5 pr-3">
                <span className="truncate text-[13px] text-[#d2d3e0]">
                  메인+ 1단계 링크(깊이1)
                </span>
                <IconChevron />
              </div>
            </div>
            <label className="sr-only">캡쳐 개수</label>
            <div className="w-full min-w-[160px] sm:w-[173px]">
              <div className="flex items-center justify-between rounded-md border border-[#393a4b] bg-[#292a35] py-0.5 pl-2.5 pr-3">
                <span className="truncate text-[13px] text-[#d2d3e0]">최대 10개 캡쳐</span>
                <IconChevron />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              className="rounded p-[7px] transition hover:bg-white/5"
              aria-label="첨부"
            >
              <IconAttach />
            </button>
            <button
              type="button"
              className="rounded border border-[#575bc7] bg-[#575bc7] px-3.5 py-1.5 text-[12px] font-medium text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.09)] transition hover:brightness-110"
            >
              캡쳐 시작
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PainSection() {
  const cards = [
    {
      title: (
        <>
          화면 캡쳐하다가
          <br />
          중간 단계를 빼먹은 경험
        </>
      ),
      quote: (
        <>
          “와 처음부터 다시 돌아가서
          <br />
          이 단계만 캡쳐 해야 하네...”
        </>
      ),
    },
    {
      title: "참고할 경쟁사 서비스만 30개, 인력은 나 혼자",
      quote: (
        <>
          “10장씩 30개면 300갠데
          <br />
          이걸 언제 다캡쳐해...”
        </>
      ),
    },
    {
      title: (
        <>
          레퍼런스 열심히 모았는데
          <br />
          필요할 때 찾지 못한 경험
        </>
      ),
      quote: (
        <>
          “지난번에 로그인 페이지
          <br />
          레퍼런스를 어디에 뒀더라..?”
        </>
      ),
    },
  ];

  return (
    <section className="relative z-10 mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-8">
      <div className="mx-auto flex max-w-[1106px] flex-col items-center gap-10">
        <div className="flex max-w-[591px] flex-col items-center gap-2 text-center">
          <h2 className="text-[28px] font-semibold leading-[1.3] text-white sm:text-[36px]">
            <span className="block">혹시 이런 사소한 문제 때문에</span>
            <span className="block">불필요한 시간을 낭비한 경험, 있으신가요?</span>
          </h2>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <p className="text-[15px] font-normal leading-[22px] text-white/50">
            복잡한 설정이나 다운로드 없이 링크 넣고 필요한 부분만 바로 다운로드.
          </p>
        </div>

        <div className="grid w-full gap-6 md:grid-cols-3 md:gap-[25px]">
          {cards.map((card, i) => (
            <article
              key={i}
              className="flex min-h-[210px] flex-col rounded-2xl border border-white/[0.05] bg-white/[0.02] px-6 py-8 text-center shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)]"
            >
              <h3 className="text-[18px] font-normal leading-[1.3] text-white">{card.title}</h3>
              <p className="mt-6 text-[15px] font-normal leading-[22px] text-white/60">{card.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="relative z-10 mx-auto flex w-full max-w-[896px] flex-col items-center px-4 pb-24 pt-8 text-center">
      <h2 className="text-[28px] font-semibold leading-[1.3] text-white sm:text-[36px]">
        지금 바로 시작해보세요
      </h2>
      <p className="mt-4 text-[15px] font-normal leading-[22px] text-white/70">
        복잡한 설정 없이 링크 하나로 웹 레퍼런스를 수집하세요
      </p>
      <button
        type="button"
        className="mt-8 rounded border border-[#575bc7] bg-[#575bc7] px-3.5 py-3 text-[15px] font-normal leading-[22px] text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.09)] transition hover:brightness-110"
      >
        무료로 시작하기
      </button>
    </section>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0b0b16] text-white">
      <Background />
      <div className="relative z-10 mx-auto min-h-screen w-full max-w-[1440px]">
        <Header />
        <Hero />
        <PainSection />
        <CtaSection />
      </div>
    </div>
  );
}
