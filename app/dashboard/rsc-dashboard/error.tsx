// app/dashboard/error.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardError(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { error, reset } = props;
  const [copied, setCopied] = useState(false);

  // 클라이언트 로깅 또는 외부 에러 수집기 연동 지점
  useEffect(() => {
    // 예: Sentry.captureException(error) 등
    // 여기서는 개발 편의를 위해 콘솔에만 기록
    // eslint-disable-next-line no-console
    console.error("[dashboard:error]", {
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  const copyDigest = async () => {
    if (!error.digest) return;
    try {
      await navigator.clipboard.writeText(error.digest);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 무시
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-lg border border-red-300 bg-red-50 p-5">
        <h2 className="mb-2 text-xl font-semibold text-red-700">
          Something went wrong in Dashboard
        </h2>
        <p className="mb-4 text-red-700/90">
          {error.message || "Unknown error occurred."}
        </p>

        {/* 에러 상세(접기/펼치기) */}
        <details className="mb-4 rounded-md bg-white p-3 text-sm text-red-800">
          <summary className="cursor-pointer select-none font-medium text-red-700">
            Error details
          </summary>
          <div className="mt-2 space-y-1">
            {error.digest && (
              <p>
                <span className="font-medium">Digest:</span>{" "}
                <code>{error.digest}</code>
              </p>
            )}
            {/* 개발 시 스택 노출 – 운영환경에서는 숨기세요 */}
            {process.env.NODE_ENV !== "production" && (
              <pre className="whitespace-pre-wrap rounded bg-red-100 p-2 text-xs">
                {String(error.stack || "").slice(0, 4000)}
              </pre>
            )}
          </div>
        </details>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={reset}
            className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Retry section
          </button>

          <button
            onClick={() => location.reload()}
            className="rounded-md border px-4 py-2 hover:bg-red-100"
          >
            Reload page
          </button>

          <Link
            href="/dashboard/legacy-dashboard"
            className="rounded-md border px-4 py-2 hover:bg-red-100"
          >
            Go to legacy dashboard
          </Link>

          <button
            disabled={!error.digest}
            onClick={copyDigest}
            className="rounded-md border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-red-100"
            title={error.digest ? "Copy error digest" : "No digest available"}
          >
            {copied ? "Copied!" : "Copy error id"}
          </button>
        </div>

        <p className="mt-4 text-xs text-red-700/80">
          Tip: This error boundary only covers the <code>/dashboard</code>{" "}
          segment. Each child section can still have its own Suspense/Boundary
          for finer control.
        </p>
      </div>
    </div>
  );
}
