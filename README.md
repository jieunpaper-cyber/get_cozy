# GET COZY. — 포스터 스토어 랜딩페이지

Figma(Education)로 만든 **GET COZY.** 포스터 스토어 랜딩페이지 시안을
HTML · CSS · JavaScript만으로 구현한 반응형 웹사이트입니다.

- Desktop 1920px / Tablet 768px / Mobile 390px 시안 기준
- Figma Variables(Modes)를 CSS 변수로 옮겨 화면 크기별로 자동 전환
- 카테고리 영역은 Swiper.js 슬라이드

## 사용 기술

| 구분     | 내용                                                  |
| -------- | ----------------------------------------------------- |
| 마크업   | HTML5 (시맨틱 태그: header / main / section / footer) |
| 스타일   | CSS 변수(디자인 토큰), CSS Grid · Flexbox, 미디어쿼리 |
| 스크립트 | Vanilla JavaScript (모바일 메뉴), Swiper.js 11 (CDN)  |
| 폰트     | Google Fonts – M PLUS U(영문), Noto Sans KR(한글)     |
| 배포     | Netlify (빌드 없이 정적 파일 그대로 배포)             |

## 파일 구조

```
/
├── index.html            # 페이지 마크업 (헤더 → 배너 → 콘텐츠 → 상품 → 푸터)
├── css/
│   ├── variables.css     # ① 디자인 토큰 (색상·폰트·간격·레이아웃, Desktop/Tablet/Mobile 모드)
│   ├── base.css          # ② 리셋, 기본 글꼴, .container, 접근성
│   ├── style.css         # ③ 영역별 스타일 (데스크톱 기준)
│   └── responsive.css    # ④ 태블릿·모바일 배치 변경
├── js/
│   └── main.js           # 모바일 메뉴, 카테고리 Swiper
├── assets/images/        # 시안에서 그대로 잘라낸 원본 이미지
└── netlify.toml          # 배포 설정 (publish = ".")
```

## 로컬에서 실행하기

빌드 과정이 없습니다.

1. `index.html` 파일을 브라우저로 바로 열거나
2. VS Code의 **Live Server** 확장으로 열거나
3. 터미널에서 `npx serve .` 를 실행한 뒤 안내되는 주소로 접속하세요.

> 폰트와 Swiper.js는 CDN에서 불러오므로 인터넷 연결이 필요합니다.

## 수정 가이드 (초보자용)

- **색상/글자 크기/간격 바꾸기** → `css/variables.css`의 값만 수정하면 전체에 반영됩니다.
- **상품 추가하기** → `index.html`에서 `<li>…product-card…</li>` 한 덩어리를 복사해 붙여 넣고
  이미지 경로·이름·가격을 바꾸세요.
- **카테고리 추가하기** → `.swiper-slide` `<li>`를 복사해 추가하면 슬라이드에 자동으로 포함됩니다.
- **반응형 기준점** → Tablet `max-width: 1199px`, Mobile `max-width: 767px`
  (`variables.css`, `responsive.css`, `main.js`의 Swiper `breakpoints`를 함께 수정)
- **흐르는 띠 속도** → `style.css`의 `.marquee__track` → `animation: marquee 40s …` 숫자 변경

# get_cozy
