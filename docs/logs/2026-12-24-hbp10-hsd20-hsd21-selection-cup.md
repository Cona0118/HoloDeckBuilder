---
type: Change Log
title: "2026-12-24 — hBP10 「글로리 에코」·스타터덱 hSD20·hSD21 추가, 셀렉션 컵 카드풀 갱신"
description: hBP10 102장과 스타터덱 hSD20 14장·hSD21 8장 추가, 셀렉션 컵 카드풀을 2027년 1월 대회 기준으로 교체한 배포를 기록한다.
status: stable
---

# 2026-12-24 — hBP10 「글로리 에코」·스타터덱 hSD20·hSD21 추가, 셀렉션 컵 카드풀 갱신

- Event: Release (카드 세트 + 이벤트컵 카드풀)
- Effective scope: 전체 사용자.
  - 부스터 hBP10 「글로리 에코」 102장(오시 6·홀로멤 78·서포트 18), 스타터덱 「아소비★마와리타이!」
    hSD20 14장·hSD21 8장을 추가했다.
  - 일러스트 205장을 추가했다(재록 변형 17장, 옐 SY 6장 포함). S 레어도는 [hBP09][hbp09] 때와 같이
    제외했다.
  - 신규 멤버 표기: 스즈나 츠즈리(鈴鳴つづり), 햐쿠토 쿄코(百灯キョーコ), 아치치 메라(熱千めら),
    소라시나 소피아(宙科そぴあ).
  - 셀렉션 컵 카드풀을 [2027년 1월 대회][event] 덱 구축 룰 기준으로 교체했다. 새 풀은
    hBP09·hSD20·hSD21·hBP10 세트 전체와 재록 개별 31장이다. 이전 풀의 hBP08과 hEB01은 빠졌다.
    공식 사용 가능 카드 목록이 공개되기 전이라 각 상품의 공식 수록 카드 목록에서 산출했다. 목록이
    공개되면 대조가 필요하다.
- Specs: 없음. 카드 데이터의 권위는 `src/data/cards.ts`, 카드풀의 권위는 `src/data/eventPools.ts`다.
- Changed Structure: [Architecture][arch] (카드 데이터 계층 — 세트 범위·셀렉션 컵 구성)
- Evidence:
  - commit `7cad70d`(카드)·`205882c`(카드풀)를 origin/master에 푸시했다. 테스트 62/62와 빌드가 통과했다.
  - 프로덕션(`holo-deck-builder.vercel.app`, 번들 `index-CKO69qQ7.js`)에서 `hBP10-102`, `hSD20-014`,
    `hSD21-008`, 새 셀렉션 컵 세트 목록을 확인했다.
  - 새 이미지 205개를 R2에 업로드했고, r2.dev URL HEAD 요청이 모두 200이며 크기·캐시 헤더가 일치했다.
  - 기존 카드 1,308장은 배포 전후 데이터가 동일함을 확인했다.

[hbp09]: 2026-09-27-hbp09-selection-cup-card-corrections.md
[event]: https://hololive-official-cardgame.com/events_detail/selection-cup_glory-echo/
[arch]: ../structure/architecture.md
