# 📚 독서 기록장

React + Supabase로 만든 독서 기록 SPA. 책 한 권(제목·저자·별점·감상)을 등록/조회/수정/삭제할 수 있습니다.

## 기술 스택
- React 18, React Router 6, Vite
- Supabase (PostgreSQL, 클라이언트 SDK 직접 연동)
- 순수 CSS, JavaScript
- 배포: Vercel

## 실행 방법
```bash
npm install
cp .env.example .env     # .env에 Supabase URL / anon key 입력
npm run dev
```

### Supabase 준비
1. supabase.com에서 프로젝트 생성
2. SQL Editor에서 `supabase-setup.sql` 실행
3. Project Settings > API 에서 URL과 anon public key를 `.env`에 입력

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### 배포 (Vercel)
1. GitHub에 push (`.env`는 `.gitignore`에 포함되어 올라가지 않음)
2. Vercel에서 레포 Import
3. Settings > Environment Variables 에 위 두 값을 등록 후 Deploy
4. `vercel.json`이 새로고침 시 404가 나지 않도록 처리

## 라우트
| 경로 | 화면 |
|---|---|
| `/` | 홈 |
| `/books` | 목록 (검색/정렬) |
| `/books/:id` | 상세 (삭제) |
| `/books/new` | 등록 |
| `/books/:id/edit` | 수정 |
| `/about` | 소개 |
| `*` | Not Found |

## 폴더 구조
```
src/
  pages/        라우트 단위 화면
  components/   재사용 UI 컴포넌트 (Button, Input, TextArea, Card, Loading, ErrorState, EmptyState, Notice, RatingStars, BookCard, BookList, SearchBar, BookForm, Layout)
  hooks/        useBooks, useBook, useDebounce
  lib/          supabase 클라이언트, booksApi(CRUD 함수)
```

## 설계 설명
- **컴포넌트 분리 기준**: 라우트와 데이터 요청을 다루는 것은 `pages`, props만 받아 그리는 것은 `components`로 나눴습니다. 로딩/에러/빈 상태는 `Loading`, `ErrorState`, `EmptyState` 3개로 모든 페이지에서 통일했습니다.
- **props vs state**: 검색어·정렬은 `BookListPage`가 state로 갖고 `SearchBar`에는 props와 변경 함수로 내려줍니다(상태 끌어올리기). 폼 입력값은 `BookForm` 내부 state입니다.
- **useEffect와 데이터 요청**: `useBooks`는 `keyword`/`sort`, `useBook`은 `id`가 의존성입니다. 값이 바뀌면 effect가 다시 실행되어 재요청합니다.
- **상태 변경 → 렌더링 변화 지점**
  1. 검색어/정렬 변경 → 목록이 다시 조회되어 바뀜
  2. 폼 입력 → 미리보기(제목·저자·별점)가 즉시 바뀜
  3. 저장/수정/삭제 성공 → 목록으로 이동하며 알림 표시
  4. 제출 중 → 버튼이 "처리 중..."으로 바뀌고 비활성화
- **흐름 예시(등록)**: `/books/new` 라우트 → `BookNewPage` → `BookForm` 입력 이벤트 → state 갱신 → 제출 시 검증 → `createBook` 호출 → 성공 시 `/books/:id`로 이동 → `useBook`이 상세 조회 후 렌더링
