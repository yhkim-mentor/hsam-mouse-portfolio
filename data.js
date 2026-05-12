
const PORTFOLIO_DATA = {
  projectTitle: "Intelligent Mouse Input Modeling and Adaptive Control",
  subtitle: "게임 아이디어에서 시작한 AI · HCI · Signal Processing 포트폴리오",
  studentName: "한샘 학생",
  background: "고등학교 2-3학년 → Computer Science & Engineering (CSE) 대입 준비",
  level: "Level 1 (Beginner) → Level 2 (Intermediate) → Level 3 (Advanced)",
  format: "15 Sessions Research Portfolio Program",

  completedSessions: 0,

  rationale:
    "이 프로젝트의 핵심 질문은 '마우스 움직임에서 사용자의 의도(intent)를 어떻게 구분하는가'입니다. 단순히 민감도를 높이거나 smoothing을 거는 것은 모든 움직임에 일률적으로 적용되기 때문에, 방향 전환은 뭉개지고 떨림은 증폭되는 한계가 있습니다. 이 프로젝트에서는 마우스 입력을 time-series sensor data로 수집·분석하고, 의도한 모션(방향 전환, 정밀 조준)과 비의도 노이즈(손 떨림, jitter)를 구분하는 intent-aware adaptive control system을 단계적으로 구현합니다.",

  timePlan:
    "주 1회 30~45분 멘토링 + 세션별 구현 과제 체크 및 설명, 코드 리뷰",

  platform:
    "Python / Pygame / NumPy / Pandas / Matplotlib / Scikit-learn",

  deliverable:
    "GitHub Portfolio + Demo Video + Technical Report + Interactive Aim Trainer",

  levels: [
    {
      name: "Level 1",
      title: "Mouse Data & Signal Filtering Foundation",
      sessions: "Session 1–5",
      summary: "마우스 입력 데이터를 수집·시각화하고, 기본 필터링을 적용한 후 '일률적 필터의 한계'를 직접 발견합니다. 방향 전환 시 jerk spike가 의도의 신호적 특징임을 확인하고, 기본 필터가 의도한 모션까지 뭉개는 문제를 정의합니다."
    },
    {
      name: "Level 2",
      title: "Intent Classification & Adaptive Filtering",
      sessions: "Session 6–10",
      summary: "움직임을 4가지 intent mode(fast move / precision aim / direction change / idle)로 분류하고, Rule-based에서 ML-based intent predictor로 발전시킵니다. 핵심은 방향 전환 '직전'에 의도를 예측하여 필터를 선제적으로 해제하는 것입니다."
    },
    {
      name: "Level 3",
      title: "AI Intent-Aware Control & Evaluation",
      sessions: "Session 11–15",
      summary: "예측된 의도에 따라 필터를 실시간 조절하고, 방향 전환 시 보상(compensation)을 적용하는 AI controller를 구현합니다. Aim trainer 실험에서 '방향 전환 직후 hit rate'를 핵심 지표로 측정하고, 단순 민감도 조절 vs intent-aware control의 성능 차이를 논증합니다."
    }
  ],

  sessions: [
    {
      title: "[Level 1] Project Framing & Mouse as Sensor Data",
      phase: "Level 1",
      description:
        "마우스를 단순 입력 장치가 아닌 Time-Series Sensor Data로 정의하고, '의도 vs 노이즈' 구분 문제를 설정",
      details: [
        "마우스 입력을 time-series sensor data로 정의",
        "핵심 문제 정의: 의도한 움직임(방향 전환, 조준) vs 비의도 노이즈(떨림, jitter)를 어떻게 구분할 것인가",
        "단순 민감도(DPI) 조절이 왜 한계가 있는지 분석 — 모든 움직임에 일률 적용",
        "포트폴리오 구성 방향 논의 (GitHub, 보고서, 데모 영상)",
        "프로젝트 로드맵 확정: Data → Analysis → Filtering → Intent Detection → Adaptive Control"
      ]
    },
    {
      title: "[Level 1] Python Setup & Mouse Logger",
      phase: "Level 1",
      description:
        "Python · pygame · pynput 환경 설정 및 실시간 마우스 trajectory 수집 시스템 구현",
      details: [
        "Python, pygame, pynput 개발 환경 구축",
        "실시간 마우스 좌표 수집 logger 구현 (x, y, timestamp)",
        "다양한 움직임 시나리오 수집: 빠른 이동, 정밀 조준, 방향 전환, 정지 상태",
        "CSV 저장 시스템 구현 및 GitHub 초기 커밋"
      ]
    },
    {
      title: "[Level 1] Mouse Trajectory Visualization",
      phase: "Level 1",
      description:
        "궤적 시각화를 통해 의도한 움직임과 노이즈의 시각적 차이를 확인",
      details: [
        "수집한 좌표 데이터 기반 마우스 궤적 시각화",
        "직선 이동 vs 방향 전환 vs 정밀 조준 궤적 비교 — 눈으로 보는 의도 vs 노이즈",
        "정지 상태에서의 미세 떨림(jitter) 시각화",
        "Matplotlib 기반 trajectory plot + pygame 실시간 overlay 구현"
      ]
    },
    {
      title: "[Level 1] Velocity / Acceleration / Jerk Analysis",
      phase: "Level 1",
      description:
        "속도 · 가속도 · jerk 분석을 통해 의도한 모션의 신호 특성(signature)을 탐색",
      details: [
        "velocity, acceleration, jerk 계산 및 시각화",
        "빠른 이동 시 velocity/acceleration 패턴 vs 정밀 조준 시 패턴 비교",
        "방향 전환 순간의 jerk spike 관찰 — 의도한 모션의 신호적 특징 발견",
        "손 떨림(jitter)의 주파수 특성 vs 의도한 움직임의 주파수 특성 비교",
        "분석 리포트: 'Intent vs Noise: Signal Characteristics of Mouse Movement'"
      ]
    },
    {
      title: "[Level 1] Basic Signal Filtering & Its Limits",
      phase: "Level 1",
      description:
        "기본 필터링 구현 후, 의도한 방향 전환까지 뭉개지는 한계를 직접 확인",
      details: [
        "Moving Average / Exponential Smoothing 필터 구현",
        "Raw vs Filtered 비교: 떨림은 줄지만 방향 전환도 뭉개지는 문제 확인",
        "필터 강도를 높이면 → 답답함(의도 모션 지연), 낮추면 → 떨림 잔존",
        "핵심 발견 정리: '일률적 필터는 의도/노이즈를 구분하지 못한다'",
        "Level 1 산출물 정리 및 Level 2 방향 설정: 상황에 따라 다르게 적용하는 필터가 필요"
      ]
    },

    {
      title: "[Level 2] Intent-Aware Adaptive Smoothing",
      phase: "Level 2",
      description:
        "움직임 상태(빠른 이동 / 정밀 조준 / 방향 전환)에 따라 필터 강도를 자동 조절",
      details: [
        "속도·가속도 기반 움직임 상태 실시간 판별",
        "빠른 이동 → smoothing 최소 (반응성 유지, 의도 보존)",
        "정밀 조준 → smoothing 강화 (떨림 제거)",
        "방향 전환 감지 시 → smoothing 즉시 해제 (의도한 전환 보존)",
        "고정 필터 vs adaptive 필터 성능 비교: 방향 전환 보존율 측정"
      ]
    },
    {
      title: "[Level 2] Kalman Filter for Intent Prediction",
      phase: "Level 2",
      description:
        "Kalman filter를 이용해 현재 상태를 추정하고, 다음 의도 방향을 예측",
      details: [
        "Kalman filter 이론: 관측값(noisy 좌표)에서 실제 상태(의도한 위치+속도) 추정",
        "마우스 좌표 + 속도를 hidden state로 모델링",
        "예측 단계에서 '의도한 방향'을 미리 추정 → 방향 전환 시 지연 감소",
        "단순 smoothing vs Kalman filter: 방향 전환 시 반응성 비교",
        "Kalman filter의 한계: process noise 설정에 따른 의도 보존 vs 노이즈 제거 trade-off"
      ]
    },
    {
      title: "[Level 2] Latency vs Intent Preservation Trade-off",
      phase: "Level 2",
      description:
        "필터링 강도에 따라 의도한 모션이 얼마나 보존/손실되는지 정량 실험",
      details: [
        "필터 강도별 latency(지연) 측정 — 방향 전환 명령 후 실제 반영까지 걸리는 시간",
        "필터 강도별 intent preservation rate — 원래 의도한 궤적 대비 보존율",
        "방향 전환 정확도(angle accuracy) 측정",
        "Overshoot/undershoot 분석 — 필터가 방향 전환을 과보정하는 경우",
        "분석 리포트: 'The Cost of Smoothing: When Filtering Destroys Intent'"
      ]
    },
    {
      title: "[Level 2] Movement Intent Classification",
      phase: "Level 2",
      description:
        "마우스 움직임을 의도 유형별로 분류: 이동 / 조준 / 방향전환 / 정지",
      details: [
        "4가지 intent mode 정의: fast move, precision aim, direction change, idle",
        "각 mode별 velocity·acceleration·jerk 시그니처 분석",
        "Rule-based intent classifier 구현 (threshold 기반)",
        "실시간 intent mode 시각화 — 현재 움직임이 어떤 의도인지 화면에 표시",
        "분류 정확도 검증: 직접 라벨링한 구간과 비교"
      ]
    },
    {
      title: "[Level 2] ML-Based Intent Prediction",
      phase: "Level 2",
      description:
        "머신러닝으로 '다음 프레임의 의도'를 예측하여 선제적 필터 조절 가능하게 함",
      details: [
        "학습 데이터셋 구성: 과거 N 프레임의 velocity/acceleration/jerk → 다음 intent mode",
        "Random Forest / Simple MLP 기반 intent prediction 모델 구현",
        "핵심: 방향 전환 '직전'에 전환 의도를 예측 → smoothing을 미리 해제",
        "모델 평가: 특히 direction change 예측 precision/recall 중점 분석",
        "Level 2 산출물 정리: adaptive engine, intent classifier, prediction model"
      ]
    },

    {
      title: "[Level 3] AI Intent-Aware Adaptive Controller",
      phase: "Level 3",
      description:
        "의도 예측 모델을 실시간 필터에 통합 — 예측된 의도에 따라 필터를 선제적으로 조절",
      details: [
        "ML intent predictor + adaptive filter 실시간 통합",
        "의도 예측 결과에 따른 필터 전략: aim→안정화, move→최소필터, turn→필터해제+보상",
        "방향 전환 보상(compensation): 전환 감지 시 예측 방향으로 커서 미세 보정",
        "실시간 동작 테스트 — 단순 민감도 조절 vs rule-based adaptive vs AI adaptive 비교",
        "파라미터 튜닝 및 edge case 처리 (급정지, 매우 느린 조준 등)"
      ]
    },
    {
      title: "[Level 3] Pygame Aim Trainer",
      phase: "Level 3",
      description:
        "의도 보존 성능을 정량 측정할 수 있는 aim trainer 실험 환경 구현",
      details: [
        "Pygame 기반 aim trainer 제작 — 다양한 방향 전환이 필요한 타겟 배치",
        "Target spawning: 직선 이동 + 급격한 방향 전환 + 정밀 조준이 모두 요구되는 시나리오",
        "3가지 입력 모드 전환: Raw / Fixed Filter / AI Intent-Aware Adaptive",
        "게임 내 실시간 지표 표시: 현재 감지된 intent mode, 필터 강도, latency",
        "실험 데이터 자동 로깅 (hit/miss, reaction time, trajectory 등)"
      ]
    },
    {
      title: "[Level 3] Intent Preservation Experiment",
      phase: "Level 3",
      description:
        "핵심 실험: 의도한 방향 전환이 얼마나 보존되는지 3가지 모드 정량 비교",
      details: [
        "실험 설계: 동일 타겟 시퀀스를 Raw / Fixed Filter / AI Adaptive 모드로 각각 수행",
        "측정 지표: hit rate, reaction time, direction change accuracy, overshoot, jitter",
        "핵심 비교: '방향 전환 직후 타겟 hit rate' — 의도 보존의 직접적 지표",
        "AI Adaptive가 방향 전환에서 특히 우수한지 검증",
        "결과 그래프 생성: 모드별 성능 비교 차트"
      ]
    },
    {
      title: "[Level 3] Technical Report & Evaluation",
      phase: "Level 3",
      description:
        "실험 결과 분석 — '의도 구분이 단순 민감도 조절보다 왜 효과적인가'를 논증",
      details: [
        "실험 결과 정리 (표 + 그래프): Raw vs Fixed Filter vs AI Intent-Aware",
        "핵심 논증: 단순 민감도/smoothing은 일률 적용 → 의도 손실, AI는 의도 보존",
        "방향 전환 보존율 분석 — 프로젝트의 핵심 contribution",
        "한계점 및 향후 과제: 학습 데이터 부족, 사용자별 차이, 실시간 성능 제약",
        "Technical report 작성 (Introduction → Problem → Method → Experiment → Results → Discussion)"
      ]
    },
    {
      title: "[Level 3] Final Portfolio Packaging",
      phase: "Level 3",
      description:
        "GitHub README · Demo Video · 발표자료 · 최종 포트폴리오 패키징",
      details: [
        "GitHub README 최종 정리 — 프로젝트 핵심 메시지: 'Intent-Aware Mouse Control'",
        "Demo video 녹화: Raw vs AI 비교 장면 중심 (3분 이내)",
        "Presentation slides 제작",
        "Technical report 최종본 완성",
        "최종 배포 및 포트폴리오 제출 준비"
      ]
    }
  ],

  mentoring:
    [
      "주 1회 30~45분 멘토링 진행",
      "학생 질문 답변 및 개념 보완",
      "숙제 구현 코드 리뷰 및 피드백",
      "프로젝트 방향 및 구현 전략 점검",
      "실험 결과 및 그래프 리뷰",
      "GitHub / README / 보고서 업데이트 방향 제시",
      "산출물이 포트폴리오 결과물로 잘 보이도록 개선"
    ],

  outputs:
    [
      "Mouse trajectory dataset",
      "Real-time visualization tool",
      "Adaptive filtering engine",
      "Kalman filter stabilization demo",
      "Movement prediction model",
      "Interactive aim trainer",
      "Performance evaluation graphs",
      "GitHub portfolio repository",
      "Technical report",
      "Demo video"
    ]
};
