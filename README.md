# 프레오스튜디오 포트폴리오 사이트

공개 주소: https://loyola99.github.io/freo-studio/ (GitHub Pages, main 브랜치 루트 — 푸시하면 1분 안에 반영)

홈페이지·자사몰 제작 대행 소개 + 제작 사례(두묵 자사몰). 빌드 없는 정적 사이트(HTML·CSS)라 GitHub Pages·Netlify 무료로 그대로 올린다.

| 파일 | 내용 |
| --- | --- |
| `index.html` | 첫 화면: 하는 일 · 제작 사례 · 진행 방식 · 문의 |
| `work/doomook.html` | 두묵 자사몰 사례 (쇼핑몰·관리자 화면) |
| `work/youth.html`, `demo/youth/` | 단체 홈페이지 예시 (가상 단체 한빛청년회). 관리 화면 글은 브라우저 localStorage 에만 저장 |
| `work/members-club.html` | 자영업자 모임 홈페이지 · 회원 전용 앱 (정상회 도입 제안 데모, **단체명 OO회로 가림**). 캡처 `assets/shots/club-*.webp` 는 배포 데모에서 단체명·지역명을 바꿔 찍음. 정상회 공개 동의 받음 (2026-12-09) |
| `assets/shots/` | 두묵 화면 캡처 (로컬 `C:\dev\food-commerce` 테스트 데이터, PC 1440px · 모바일 390px) |
| `assets/style.css`, `assets/site.js` | 스타일, 카카오톡 ID 복사 버튼 |

## 상호·연락처 바꾸기

두 파일(`index.html`, `work/doomook.html`)에서 아래 글자를 모두 바꾼다.

- 상호: `프레오스튜디오`, `FREO STUDIO`, 로고 글자 `FREO`
- 카카오톡 ID: `qkrwjdan99`

## 원칙

- 사례 화면의 상품·가격·주문·후기는 테스트 데이터라고 페이지에 밝힌다
- 없는 실적·후기·수치를 쓰지 않는다
- 두묵 사례 공개는 사업자 동의를 받았다 (2026-12-07)
- 대게 상세페이지·촬영 사례와 두묵 상세페이지 사례 공개도 사업자 동의를 받았다 (2027-01-01 대표 확인)

## 화면 캡처 다시 찍기

food-commerce 를 `npx next start -p 3100` 으로 띄운 뒤, 같은 화면을 1440×900 / 390×844 로 캡처해 `assets/shots/*.webp` 로 저장한다.
