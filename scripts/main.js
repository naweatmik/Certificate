/* ===========================
   포스터 데이터
   — 포스터 추가 시 이 배열에 객체만 추가하면 됩니다
   =========================== */
const posters = [
  {
    id: 1,
    title: '컴퓨터활용능력',
    tag: '국가공인',
    image: 'image/컴활.png',
    desc: '대한상공회의소 주관 국가공인 자격증. 1급·2급으로 나뉘며 스프레드시트·데이터베이스 실무 능력을 검정합니다. 취업·승진 시 가산점이 인정되는 핵심 자격증입니다.',
  },
  {
    id: 2,
    title: '컴활 1급 vs 2급',
    tag: '국가공인',
    image: 'image/컴활1급과 2급 차이.png',
    desc: '컴퓨터활용능력 1급과 2급의 차이를 한눈에 비교. 시험 범위·난이도·활용 분야를 확인하고 자신에게 맞는 등급을 선택하세요.',
  },
  {
    id: 3,
    title: 'GTQ 그래픽기술자격',
    tag: '국가공인',
    image: 'image/GTQ.png',
    desc: '포토샵(Photoshop) 활용 능력을 검정하는 국가공인 자격증. 1급 취득 시 디자인 분야 취업 및 대학 편입 시 우대됩니다.',
  },
  {
    id: 4,
    title: 'ACP 어도비 공인 자격',
    tag: '국제공인',
    image: 'image/ACP.jpg',
    desc: 'Adobe Certified Professional. 포토샵·일러스트레이터·프리미어 등 어도비 제품군 전문 활용 능력을 국제 수준에서 인증하는 자격증입니다.',
  },
  {
    id: 5,
    title: '컴퓨터그래픽기능사',
    tag: '국가기술자격',
    image: 'image/컴퓨터그래픽기능사.png',
    desc: '한국산업인력공단 주관. 시각 디자인·편집 디자인 분야의 기초 실무 능력을 검정합니다. 디자인 관련 취업·진학 시 필수 자격증입니다.',
  },
  {
    id: 6,
    title: '웹디자인개발기능사',
    tag: '국가기술자격',
    image: 'image/웹디자인개발기능사.png',
    desc: '웹 페이지 기획·디자인·퍼블리싱 능력을 검정하는 국가기술자격. HTML·CSS·웹 그래픽 제작 등 웹 실무 전반을 다룹니다.',
  },
  {
    id: 7,
    title: '컬러리스트',
    tag: '국가공인',
    image: 'image/컬러리스트.png',
    desc: '색채 이론·배색·트렌드 분석 능력을 검정하는 국가공인 자격증. 패션·인테리어·산업디자인 등 색채 관련 전 분야에서 활용됩니다.',
  },
  {
    id: 8,
    title: '실내건축기능사',
    tag: '국가기술자격',
    image: 'image/실내건축.png',
    desc: '실내 공간 디자인·시공·도면 작성 능력을 검정합니다. 인테리어 분야 취업의 핵심 스펙으로 AutoCAD 활용 능력과 함께 준비하면 효과적입니다.',
  },
  {
    id: 9,
    title: '전산응용건축제도기능사',
    tag: '국가기술자격',
    image: 'image/전산응용건축.png',
    desc: '건축 CAD 도면 작성 전문 자격증. AutoCAD를 활용한 건축 평면도·입면도·단면도 작성 능력을 검정합니다.',
  },
  {
    id: 10,
    title: '전산응용기계제도기능사',
    tag: '국가기술자격',
    image: 'image/전산응용기계.png',
    desc: '기계 CAD 도면 작성 전문 자격증. 기계 부품 도면·조립도를 CAD로 작성하는 능력을 검정하며 제조·설계 분야 취업에 유리합니다.',
  },
  {
    id: 11,
    title: '전산세무회계',
    tag: '민간자격',
    image: 'image/전산회계세무.png',
    desc: '한국세무사회 주관. 전산세무 1·2급, 전산회계 1·2급으로 구성됩니다. 회계·세무 실무 역량을 증명하는 실용적인 자격증입니다.',
  },
];

/* ===========================
   DOM
   =========================== */
const grid        = document.getElementById('posterGrid');
const backdrop       = document.getElementById('modalBackdrop');
const modalBox       = document.getElementById('modalBox');
const modalImg       = document.getElementById('modalImg');
const btnCloseSide   = document.getElementById('modalCloseSide');
const countEl        = document.getElementById('posterCount');

/* ===========================
   GSAP 초기화
   =========================== */
gsap.registerPlugin(ScrollTrigger);


/* ===========================
   포스터 카드 렌더링
   =========================== */
function renderPosters() {
  countEl.textContent = `총 ${posters.length}개`;

  posters.forEach((poster) => {
    const card = document.createElement('article');
    card.className = 'poster-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${poster.title} 포스터 크게 보기`);

    card.innerHTML = `
      <div class="poster-card__thumb">
        <img
          class="poster-card__img"
          src="${poster.image}"
          alt="${poster.title} 포스터"
          loading="lazy"
        />
        <div class="poster-card__overlay">
          <div class="poster-card__zoom-icon">
            <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="11" y1="8" x2="11" y2="14"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </div>
        </div>
      </div>
      <div class="poster-card__info">
        <p class="poster-card__title">${poster.title}</p>
        <span class="poster-card__tag">${poster.tag}</span>
      </div>
    `;

    card.addEventListener('click', () => openModal(poster));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(poster);
      }
    });


    grid.appendChild(card);
  });
}


/* ===========================
   모달 열기 / 닫기
   =========================== */
function openModal(poster) {
  modalImg.src = poster.image;
  modalImg.alt = `${poster.title} 포스터`;

  gsap.set(backdrop, { display: 'flex' });

  const tl = gsap.timeline();
  tl.to(backdrop, { backgroundColor: 'rgba(0,0,0,0.72)', duration: 0.3, ease: 'power2.out' })
    .to(modalBox,  { opacity: 1, scale: window.innerWidth >= 768 ? 1.3 : 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, '-=0.15');

  btnCloseSide.focus();
}

function closeModal() {
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(backdrop, { display: 'none' });
      gsap.set(modalBox, { opacity: 0, scale: 0.85, y: 40, clearProps: 'scale' });

    }
  });
  tl.to(modalBox,  { opacity: 0, scale: 0.9, y: 24, duration: 0.22, ease: 'power2.in' })
    .to(backdrop,  { backgroundColor: 'rgba(0,0,0,0)', duration: 0.22, ease: 'power2.in' }, '-=0.1');
}

/* ===========================
   텍스트 글자 분리 유틸
   =========================== */
function splitToChars(el) {
  const text = el.textContent;
  el.textContent = '';
  return text.split('').map((ch) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
    return span;
  });
}

function splitToWords(el) {
  const words = el.textContent.split(' ');
  el.textContent = '';
  return words.map((w, i) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.textContent = w;
    el.appendChild(span);
    if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    return span;
  });
}

/* ===========================
   GSAP 애니메이션 — 히어로
   =========================== */
function animateHero() {
  // 텍스트 분리
  const labelChars  = splitToChars(document.getElementById('heroLabel'));
  const line1Chars  = splitToChars(document.getElementById('heroLine1'));
  const line2Chars  = splitToChars(document.getElementById('heroLine2'));
  const line3Chars  = splitToChars(document.getElementById('heroLine3'));
  const descWords   = splitToWords(document.getElementById('heroDesc'));

  const tl = gsap.timeline({ delay: 0.2 });

  // 헤더 슬라이드 인
  tl.to('#siteHeader', {
    opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
  });

  // 레이블 — 글자 순차 등장
  tl.set('#heroLabel', { opacity: 1 });
  tl.to(labelChars, {
    opacity: 1,
    y: 0,
    duration: 0.04,
    stagger: 0.045,
    ease: 'none',
  }, '-=0.2');

  // 타이틀 line1 — 글자 3D 회전 등장
  tl.to(line1Chars, {
    opacity: 1,
    y: 0,
    rotateX: 0,
    duration: 0.55,
    stagger: 0.035,
    ease: 'power3.out',
  }, '-=0.1');

  // 타이틀 line2 (액센트) — 더 극적으로
  tl.to(line2Chars, {
    opacity: 1,
    y: 0,
    rotateX: 0,
    duration: 0.6,
    stagger: 0.04,
    ease: 'back.out(2)',
  }, '-=0.4');

  // 액센트 라인 글로우 펄스
  tl.to(line2Chars, {
    textShadow: '0 0 24px rgba(255,70,70,0.8)',
    duration: 0.4,
    stagger: 0.03,
    ease: 'power2.out',
  }, '-=0.1');
  tl.to(line2Chars, {
    textShadow: '0 0 0px rgba(255,70,70,0)',
    duration: 0.6,
    stagger: 0.02,
    ease: 'power2.in',
  }, '-=0.1');

  // 타이틀 line3
  tl.to(line3Chars, {
    opacity: 1,
    y: 0,
    rotateX: 0,
    duration: 0.5,
    stagger: 0.025,
    ease: 'power3.out',
  }, '-=0.5');

  // 설명문 — 단어별 등장
  tl.to(descWords, {
    opacity: 1,
    y: 0,
    duration: 0.4,
    stagger: 0.06,
    ease: 'power2.out',
  }, '-=0.2');

  // CTA 버튼
  tl.to('#heroCta', {
    opacity: 1,
    y: 0,
    duration: 0.5,
    ease: 'back.out(1.5)',
  }, '-=0.3');

  // 데코 원 플로팅
  gsap.to('.hero__deco-circle--1', {
    y: -40,
    duration: 4.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });
  gsap.to('.hero__deco-circle--2', {
    y: 30,
    duration: 5.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 1.2,
  });
  gsap.to('.hero__deco-circle--3', {
    scale: 1.3,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 0.5,
  });

  // 마르키 무한 스크롤
  const marquee = document.getElementById('heroMarquee');
  const marqueeWidth = marquee.scrollWidth / 2;
  gsap.to(marquee, {
    x: -marqueeWidth,
    duration: 20,
    repeat: -1,
    ease: 'none',
  });
}

/* ===========================
   GSAP 애니메이션 — 섹션 & 카드
   =========================== */
function animateGallery() {
  // 섹션 헤더
  const headerTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#sectionHeader',
      start: 'top 82%',
    },
  });

  headerTl
    .to('.section-header__label', {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
    })
    .to('.section-header__title', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.25')
    .to('.section-header__desc', {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out',
    }, '-=0.3');

  // 카드 ScrollTrigger stagger (batch)
  ScrollTrigger.batch('.poster-card', {
    start: 'top 88%',
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
      });
    },
    once: true,
  });

  // 초기 상태: 살짝 아래에서 위로 올라오도록
  gsap.set('.poster-card', { y: 70, scale: 0.95 });
}

/* ===========================
   이벤트 리스너
   =========================== */
btnCloseSide.addEventListener('click', closeModal);

backdrop.addEventListener('click', (e) => {
  if (e.target === backdrop) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ===========================
   초기화
   =========================== */
renderPosters();
animateHero();
animateGallery();
