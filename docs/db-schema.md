# TimeBox - 데이터 스키마

## 개요

MVP에서는 서버 DB 없이 브라우저 localStorage만 사용한다.
모든 데이터는 JSON 문자열로 직렬화하여 저장한다.

---

## 1. 엔티티 정의

### 1.1 Task (태스크)

Brain Dump에서 생성되는 할 일 항목.

| 필드 | 타입 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| `id` | `string` | Y | UUID | 고유 식별자 |
| `title` | `string` | Y | - | 태스크 제목 |
| `isPriority` | `boolean` | Y | `false` | Top 3 선택 여부 |
| `isCompleted` | `boolean` | Y | `false` | 완료 여부 |
| `createdAt` | `string` (ISO 8601) | Y | 생성 시점 | 생성 일시 |

### 1.2 TimeBlock (타임블록)

시간 테이블에 배치된 태스크의 시간 구간.

| 필드 | 타입 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| `id` | `string` | Y | UUID | 고유 식별자 |
| `taskId` | `string` | Y | - | 연결된 Task의 id |
| `startSlot` | `number` | Y | - | 시작 슬롯 인덱스 (0~35) |
| `endSlot` | `number` | Y | - | 끝 슬롯 인덱스 (exclusive, 1~36) |

---

## 2. 슬롯 인덱스 매핑

30분 단위 슬롯의 인덱스와 실제 시간 매핑:

| 인덱스 | 시간 구간 |
|--------|-----------|
| 0 | 06:00 ~ 06:30 |
| 1 | 06:30 ~ 07:00 |
| 2 | 07:00 ~ 07:30 |
| ... | ... |
| 6 | 09:00 ~ 09:30 |
| 7 | 09:30 ~ 10:00 |
| ... | ... |
| 35 | 23:30 ~ 24:00 |

**공식**: `슬롯 인덱스 = (시 - 6) * 2 + (분 === 30 ? 1 : 0)`

---

## 3. 관계

```
Task (1) ←──── (N) TimeBlock
  └─ id              └─ taskId (FK)
```

- 하나의 Task는 여러 TimeBlock을 가질 수 있다 (여러 시간대에 배치 가능).
- 하나의 TimeBlock은 반드시 하나의 Task에 연결된다.
- Task 삭제 시 연결된 모든 TimeBlock도 삭제된다 (cascade).

---

## 4. 제약 조건

1. **Priority 최대 3개**: `isPriority === true`인 Task는 최대 3개까지만 허용
2. **슬롯 중복 불가**: 같은 슬롯 인덱스에 두 개의 TimeBlock이 겹칠 수 없음
3. **슬롯 범위**: `startSlot >= 0`, `endSlot <= 36`, `startSlot < endSlot`
4. **Priority만 배치 가능**: TimeBlock의 `taskId`는 `isPriority === true`인 Task만 참조 가능

---

## 5. localStorage 저장 키

| 키 | 타입 | 설명 |
|----|------|------|
| `timebox:tasks` | `Task[]` | 전체 태스크 목록 |
| `timebox:timeBlocks` | `TimeBlock[]` | 전체 타임블록 목록 |
| `timebox:currentStep` | `number` (1, 2, 3) | 현재 UI 단계 |
