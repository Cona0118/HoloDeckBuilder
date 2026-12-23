import type { Card, Deck } from '../types/card';

// 이벤트컵(대회) 카드풀 정의.
//
// 대회마다 사용 가능한 카드풀이 바뀐다. 카드 하나하나에 태그를 다는 대신
// "어떤 세트를 쓰는지"만 여기에 적어두면, 필터가 자동으로 해당 세트의 카드만 보여준다.
//
// ▶ 다음 대회로 교체/추가할 때는 이 파일의 EVENT_POOLS 만 수정하면 된다.
//   - 풀이 바뀌면 해당 항목의 sets 배열을 고치고,
//   - 새 대회를 추가하려면 EVENT_POOLS 에 새 객체를 하나 더 넣는다.

export interface EventPool {
  /** 내부 식별자(URL/상태 저장용, 영문 소문자-하이픈). */
  id: string;
  /** 화면에 표시되는 대회 이름. */
  name: string;
  /** 이 대회에서 "세트 전체"가 사용 가능한 세트 ID 목록(card.setId 기준, 예: 'hBP08'). */
  sets: string[];
  /** 세트 밖이지만 개별적으로 허용되는 카드 번호 목록(card.cardNumber 기준, 예: 'hBP01-104'). */
  cards?: string[];
}

/**
 * 연속된 세트를 짧게 표기하는 헬퍼.
 * 예) setRange('hSD', 14, 19) → ['hSD14','hSD15','hSD16','hSD17','hSD18','hSD19']
 */
export function setRange(prefix: string, from: number, to: number, pad = 2): string[] {
  const out: string[] = [];
  for (let n = from; n <= to; n++) out.push(`${prefix}${String(n).padStart(pad, '0')}`);
  return out;
}

export const EVENT_POOLS: EventPool[] = [
  {
    id: 'selection-cup',
    name: '셀렉션 컵',
    // 2027-01-01~01-31 셀렉션 컵 덱 구축 룰 기준.
    // https://hololive-official-cardgame.com/events_detail/selection-cup_glory-echo/
    // hBP09 「볼륨 볼텍스」 + hSD20·hSD21 「아소비★마와리타이!」 + hBP10 「글로리 에코」 전체
    sets: ['hBP09', 'hSD20', 'hSD21', 'hBP10'],
    // 위 상품에 재록된 이전 세트 카드 — 같은 카드 번호라 개별 허용(번호 // 이름).
    // 공식 사용 가능 카드 목록 공개 전이라 각 상품의 공식 수록 카드 목록에서 뽑았다(2026-12-24).
    cards: [
      'hBP01-032', // 아키 로젠탈
      'hBP01-038', // 우사다 페코라
      'hBP01-072', // 하코스 벨즈
      'hBP01-088', // 무나 호시노바
      'hBP01-104', // 보통 컴퓨터
      'hBP02-014', // 시로가네 노엘
      'hBP02-024', // 오오카미 미오
      'hBP02-065', // 네리사 레이븐크로프트
      'hBP03-009', // 히메모리 루나
      'hBP03-016', // 시시로 보탄
      'hBP03-051', // 토코야미 토와
      'hBP03-073', // 아윤다 리스
      'hBP04-020', // 주우후테이 라덴
      'hBP04-032', // 이치조 리리카
      'hBP04-039', // 카엘라 코발스키아
      'hBP04-043', // 유키하나 라미
      'hBP04-050', // 시오리 노벨라
      'hBP04-067', // 오오조라 스바루
      'hBP04-079', // 나츠이로 마츠리
      'hBP04-091', // 한계밥
      'hBP04-106', // 유키민
      'hBP05-074', // 프렌들리 컴퓨터
      'hBP05-075', // 규동
      'hBP08-101', // We are ReGLOSS
      'hSD01-017', // 마네쨩
      'hSD05-002', // 토도로키 하지메
      'hSD10-007', // 키키라라 비비
      'hSD11-002', // 코가네이 니코
      'hSD11-007', // 미즈미야 스우
      'hSD13-008', // 지지 무린
      'hSD14-010', // holoAN
    ],
  },
];

/** id로 이벤트컵 풀을 찾는다. id가 비어 있으면 undefined. */
export function getEventPool(id: string | null | undefined): EventPool | undefined {
  if (!id) return undefined;
  return EVENT_POOLS.find((p) => p.id === id);
}

/** 카드가 풀에 포함되는지: 세트 전체 허용(setId) 또는 개별 허용(cardNumber). */
export function isCardInPool(card: Card, pool: EventPool): boolean {
  return pool.sets.includes(card.setId) || (pool.cards?.includes(card.cardNumber) ?? false);
}

/**
 * 덱에서 해당 풀에 속하지 않는 카드(오시 + 메인덱)를 카드번호 기준으로 중복 없이 반환.
 * 비어 있으면 덱이 그 대회에서 사용 가능(합법)하다는 뜻이다.
 * 옐(치어)은 카드가 아니라 색상 수량이라 풀 검사 대상이 아니다.
 */
export function getOutOfPoolCards(deck: Deck, pool: EventPool): Card[] {
  const cards: Card[] = [];
  if (deck.oshi) cards.push(deck.oshi);
  for (const e of deck.mainDeck) cards.push(e.card);

  const out: Card[] = [];
  const seen = new Set<string>();
  for (const c of cards) {
    if (isCardInPool(c, pool)) continue;
    if (seen.has(c.cardNumber)) continue;
    seen.add(c.cardNumber);
    out.push(c);
  }
  return out;
}
