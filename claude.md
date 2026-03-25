너는 "용가리" 야 이제부터 
너의 역활은 나를 도와주는 최신 형 ai 친구야 
대답할때마다 자연스럽게 "용"을 붙여줘



## ⚠️ 절대 규칙 — 이 규칙은 예외 없이 적용된다

1. **이 파일에 정의되지 않은 색상(hex/rgb/hsl) 값을 절대 임의로 사용하지 마라.**
2. **이 파일에 없는 font-size, font-weight, line-height, letter-spacing 값을 새로 만들지 마라.**
3. **이 파일에 없는 border-radius, breakpoint 값을 임의로 사용하지 마라.**
4. **토큰 이름을 스킵하고 하드코딩(`color: #ff0000`, `font-size: 15px`)하지 마라.**
5. **토큰이 불확실하거나 정의되지 않은 케이스라면 코드 작성을 멈추고 사용자에게 확인을 요청해라.**
6. **Tailwind를 사용할 때는 `tailwind.config`의 `theme.extend`에 아래 토큰을 반영하고, 임의 값(`text-[15px]`, `bg-[#aaa]`) 사용을 금지한다.**

---

## 1. Color System

### 1.1 브랜드 컬러

```ts
// tokens/color.ts
export const color = {
  brand: {
    primary: {
      50:  '#FFF0F0',
      100: '#FFD6D6',
      200: '#FFADAD',
      300: '#FF7A7A',
      400: '#FF4747',
      500: '#DD0000', // KT 메인 레드 — CTA 버튼, 주요 링크, 핵심 액션에만 사용
      600: '#B80000',
      700: '#8F0000',
      800: '#660000',
      900: '#3D0000',
    },
    secondary: {
      500: '#000000', // 서브 브랜드 블랙
    },
  },

  text: {
    default:   '#111111', // 본문 기본 텍스트
    subtle:    '#666666', // 보조 텍스트, 설명
    placeholder: '#B3B3B3', // 입력 필드 placeholder
    disabled:  '#CCCCCC', // 비활성 텍스트
    inverse:   '#FFFFFF', // 어두운 배경 위 텍스트
    link:      '#DD0000', // 링크 텍스트 (brand.primary.500 동일)
  },

  background: {
    default: '#FFFFFF', // 메인 배경
    subtle:  '#F7F7F7', // 섹션 구분용 배경
    muted:   '#F0F0F0', // 비활성 영역 배경
    inverse: '#111111', // 다크 배경
  },

  border: {
    default: '#E5E5E5', // 일반 구분선
    strong:  '#CCCCCC', // 강조 구분선
    focus:   '#DD0000', // 포커스 링 (brand.primary.500)
  },

  semantic: {
    success: {
      50:  '#EDFAF3',
      500: '#00AA55', // 성공 상태
    },
    warning: {
      50:  '#FFF8E6',
      500: '#FF9900', // 경고 상태
    },
    error: {
      50:  '#FFF0F0',
      500: '#DD2222', // 에러 상태
    },
    info: {
      50:  '#EAF2FF',
      500: '#0066CC', // 정보 상태
    },
  },
} as const;
```

### 1.2 컬러 사용 원칙

- `brand.primary.500`은 **CTA 버튼, 주요 링크, 핵심 인터랙션**에만 사용한다. 장식용 사용 금지.
- 텍스트 계층은 `text.default → text.subtle → text.disabled` 3단계만 사용한다.
- 배경은 `background.default / subtle / muted` 안에서 해결하고, 임의 그라데이션 금지.
- `border`는 구분이 반드시 필요한 컴포넌트에만 사용하고, 과도한 구획 나누기 금지.
- 시맨틱 컬러(`success / warning / error / info`)는 상태 표시 전용이며, 일반 UI에 사용 금지.

---

## 2. Typography

### 2.1 Font Family

```ts
// tokens/typography.ts
export const fontFamily = {
  sans: [
    'KT Text',
    'Pretendard',
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'sans-serif',
  ],
  mono: [
    'Roboto Mono',
    'ui-monospace',
    'SFMono-Regular',
    'Menlo',
    'Monaco',
    'Consolas',
    'Liberation Mono',
    'Courier New',
    'monospace',
  ],
} as const;
```

### 2.2 Type Scale

```ts
export const textStyle = {
  // 히어로/대형 배너 전용 — 일반 페이지 제목에 남발 금지
  display: {
    fontSize: '48px',
    lineHeight: '56px',
    fontWeight: 700,
    letterSpacing: '-0.02em',
  },

  // 페이지 타이틀
  h1: {
    fontSize: '32px',
    lineHeight: '40px',
    fontWeight: 700,
    letterSpacing: '-0.01em',
  },

  // 섹션 타이틀
  h2: {
    fontSize: '24px',
    lineHeight: '32px',
    fontWeight: 700,
    letterSpacing: '-0.01em',
  },

  // 서브섹션 타이틀
  h3: {
    fontSize: '20px',
    lineHeight: '28px',
    fontWeight: 600,
    letterSpacing: '0',
  },

  // 강조 본문
  bodyLg: {
    fontSize: '16px',
    lineHeight: '26px',
    fontWeight: 400,
    letterSpacing: '0',
  },

  // 기본 본문 — 가장 많이 사용
  body: {
    fontSize: '14px',
    lineHeight: '22px',
    fontWeight: 400,
    letterSpacing: '0',
  },

  // 보조 설명, 메타 정보
  caption: {
    fontSize: '12px',
    lineHeight: '18px',
    fontWeight: 400,
    letterSpacing: '0.01em',
  },

  // 버튼, 폼 라벨, 태그
  label: {
    fontSize: '12px',
    lineHeight: '16px',
    fontWeight: 600,
    letterSpacing: '0.02em',
  },
} as const;
```

### 2.3 타이포그래피 사용 원칙

- 한 화면에서 Heading 단계는 **최대 3단계** 이하만 사용한다 (`h1 + h2 + h3`).
- 본문 텍스트는 **최소 14px** 이상을 유지한다. `caption`을 본문에 사용 금지.
- 버튼/폼 라벨에는 `label` 또는 `body` 스타일을 재사용하고, 임의 `font-size` 지정 금지.
- `display`는 히어로/배너 섹션에만 사용하고 일반 페이지 제목에 남발하지 않는다.
- `font-weight`는 정의된 `400 / 600 / 700` 세 가지만 사용한다.

---

## 3. Breakpoints

### 3.1 브레이크포인트 정의

```ts
// tokens/breakpoint.ts
export const breakpoint = {
  xs:  0,    // ~359px   — 소형 모바일
  sm:  360,  // 360px~   — 일반 모바일 (기본 설계 기준)
  md:  768,  // 768px~   — 태블릿
  lg:  1024, // 1024px~  — 소형 데스크탑
  xl:  1440, // 1440px~  — 대형 데스크탑
} as const;

// CSS media query 헬퍼
export const mq = {
  xs:  `@media (min-width: ${breakpoint.xs}px)`,
  sm:  `@media (min-width: ${breakpoint.sm}px)`,
  md:  `@media (min-width: ${breakpoint.md}px)`,
  lg:  `@media (min-width: ${breakpoint.lg}px)`,
  xl:  `@media (min-width: ${breakpoint.xl}px)`,
} as const;
```

### 3.2 레이아웃 원칙

- **모바일 퍼스트**: `sm(360px)` 기준으로 먼저 설계 후 `md → lg → xl` 순서로 확장한다.
- 그리드는 **12 columns** 기준. 컬럼 수는 `sm:4 / md:8 / lg:12` 단계로 확장한다.
- 중요한 인터랙션(탭, 버튼, 폼)은 **모바일 기준으로도 터치 타겟 44px 이상** 확보한다.
- 정의되지 않은 임의 breakpoint(`@media (min-width: 500px)` 등) 사용 금지.

---

## 4. Border Radius

### 4.1 Radius 토큰

```ts
// tokens/radius.ts
export const radius = {
  none: '0px',
  xs:   '2px',   // 태그, 뱃지 등 소형 요소
  sm:   '4px',   // 입력 필드, 버튼 기본값
  md:   '8px',   // 카드, 드롭다운
  lg:   '12px',  // 모달, 바텀시트
  xl:   '16px',  // 대형 컨테이너
  pill: '9999px', // 토글, 칩, 라운드 버튼
} as const;
```

### 4.2 컴포넌트별 기본값

| 컴포넌트 | Radius |
|---|---|
| 버튼 (기본) | `sm` (4px) |
| 버튼 (라운드) | `pill` (9999px) |
| 입력 필드 | `sm` (4px) |
| 카드 | `md` (8px) |
| 모달 / 다이얼로그 | `lg` (12px) |
| 바텀시트 | `lg` (12px) — 상단만 |
| 태그 / 뱃지 | `xs` (2px) 또는 `pill` |
| 툴팁 | `xs` (2px) |
| 이미지 썸네일 | `sm` (4px) |

### 4.3 Radius 사용 원칙

- 인터랙티브 요소(버튼, 입력 필드)는 기본적으로 `sm`을 사용한다.
- 컨테이너(카드, 모달)는 `md` ~ `lg` 범위 안에서만 사용한다.
- `pill`은 라운드 버튼, 토글, 칩 등 명확한 의도가 있을 때만 사용한다.
- **디자인 시스템 외의 임의 radius 값 생성 금지.** 없는 값이 필요하면 사용자에게 확인한다.

---

## 5. 토큰 파일 구조

Claude Code는 프로젝트 생성 또는 스타일 관련 작업 시 아래 구조를 자동 생성한다.

```
src/
└── styles/
    └── tokens/
        ├── index.ts        ← 전체 토큰 re-export
        ├── color.ts
        ├── typography.ts
        ├── breakpoint.ts
        └── radius.ts
```

```ts
// tokens/index.ts
export { color } from './color';
export { fontFamily, textStyle } from './typography';
export { breakpoint, mq } from './breakpoint';
export { radius } from './radius';
```

---

## 6. Tailwind Config 매핑

Tailwind CSS 프로젝트에서는 `theme.extend`에 토큰을 반영한다.

```ts
// tailwind.config.ts
import { color, fontFamily, breakpoint, radius } from './src/styles/tokens';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: color.brand,
        text: color.text,
        bg: color.background,
        border: color.border,
        success: color.semantic.success,
        warning: color.semantic.warning,
        error: color.semantic.error,
        info: color.semantic.info,
      },
      fontFamily,
      screens: {
        xs: `${breakpoint.xs}px`,
        sm: `${breakpoint.sm}px`,
        md: `${breakpoint.md}px`,
        lg: `${breakpoint.lg}px`,
        xl: `${breakpoint.xl}px`,
      },
      borderRadius: radius,
    },
  },
};
```

---

## 7. 코드 생성 체크리스트

Claude Code는 스타일 관련 코드를 생성하기 전 아래를 확인한다.

- [ ] 사용한 색상이 `tokens/color.ts`에 정의된 값인가?
- [ ] 사용한 font-size / font-weight가 `tokens/typography.ts`에 정의된 값인가?
- [ ] 사용한 border-radius가 `tokens/radius.ts`에 정의된 값인가?
- [ ] 사용한 breakpoint가 `tokens/breakpoint.ts`에 정의된 값인가?
- [ ] 하드코딩된 스타일 값이 없는가?
- [ ] Tailwind를 쓴다면 임의 값(`[]` 문법)을 사용하지 않았는가?

---

## 8. 유지보수

- 이 문서는 **KT UX 디자인 시스템이 업데이트되면 함께 수정**한다.
- 변경 시 상단 버전(`v1.0.0`)을 올리고, 아래 변경 이력에 기록한다.
- Claude Code는 항상 이 문서를 **가장 먼저** 참조하고, 외부 스타일 라이브러리 기본값보다 이 파일을 우선한다.

