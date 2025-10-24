# Next RSC Architecture Lab

**목적:**  
기존에 `useEffect`, `useState` 중심으로 만들어진 **레거시 클라이언트 대시보드 페이지**를,  
**React Server Components (RSC)** 기반으로 **성능 최적화 / 아키텍처 개선 / 에러 처리 구조화**를 실습하는 프로젝트.

---

## ✅ 프로젝트 목표

| 단계 | 내용 | 완료 여부 |
|------|------|-----------|
| 1 | Next.js 15 + App Router 기반 프로젝트 생성 (`next-rsc-lab`) | ✅ |
| 2 | `/dashboard/legacy-dashboard`: useEffect/useState 기반 레거시 페이지 구현 | ✅ |
| 3 | `/dashboard/rsc-dashboard`: RSC 기반 페이지 분리 및 서버 컴포넌트 적용 | ✅ |
| 4 | SalesChart를 클라이언트 컴포넌트 + **dynamic import**로 분리 (번들 사이즈 감소) | ✅ |
| 5 | `/dashboard/rsc-dashboard/error.tsx` 추가 → 페이지 레벨 에러 처리 | ✅ |
| 6 | 구역별 Suspense & 에러 경계 분리 (진행 예정) | ☐ |
| 7 | 병렬 라우트(@slot) 활용하여 ActiveLogs 에러 고립 (선택/확장 목표) | ☐ |

---

## 📁 폴더 구조

```bash
app/
  dashboard/
    legacy-dashboard/     # 기존 레거시 페이지 (Client Components)
    rsc-dashboard/        # 리팩토링된 RSC 기반 페이지
      error.tsx           # Page-level Error Boundary (RSC 전역)
      components/
        user-profile.tsx
        sales-chart.tsx       # (서버) 데이터 fetch + 클라 섬 호출
        sales-chart.client.tsx# 클라이언트 UI + 라이브러리(recharts)
        skeleton.tsx
    types/
    api/
```

---

## 🚀 실행 및 빌드 방법 (pnpm)

### 1) 패키지 설치
    pnpm install

### 2) 개발 서버 실행
    pnpm dev
    # http://localhost:3000

### 3) 프로덕션 빌드
    pnpm build

### 4) 빌드 결과 실행
    pnpm start

---

## 🔍 Legacy vs RSC 비교

| 항목 | Legacy Dashboard | RSC Dashboard |
|------|------------------|---------------|
| 데이터 로딩 | 클라이언트 useEffect | 서버 컴포넌트 async/await |
| 번들 크기 | Recharts 포함 → 큼 | dynamic import로 분리 |
| Skeleton | 컴포넌트 내부 조건 분기 | `<Suspense fallback>` |
| 에러 처리 | 없음 | `/error.tsx` + reset() |
| 렌더링 위치 | CSR 위주 | SSR + Streaming |

---

## ⚠️ 레거시 방식의 문제점

- useEffect / useState 남발 → UI·로직 혼재
- waterfall 요청 구조 → 느린 초기 표시
- Recharts 포함된 초기 번들로 성능 저하
- 에러 발생 시 페이지 전체가 깨짐 (복구 불가)

---

## ✅ RSC로 개선된 점

- 서버에서 데이터 fetch → 클라이언트 JS 의존 감소  
- Suspense 사용 → fallback 기반의 자연스러운 로딩  
- `next/dynamic` + Recharts 분리 → First Load JS 감소  
- `/dashboard/rsc-dashboard/error.tsx`로 서버 에러 복구 가능  
- 코드 구조를 UI / 데이터 / 로직으로 분리하기 쉬워짐  

---

## 📌 접근 가능한 경로

| URL | 설명 |
|-----|------|
| `/dashboard/legacy-dashboard` | 기존 클라이언트 방식 |
| `/dashboard/rsc-dashboard` | RSC 기반 개선 페이지 |

---

## 🛠 다음 계획

- [ ] ActiveLogs를 개별 에러 경계로 격리 (slot 또는 soft-error 방식)  
- [ ] fetch 캐싱 / `revalidate` / 태그 기반 갱신 전략 추가  
- [ ] Lighthouse 성능 비교 및 README 반영  

---

## 📚 주요 키워드

- React Server Components (RSC)  
- Next.js App Router (`app/`)  
- Suspense & Streaming SSR  
- Dynamic Import & Bundle Splitting  
- Error Boundary (`error.tsx`)  
- 병렬 라우트(Parallel Routes / @slot)

---