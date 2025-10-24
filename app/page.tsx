// app/page.tsx
import Link from "next/link";

/**
 * 미션 2: 리팩토링 챌린지 홈 페이지 (TailwindCSS)
 * "Before" (레거시)와 "After" (RSC) 페이지로 안내합니다.
 */
export default function MissionHomePage() {
  return (
    // 'body'에 직접 스타일을 적용하는 대신, globals.css에서 기본 배경/글꼴을 설정하고
    // 여기서는 컨테이너 래퍼를 사용합니다.
    <div className="bg-gray-50 text-gray-800 min-h-screen">
      <div className="max-w-4xl mx-auto py-10 px-6">
        <header className="text-center mb-12 pb-5 border-b border-gray-200">
          <h1 className="text-4xl font-bold mb-3 text-gray-900">
            Deep FE & Performance (Next.js)
          </h1>
          <h2 className="text-2xl text-gray-600 font-medium">
            Mission 2: Refactoring a Complex Client Component
          </h2>
          <p className="text-lg text-gray-700 mt-4 max-w-2xl mx-auto">
            거대한 클라이언트 컴포넌트를 React Server Components (RSC)로
            리팩토링하여
            <br />
            서버/클라이언트 경계를 최적화하고 성능을 극대화합니다.
          </p>
        </header>

        <nav className="grid md:grid-cols-2 gap-6">
          {/* 1. Before (레거시) */}
          <Link
            href="/dashboard/legacy-dashboard"
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm transition-all
                       hover:shadow-md hover:border-red-400"
          >
            <h3 className="text-2xl font-semibold mb-3">
              Go to Legacy Dashboard ➡️
            </h3>
            <p className="text-base mb-4 min-h-[40px]">
              <b>[Before]</b> <code>&quot;use client&quot;</code>, <code>useEffect</code>,{" "}
              <code>useState</code>로 떡칠이 된 레거시 페이지입니다.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Client-side 워터폴</li>
              <li>
                무거운 <code>recharts</code> 라이브러리 번들 포함
              </li>
              <li>수동 로딩/에러 상태 관리</li>
            </ul>
          </Link>

          {/* 2. After (RSC) */}
          <Link
            href="/dashboard/rsc-dashboard"
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm transition-all
                       hover:shadow-md hover:border-green-500"
          >
            <h3 className="text-2xl font-semibold mb-3">
              Go to RSC Dashboard 🚀
            </h3>
            <p className="text-base mb-4 min-h-[40px]">
              <b>[After]</b> RSC로 리팩토링하여 최적화할 타겟 페이지입니다.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Server-side 데이터 페칭</li>
              <li>
                <code>&lt;Suspense&gt;</code> 및 <code>error.tsx</code> 활용
              </li>
              <li>
                인터랙티브 차트(<code>recharts</code>)만 Client로 분리
              </li>
            </ul>
          </Link>
        </nav>
      </div>
    </div>
  );
}
