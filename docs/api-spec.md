# TimeBox - API/인터페이스 명세

## 개요

MVP에서는 서버 API 없이 localStorage 기반으로 동작한다.
이 문서는 주요 커스텀 훅과 유틸 함수의 인터페이스를 정의한다.

---

## 1. 커스텀 훅

### 1.1 `useTasks`

태스크 CRUD 및 우선순위 관리를 담당하는 훅.

```typescript
function useTasks(): {
  // 상태
  tasks: Task[];
  priorityTasks: Task[];       // isPriority === true인 태스크 (최대 3개)
  priorityCount: number;       // 현재 우선순위 선택 개수

  // 액션
  addTask: (title: string) => void;
  updateTask: (id: string, title: string) => void;
  deleteTask: (id: string) => void;
  togglePriority: (id: string) => void;
  toggleComplete: (id: string) => void;
};
```

**규칙:**
- `togglePriority`: 이미 3개가 선택된 상태에서 추가 선택 시 무시
- `deleteTask`: 해당 태스크에 연결된 `timeBlocks`도 함께 삭제

### 1.2 `useTimeBlocks`

시간 테이블의 블록 배치를 관리하는 훅.

```typescript
function useTimeBlocks(): {
  // 상태
  timeBlocks: TimeBlock[];

  // 액션
  assignBlock: (taskId: string, startSlot: number, endSlot: number) => void;
  unassignBlock: (id: string) => void;
  getBlocksByTask: (taskId: string) => TimeBlock[];
  getBlockBySlot: (slotIndex: number) => TimeBlock | undefined;
};
```

**규칙:**
- `assignBlock`: 이미 배치된 슬롯에 덮어쓰기 불가 (충돌 시 무시)
- 슬롯 인덱스: 0~35 (06:00~24:00, 30분 단위)

### 1.3 `useLocalStorage`

localStorage 읽기/쓰기를 위한 제네릭 래퍼 훅.

```typescript
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void];
```

---

## 2. Context

### 2.1 `AppContext`

앱 전역 상태를 관리하는 React Context.

```typescript
// Provider
function AppProvider({ children }: { children: React.ReactNode }): JSX.Element;

// Consumer 훅
function useAppContext(): {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
};
```

---

## 3. 유틸리티 함수

### 3.1 `src/lib/storage.ts`

localStorage 직접 접근을 위한 유틸리티.

```typescript
// 데이터 불러오기
function loadState(): AppState | null;

// 데이터 저장
function saveState(state: AppState): void;

// 초기화 (데이터 삭제)
function clearState(): void;
```

---

## 4. 상수 (`src/lib/constants.ts`)

```typescript
const STORAGE_KEYS = {
  TASKS: 'timebox:tasks',
  TIME_BLOCKS: 'timebox:timeBlocks',
  CURRENT_STEP: 'timebox:currentStep',
} as const;

const MAX_PRIORITY_COUNT = 3;

const TIME_CONFIG = {
  START_HOUR: 6,      // 06:00
  END_HOUR: 24,       // 24:00
  SLOT_MINUTES: 30,   // 30분 단위
  TOTAL_SLOTS: 36,    // (24 - 6) * 2
} as const;

// 태스크별 색상 (Top 3에 각각 할당)
const TASK_COLORS = ['#3B82F6', '#10B981', '#F59E0B'] as const;
```
