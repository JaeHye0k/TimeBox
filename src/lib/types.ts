// TimeBox - 공유 TypeScript 타입 정의
// 이 파일은 Frontend와 Backend 에이전트가 공유하는 "계약 파일"입니다.
// 수정 시 양쪽에 영향을 줄 수 있으므로 Architect가 관리합니다.

/** 태스크 (할 일 항목) */
export interface Task {
  /** 고유 식별자 (UUID) */
  id: string;
  /** 태스크 제목 */
  title: string;
  /** Top 3 우선순위 선택 여부 */
  isPriority: boolean;
  /** 완료 여부 */
  isCompleted: boolean;
  /** 생성 일시 (ISO 8601) */
  createdAt: string;
}

/** 타임블록 (시간 테이블에 배치된 태스크) */
export interface TimeBlock {
  /** 고유 식별자 (UUID) */
  id: string;
  /** 연결된 Task의 id */
  taskId: string;
  /** 시작 슬롯 인덱스 (0~35, inclusive) */
  startSlot: number;
  /** 끝 슬롯 인덱스 (1~36, exclusive) */
  endSlot: number;
}

/** UI 단계 */
export type Step = 1 | 2 | 3;

/** 앱 전역 상태 */
export interface AppState {
  tasks: Task[];
  timeBlocks: TimeBlock[];
  currentStep: Step;
}

/** 상태 변경 액션 */
export type AppAction =
  | { type: 'ADD_TASK'; payload: { title: string } }
  | { type: 'UPDATE_TASK'; payload: { id: string; title: string } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'TOGGLE_PRIORITY'; payload: { id: string } }
  | { type: 'TOGGLE_TASK_COMPLETE'; payload: { id: string } }
  | { type: 'ASSIGN_TIME_BLOCK'; payload: TimeBlock }
  | { type: 'UNASSIGN_TIME_BLOCK'; payload: { id: string } }
  | { type: 'SET_STEP'; payload: { step: Step } }
  | { type: 'LOAD_STATE'; payload: AppState };
