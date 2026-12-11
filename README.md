# 무척바른한의원 홈페이지

부산 광안역 인근 무척바른한의원 공식 홈페이지 (정적 사이트, GitHub Pages 배포).

- 라이브: https://spinekneebs.com/
- 이전 주소: https://stayu2000.github.io/clinic/ (2026-12-11 `spinekneebs.com` 연결 완료)

## 페이지 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 메인 |
| `treatments.html` | 진료 안내 |
| `about.html` | 원장·치료 철학 |
| `location.html` | 오시는 길·자주 묻는 질문 |
| `404.html` | 없는 주소 안내 (내부 링크는 루트 기준 절대경로 `/`) |
| `style.css` / `script.js` | 공통 스타일·동작 |
| `favicon.svg` | 브랜드 모노그램 아이콘 |
| `og-image.jpg` | SNS·메신저 공유 미리보기 (1200×630) |
| `sitemap.xml` / `robots.txt` | 검색엔진용 |
| `CNAME` | GitHub Pages 커스텀 도메인 (`spinekneebs.com`) |

canonical·OG·JSON-LD의 기준 URL은 `https://spinekneebs.com/` 입니다.

## 디자인 원칙 (2026-12-11 리뉴얼)

- 사진 없이 완성되는 에디토리얼 구성. 가짜 인물·내부 사진은 쓰지 않는다.
- 색: 아이보리 `#F8F6F2` · 페이퍼 `#FFFFFF` · 딥차콜 `#181715` · 샴페인 브론즈 `#8E7558`.
- 1px 헤어라인과 여백으로 구조를 만들고, 카드 그리드 대신 인덱스 리스트/테이블을 쓴다.
- 모션: 상단 1px 스크롤 진행 바(브론즈), IntersectionObserver 기반 리빌, 헤어라인 `scaleX(0→1)`,
  리뷰 숫자 카운트업. 모두 `prefers-reduced-motion` 을 존중한다.
- `about.html` 원장 자리는 사진 대신 다크 패널 + 1px 척추 라인 아트(그려지는 모션)로 마감했다.
  실제 사진이 준비되면 `.portrait-frame` 안에 `img` 를 넣고 `.portrait-art` 를 지우면 된다.
- `og-image.jpg` 는 같은 팔레트로 HTML을 렌더링해 만든 1200×630 이미지다
  (웜 아이보리 + 딥차콜 타이포 + 브론즈 헤어라인).

## 배포

`main` 브랜치 루트를 GitHub Pages로 배포합니다. main에 푸시하면 1분 내 반영됩니다.
공개 전 문법·링크 검사: `python3 ../tools/validate.py` (sites/tools/validate.py)
검사 항목: HTML 태그 구조·JSON-LD·canonical·내부 링크·sitemap·robots·CNAME,
미완성 문구(`준비 중` 등)·금지 표기(`체외충격파`, `뜸`)·이모지 0, `og-image.jpg` 크기, 필수 정보(전화·예약·진료시간).

## 남은 TODO

- `doctor.jpg` 원장 사진 (지금은 `about.html` 다크 패널 + 라인 아트로 마감, JSON-LD `Person.image` 없음)
- 지도 API 키, 버스 노선, 면허·사업자번호, 동의 받은 실제 후기(현재는 네이버 지도 링크로 안내)
