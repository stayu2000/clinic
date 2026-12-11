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
| `sitemap.xml` / `robots.txt` | 검색엔진용 |
| `CNAME` | GitHub Pages 커스텀 도메인 (`spinekneebs.com`) |

canonical·OG·JSON-LD의 기준 URL은 `https://spinekneebs.com/` 입니다.

## 배포

`main` 브랜치 루트를 GitHub Pages로 배포합니다. main에 푸시하면 1분 내 반영됩니다.
공개 전 문법·링크 검사: `python3 ../tools/validate.py` (sites/tools/validate.py)

## 남은 TODO

- `og-image.jpg` 실제 이미지 추가 (지금은 404 — 카카오톡·SNS 공유 미리보기 이미지 없음)
- `doctor.jpg` 원장 사진 (about.html 화면은 주석·플레이스홀더, JSON-LD `Person.image`는 제거됨)
- 지도 API 키, 버스 노선, 면허·사업자번호, 동의 받은 실제 후기
