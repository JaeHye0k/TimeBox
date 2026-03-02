# TimeBox - 기술 아키텍처 문서

## 1. 기술 스택

| 항목 | 선택 | 비고 |
|------|------|------|
| 프레임워크 | Next.js 15 (App Router) | React 19 |
| 언어 | TypeScript 5 | strict 모드 |
| 스타일링 | Tailwind CSS 4 | 유틸리티 우선 |
| 상태 관리 | React Context + useReducer | 외부 라이브러리 없음 |
| 저장소 | localStorage | MVP 범위 |
| 패키지 매니저 | npm | - |

## 2. 디렉토리 구조

```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃 (폰트, 글로벌 Provider)
│   ├── page.tsx            # 메인 페이지 (3단계 스텝 UI)
│   └── globals.css         # Tailwind 글로벌 스타일
├── components/
│   ├── brain-dump/
│   │   ├── BrainDumpInput.tsx    # 태스크 입력 컴포넌트
│   │   └── BrainDumpList.tsx     # 태스크 목록 컴포넌트
│   ├── priority/
│   │   └── PrioritySelector.tsx  # Top 3 선택 컴포넌트
│   ├── timebox/
│   │   ├── TimeTable.tsx         # 시간 테이블 메인 컴포넌트
│   │   ├── TimeSlot.tsx          # 개별 30분 슬롯
│   │   └── TaskChip.tsx          # 배치된 태스크 칩
│   ├── steps/
│   │   └── StepNavigation.tsx    # 단계 네비게이션 (1→2→3)
│   └── common/
│       └── TaskItem.tsx          # 재사용 태스크 항목
├── hooks/
│   ├── useTasks.ts               # 태스크 CRUD 훅
│   ├── useTimeBlocks.ts          # 타임블록 CRUD 훅
│   └── useLocalStorage.ts        # localStorage 래퍼 훅
├── lib/
│   ├── types.ts                  # 공유 TypeScript 타입 (계약 파일)
│   ├── constants.ts              # 상수 정의
│   └── storage.ts                # localStorage 읽기/쓰기 유틸
└── contexts/
    └── AppContext.tsx             # 앱 전역 상태 Context
```

### 디렉토리 소유권

| 디렉토리 | 소유자 | 권한 |
|-----------|--------|------|
| `src/app/**/page.tsx` | Frontend | 읽기/쓰기 |
| `src/components/**` | Frontend | 읽기/쓰기 |
| `src/hooks/**` | Frontend | 읽기/쓰기 |
| `src/contexts/**` | Frontend | 읽기/쓰기 |
| `src/lib/storage.ts` | Backend | 읽기/쓰기 |
| `src/lib/types.ts` | 공유 | 읽기 전용 (Architect가 관리) |
| `src/lib/constants.ts` | 공유 | 읽기 전용 (Architect가 관리) |

## 3. 페이지/라우트 구조

MVP는 단일 페이지 앱(SPA 느낌)이므로 라우트는 하나다.

| 라우트 | 설명 |
|--------|------|
| `/` | 메인 페이지 - 3단계 스텝 UI를 포함 |

스텝 전환은 라우트가 아닌 **컴포넌트 상태**로 관리한다.

```
Step 1: Brain Dump → Step 2: Priority → Step 3: Timebox
```

## 4. 데이터 흐름

```
[사용자 입력]
    ↓
[BrainDumpInput] → useTasks.addTask() → AppContext dispatch
    ↓
[localStorage에 동기화] ← useLocalStorage 훅
    ↓
[PrioritySelector] → useTasks.togglePriority() → AppContext dispatch
    ↓
[TimeTable] → useTimeBlocks.assignBlock() → AppContext dispatch
    ↓
[localStorage에 동기화]
```

### 상태 흐름 요약

1. **Brain Dump 단계**: 태스크 생성/편집/삭제 → `tasks[]` 배열 업데이트
2. **Priority 단계**: 태스크에 `isPriority: true` 토글 (최대 3개) → `tasks[]` 업데이트
3. **Timebox 단계**: Priority 태스크를 시간 슬롯에 배치 → `timeBlocks[]` 배열 업데이트

## 5. 상태 관리 전략

### React Context + useReducer

외부 상태 관리 라이브러리 없이, React의 내장 도구만 사용한다.

```typescript
// AppContext 상태 구조
interface AppState {
  tasks: Task[];
  timeBlocks: TimeBlock[];
  currentStep: Step;
}

// Action 타입
type AppAction =
  | { type: 'ADD_TASK'; payload: { title: string } }
  | { type: 'UPDATE_TASK'; payload: { id: string; title: string } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'TOGGLE_PRIORITY'; payload: { id: string } }
  | { type: 'ASSIGN_TIME_BLOCK'; payload: TimeBlock }
  | { type: 'UNASSIGN_TIME_BLOCK'; payload: { id: string } }
  | { type: 'TOGGLE_TASK_COMPLETE'; payload: { id: string } }
  | { type: 'SET_STEP'; payload: { step: Step } }
  | { type: 'LOAD_STATE'; payload: AppState };
```

### localStorage 동기화

- 상태가 변경될 때마다 `useEffect`로 localStorage에 저장
- 앱 초기화 시 localStorage에서 상태를 불러옴 (`LOAD_STATE` 액션)

## 6. localStorage 스키마

```json
{
  "timebox:tasks": [
    {
      "id": "uuid-1",
      "title": "회의 준비",
      "isPriority": true,
      "isCompleted": false,
      "createdAt": "2026-03-03T09:00:00.000Z"
    }
  ],
  "timebox:timeBlocks": [
    {
      "id": "uuid-2",
      "taskId": "uuid-1",
      "startSlot": 18,
      "endSlot": 20
    }
  ],
  "timebox:currentStep": 1
}
```

- 키 접두사 `timebox:`로 네임스페이스 구분
- 슬롯 인덱스: 0 = 06:00~06:30, 1 = 06:30~07:00, ..., 35 = 23:30~24:00

## 7. 컴포넌트 렌더링 전략

MVP에서는 localStorage를 사용하므로 **모든 컴포넌트가 Client Component**이다.

- `layout.tsx`: `'use client'` — AppProvider로 전체 앱을 감쌈
- `page.tsx`: `'use client'` — 현재 스텝에 따라 컴포넌트 전환
- 모든 `components/**`: `'use client'` — 상태와 이벤트 핸들러 사용
