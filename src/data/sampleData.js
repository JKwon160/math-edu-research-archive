export const ARCHIVE_ITEMS = [
  {
    id: 'arch-ca-1',
    category: '수업 자료',
    title: '코시-리만 방정식과 복소미분가능성의 기하적 의미',
    authors: '복소해석학 교수학습 연구팀',
    date: '2026-12-10',
    summary:
      '실변수 다변수 함수의 미분과 달리 복소수 $z = x + iy$ 의 미분 $f\'(z)$ 가 방향에 무관하게 존재하기 위한 코시-리만 방정식(Cauchy-Riemann equations)을 등각사상(conformal mapping)의 회전·확대 축소 관점에서 탐구하는 2차시 수업 자료입니다.',
    keyFormula:
      '$$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}, \\qquad f\'(z_0) = \\lim_{\\Delta z \\to 0} \\frac{f(z_0 + \\Delta z) - f(z_0)}{\\Delta z}$$',
    pedagogicalNote:
      '야코비 행렬 $J_f = \\begin{pmatrix} u_x & u_y \\\\ v_x & v_y \\end{pmatrix}$ 를 회전행렬과 확대비율의 곱으로 분해해 보이면, 학생들은 복소미분이 왜 직각을 보존하는지(등각성) 직관적으로 이해하게 됩니다.',
    tags: ['복소함수론', '수업자료', '코시리만방정식', '등각사상'],
    links: [
      {
        label: 'Google Drive 수업 지도안 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
      {
        label: '복소평면 사상 시각화 슬라이드',
        url: 'https://docs.google.com/',
        type: 'pdf',
      },
    ],
  },
  {
    id: 'arch-ca-2',
    category: '수업 자료',
    title: '코시의 적분정리·적분공식과 경로 독립성의 직관적 지도안',
    authors: '복소해석학 교수학습 연구팀',
    date: '2026-12-03',
    summary:
      '단순연결영역에서 정칙함수 $f(z)$ 의 닫힌 경로 적분이 $0$이 되는 코시 적분정리와, 내부 한 점 $z_0$ 의 함숫값이 경계 적분으로 결정되는 코시 적분공식의 위상적 변형(경로 수축)을 다루는 수업 모듈입니다.',
    keyFormula:
      '$$\\oint_C f(z)\\,dz = 0, \\qquad f(z_0) = \\frac{1}{2\\pi i}\\oint_C \\frac{f(z)}{z - z_0}\\,dz, \\qquad f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z - z_0)^{n+1}}\\,dz$$',
    pedagogicalNote:
      '실수 미적분학에서는 한 번 미분 가능하다고 두 번 미분 가능하지 않지만, 복소 정칙함수는 코시 적분공식 덕분에 무한번 미분 가능(해석적)해지는 결정적 차이를 비교 발문으로 강조하세요.',
    tags: ['복소함수론', '수업자료', '코시적분공식', '정칙함수'],
    links: [
      {
        label: 'Google Drive 강의 노트 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
      {
        label: '경로 적분 탐구 활동지',
        url: 'https://docs.google.com/',
        type: 'pdf',
      },
    ],
  },
  {
    id: 'arch-ca-3',
    category: '수업 자료',
    title: '로랑 급수 전개와 유수(Residue) 정리를 활용한 실수 정적분 계산',
    authors: '복소해석·미적분 연계 연구팀',
    date: '2026-11-25',
    summary:
      '특이점 주변에서 음의 거듭제곱 항을 포함하는 로랑 급수(Laurent series)의 구조와 유수 $\\operatorname{Res}(f, z_0)$ 의 의미를 이해하고, 까다로운 실수 이상적분 $\\int_{-\\infty}^{\\infty} \\frac{dx}{1+x^4}$ 등을 반원 경로로 해결하는 심화 수업 자료입니다.',
    keyFormula:
      '$$f(z) = \\sum_{n=-\\infty}^{\\infty} a_n (z - z_0)^n, \\qquad \\oint_C f(z)\\,dz = 2\\pi i \\sum_{k=1}^{m} \\operatorname{Res}(f, z_k)$$',
    pedagogicalNote:
      '제거 가능 특이점, 극점(pole), 본질적 특이점을 급수의 주부(principal part) 항 개수로 분류하게 한 뒤, 왜 $(z-z_0)^{-1}$ 계수 $a_{-1}$ 만 적분에 살아남는지 $\\oint (z-z_0)^n\\,dz$ 계산으로 직접 확인시킵니다.',
    tags: ['복소함수론', '수업자료', '유수정리', '정적분'],
    links: [
      {
        label: 'Google Drive 문제 풀이 워크시트 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
      {
        label: 'arXiv 유수 적분 참고 논문',
        url: 'https://arxiv.org/abs/1407.7989',
        type: 'arxiv',
      },
    ],
  },
  {
    id: 'arch-ca-4',
    category: '수업 자료',
    title: '뫼비우스 변환(1차 분수변환)과 리만 구면 사상 탐구 활동지',
    authors: '기하·복소해석 교육모임',
    date: '2026-11-08',
    summary:
      '복소평면에 무한원점 $\\infty$ 을 추가한 확장 복소평면 $\\widehat{\\mathbb{C}} = \\mathbb{C} \\cup \\{\\infty\\}$ 에서 뫼비우스 변환 $T(z) = \\frac{az+b}{cz+d}$ 가 직선과 원을 서로 보존(원-원 성질)하는 기하적 특성을 탐구하는 워크시트입니다.',
    keyFormula:
      '$$T(z) = \\frac{az + b}{cz + d} \\quad (ad - bc \\neq 0), \\qquad (z, z_1; z_2, z_3) = \\frac{(z - z_2)(z_1 - z_3)}{(z - z_3)(z_1 - z_2)}$$',
    pedagogicalNote:
      '임의의 뫼비우스 변환을 평행이동($z+b$), 회전·확대($az$), 반전($1/z$)의 합성으로 분해해 관찰하면 대수식과 기하 변환이 하나로 연결됩니다.',
    tags: ['복소함수론', '수업자료', '뫼비우스변환', '시각화'],
    links: [
      {
        label: 'Google Drive 탐구 활동지 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
    ],
  },
  {
    id: 'arch-1',
    category: '연구 노트',
    title: '르장드르·체비쇼프 특수다항식의 생성함수와 영점 분포 탐구',
    authors: '수학교육과 대수·해석 세미나',
    date: '2026-11-18',
    summary:
      '직교다항식의 대표 사례인 르장드르 다항식 $P_n(x)$와 체비쇼프 다항식 $T_n(x)$의 로드리게스 공식(Rodrigues formula)을 학부 수준에서 재구성하고, 영점이 구간 $(-1, 1)$ 내부에 교대로 분포하는 성질을 시각화 자료와 함께 정리했습니다.',
    keyFormula:
      '$$P_n(x) = \\frac{1}{2^n n!} \\frac{d^n}{dx^n}(x^2 - 1)^n, \\qquad \\int_{-1}^{1} P_m(x) P_n(x)\\,dx = \\frac{2}{2n+1}\\delta_{mn}$$',
    pedagogicalNote:
      '다항식 공간에서의 내적 $\\langle f, g \\rangle = \\int_{-1}^{1} f(x)g(x)\\,dx$ 개념을 먼저 도입하면, 그람-슈미트(Gram-Schmidt) 과정의 자연스러운 결과로 특수다항식을 지도할 수 있습니다.',
    tags: ['특수다항식', '직교성', '해석학', '세미나노트'],
    links: [
      {
        label: 'Google Drive 수업 워크시트 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
      {
        label: 'arXiv 관련 참고 논문',
        url: 'https://arxiv.org/abs/math/0501116',
        type: 'arxiv',
      },
    ],
  },
  {
    id: 'arch-2',
    category: '수업 자료',
    title: '리만 합에서 정적분까지: 고교·대학 브릿지 정적분 수업 설계',
    authors: '미적분학 교수학습 연구팀',
    date: '2026-10-29',
    summary:
      '고등학교 과정의 구분구적법 직관에서 대학 해석학의 리만 적분 $\\int_a^b f(x)\\,dx$ 정의로 이어지는 인지적 간극을 줄이기 위해, 분할의 크기 $\\|P\\| \\to 0$ 개념을 동적 그래프로 탐구하는 2차시 수업 지도안입니다.',
    keyFormula:
      '$$\\int_a^b f(x)\\,dx = \\lim_{\\|P\\| \\to 0} \\sum_{k=1}^{n} f(x_k^*) \\Delta x_k, \\qquad \\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$$',
    pedagogicalNote:
      '부호 있는 넓이(signed area) 오개념을 점검하기 위해 $\\int_{-1}^{1} x^3\\,dx = 0$과 넓이의 차이를 비교하는 발문 활동을 1차시 도입부에 배치했습니다.',
    tags: ['정적분', '수업자료', '미적분학교육', 'GeoGebra'],
    links: [
      {
        label: 'Google Drive 교수학습지도안 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
      {
        label: '수업 활동지 및 슬라이드 링크',
        url: 'https://docs.google.com/',
        type: 'pdf',
      },
    ],
  },
  {
    id: 'arch-3',
    category: '연구 노트',
    title: '리만 제타함수의 해석적 접속과 바젤 문제의 교육적 재구성',
    authors: '정수론·해석학 교양 연구 노트',
    date: '2026-10-05',
    summary:
      '오일러 곱 공식으로부터 소수와 리만 제타함수 $\\zeta(s)$의 연결고리를 살펴보고, $\\zeta(2) = \\frac{\\pi^2}{6}$ 유도 과정을 예비 수학교사를 위한 탐구 과제로 재구성한 연구 노트입니다.',
    keyFormula:
      '$$\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s} = \\prod_{p\\text{ prime}} \\frac{1}{1 - p^{-s}} \\quad (\\operatorname{Re}(s) > 1), \\qquad \\zeta(2) = \\frac{\\pi^2}{6}$$',
    pedagogicalNote:
      '무한곱 $\\frac{\\sin x}{x} = \\prod_{n=1}^{\\infty}\\left(1 - \\frac{x^2}{n^2\\pi^2}\\right)$의 근과 계수의 관계 유추는 엄밀한 증명 전 학생들의 수학적 추론 동기를 크게 높여줍니다.',
    tags: ['제타함수', '정수론', '해석적접속', '바젤문제'],
    links: [
      {
        label: 'arXiv 제타함수 입문 논문',
        url: 'https://arxiv.org/abs/1306.6797',
        type: 'arxiv',
      },
      {
        label: 'Google Drive 세미나 노트 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
    ],
  },
  {
    id: 'arch-4',
    category: '논문 리뷰',
    title: '직관과 엄밀함 사이: 고유값과 고유벡터의 기하적 메타포 연구',
    authors: '선형대수학 교육 연구모임',
    date: '2026-09-14',
    summary:
      '학생들이 행렬 변환 $T(\\mathbf{v}) = A\\mathbf{v}$를 단순 대수 계산($\\det(A - \\lambda I)=0$)으로만 기억하는 한계를 극복하고, 고유공간(eigenspace)의 방향 보존 기하적 의미를 먼저 학습시키는 교수 실험 분석입니다.',
    keyFormula:
      '$$A\\mathbf{v} = \\lambda \\mathbf{v} \\quad (\\mathbf{v} \\neq \\mathbf{0}), \\qquad \\det(A - \\lambda I) = 0$$',
    pedagogicalNote:
      '2차원 평면 변환에서 회전·전단·대칭 행렬을 직접 변형해 보며 "방향이 바뀌지 않는 벡터 찾기" 활동을 선행하면 개념 이미지 형성이 뚜렷해집니다.',
    tags: ['선형대수', '수학교육논문', '개념이미지', '시각화'],
    links: [
      {
        label: 'arXiv 선형대수 교육 논문',
        url: 'https://arxiv.org/abs/2003.00568',
        type: 'arxiv',
      },
      {
        label: 'Google Drive 요약본 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
    ],
  },
  {
    id: 'arch-5',
    category: '수업 자료',
    title: '특수다항식과 수치적분: 가우스-르장드르 구적법 탐구 모듈',
    authors: '응용수학·수학교육 융합팀',
    date: '2026-08-22',
    summary:
      '앞선 특수다항식 연구($P_n(x)$의 영점)와 정적분 수업을 연결하여, 등간격 사다리꼴 공식보다 적은 점으로 높은 정확도를 얻는 가우스 구적법의 원리를 탐구하는 심화 수업 자료입니다.',
    keyFormula:
      '$$\\int_{-1}^{1} f(x)\\,dx \\approx \\sum_{i=1}^{n} w_i f(x_i), \\qquad P_n(x_i) = 0$$',
    pedagogicalNote:
      '정적분 근사와 다항식의 영점이 만나는 지점을 보여줌으로써, 서로 다른 교과목(미적분·대수·수치해석) 사이의 연결성을 강조할 수 있습니다.',
    tags: ['특수다항식', '정적분', '수업자료', '수치해석'],
    links: [
      {
        label: 'Google Drive 탐구 모듈 (PDF)',
        url: 'https://drive.google.com/',
        type: 'drive',
      },
    ],
  },
];

export const INITIAL_IDEAS = [
  {
    id: 'idea-1',
    title: '[카드뉴스/영상 초고] 왜 (-1)×(-1)=+1 일까? 두 가지 설명 비교',
    status: '초고 작성중',
    tags: ['중등수학교육', '음수의곱셈', '콘텐츠초고'],
    updatedAt: '2026-12-16',
    content: `# 왜 $(-1) \\times (-1) = +1$ 일까?

수학교육 입문 단계에서 가장 자주 받는 질문 중 하나입니다. 직관적 비유와 대수적 일관성 두 가지 관점을 나란히 소개하면 좋습니다.

## 1. 대수적 일관성(분배법칙)으로 설명하기
0에 어떤 수를 곱해도 0이 된다는 성질과 분배법칙을 유지하려면 다음과 같아야 합니다.

$$(-1) \\times \\bigl(1 + (-1)\\bigr) = (-1) \\times 0 = 0$$

좌변을 전개하면 $(-1) \\times 1 + (-1) \\times (-1) = 0$ 이므로, 결국 아래 식이 성립해야 합니다.

$$(-1) \\times (-1) = +1$$

## 2. 수직선 방향 반전 메타포
- $+1$을 곱하는 것은 **방향 유지**
- $-1$을 곱하는 것은 **원점 기준 $180^\\circ$ 회전(반전)**

> 두 번 반전하면 원래 방향($+$)으로 돌아온다는 직관과 대수적 구조가 정확히 일치합니다.

---
**다음 편집 메모**: 도입부 15초 훅 문구 다듬기, 르장드르 다항식 부호 변화와 연결할 수 있는지 검토`,
  },
  {
    id: 'idea-2',
    title: '[세미나 발제 아이디어] 제타함수 ζ(2)=π²/6 직관적 도입안',
    status: '아이디어',
    tags: ['제타함수', '바젤문제', '세미나'],
    updatedAt: '2026-12-12',
    content: `# 제타함수 $\\zeta(2) = \\frac{\\pi^2}{6}$ 를 처음 만나는 학생을 위한 도입

자연수 제곱의 역수합에 갑자기 원주율 $\\pi$가 등장하는 이유를 오일러의 다항식 유추로 설명합니다.

## 핵심 아이디어
유한 차수 다항식 $p(x)$의 상수항이 $1$이고 근이 $\\pm r_1, \\pm r_2, \\dots$ 일 때:

$$p(x) = \\left(1 - \\frac{x^2}{r_1^2}\\right)\\left(1 - \\frac{x^2}{r_2^2}\\right)\\cdots$$

이를 $\\frac{\\sin x}{x}$의 테일러 급수 $1 - \\frac{x^2}{3!} + \\frac{x^4}{5!} - \\cdots$ 와 비교하면 $x^2$ 항의 계수에서 바로 바젤 문제의 답을 얻습니다!

- 장점: 호기심을 즉각 자극함
- 유의점: **무한곱의 수렴성**은 엄밀한 해석학 과정에서 보완해야 함을 명시할 것`,
  },
  {
    id: 'idea-3',
    title: '[수업 평가 문항] 정적분 넓이 오개념 진단 3문항 초안',
    status: '검토 완료',
    tags: ['정적분', '형성평가', '수업자료'],
    updatedAt: '2026-12-08',
    content: `# 정적분과 넓이 오개념 진단 문항 초안

학생들이 $\\int_a^b f(x)\\,dx$ 를 항상 "곡선 아래의 물리적 넓이"로만 해석할 때 나타나는 오류를 진단합니다.

1. $\\int_{-2}^{2} x^3\\,dx$ 의 값을 구하고, 그래프에서 색칠된 영역의 넓이와 왜 다른지 서술하시오.
2. $\\int_0^3 f(x)\\,dx = 0$ 이면 구간 $[0, 3]$에서 항상 $f(x) = 0$ 인지 반례를 들어 판단하시오.
3. 리만 합 $\\sum_{k=1}^n f(x_k^*)\\Delta x_k$ 에서 직사각형 높이 $f(x_k^*)$ 가 음수일 때의 의미를 설명하시오.

> 목표: 계산 숙달을 넘어 부호 있는 넓이(signed area)의 개념 정립 여부 확인`,
  },
];
