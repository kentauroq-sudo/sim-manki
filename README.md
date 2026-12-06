# 심만기(沈萬基) 화백 포트폴리오

GitHub Pages 및 Cloudflare Pages로 바로 배포되는 정적 포트폴리오 사이트입니다. 빌드 과정 없이 바로 배포됩니다.

## 버전 이력
- **v2.2.0 (2026-12-07)**: 달빛 야경 테마 서브 버전(`/sub/`) 추가 및 메인 화집 버전과 상호 전환 링크 연결
- **v2.1.0 (2026-12-06)**: Pages CMS(`.pages.yml`) 및 `data/*.json` 관리자 연동 — GitHub 로그인만으로 웹에서 작품 사진 업로드·수정·버전관리 가능
- **v2.0.0 (2026-12-06)**: 따뜻한 종이 질감(`#FAF7F2`)·에디토리얼/그림책 펼침면(Spread) 레이아웃 전면 리디자인, Modern Web Guidance 네이티브 `<dialog>` 및 뷰 전환 적용, `눈 덮인 설국` 원화 통합, 이메일 복사 기능 추가

## 관리자 사용법 (Pages CMS)
1. [app.pagescms.org](https://app.pagescms.org/) 에 접속해 GitHub 계정(`kentauroq-sudo`)으로 로그인합니다.
2. 저장소 **`kentauroq-sudo/sim-manki`** (`main` 브랜치)를 선택합니다.
3. 왼쪽 메뉴에서 **회화 작품 관리 / 출판·도서 관리 / 첫 화면 대표작 / 작가 노트·연보·문의**를 열어 이미지를 업로드하거나 내용을 수정하고 **Save**를 누르면 자동으로 GitHub에 커밋되고 사이트에 반영됩니다.

## 파일 구성
- `index.html` 페이지 뼈대
- `style.css` 디자인
- `app.js` 화면 동작
- `data.js` **작품·도서·연보·연락처 내용 (내용을 바꿀 때는 이 파일만 고치면 됩니다)**
- `assets/` 이미지

## 작품을 추가하려면
1. 이미지를 `assets/paintings/` 에 넣습니다.
2. `data.js` 의 `paintings` 목록에서 기존 작품 블록 하나를 복사해 붙여넣고 내용을 바꿉니다.
   - `image` 는 대표 이미지 경로, `dim` 은 `[가로px, 세로px]` 입니다.
   - `detailImages` 의 첫 번째는 작품 원본, 나머지는 액자 미리보기 컷입니다.
3. 저장 후 GitHub에 올리면 1~2분 뒤 반영됩니다.
