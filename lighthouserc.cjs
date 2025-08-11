module.exports = {
  ci: {
    collect: {
      startServerCommand: 'pnpm run start:user',
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/price',
        'http://localhost:3000/apply',
        'http://localhost:3000/auth/login',
        'http://localhost:3000/auth/join',
      ],
      numberOfRuns: 1,
      settings: {
        preset: 'desktop',
      },
    },
    upload: {
      target: 'filesystem', // 결과를 파일 시스템에 저장
      outputDir: './lighthouse-results', // 결과 저장 디렉토리
      // 결과 파일 이름 패턴: 페이지명-날짜시간-report.확장자
      reportFilenamePattern: '%%PATHNAME%%-%%DATETIME%%-report.%%EXTENSION%%',
    },
    settings: {
      preset: 'desktop', // 데스크톱 프리셋 사용
      formFactor: 'desktop', // 데스크톱 형식으로 검사
      chromeFlags: ['--disable-mobile-emulation'], // 모바일 에뮬레이션 비활성화
      screenEmulation: {
        mobile: false,
        width: 1440, // 화면 너비
        height: 940, // 화면 높이
        deviceScaleFactor: 1, // 디바이스 스케일 팩터
        disabled: false, // 화면 에뮬레이션 활성화
      },
    },
    assert: {
      // 각 카테고리별 성능 점수 기준 설정
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }], // 성능 점수 80점 이상
        'categories:accessibility': ['warn', { minScore: 0.9 }], // 접근성 점수 90점 이상
        'categories:best-practices': ['warn', { minScore: 0.9 }], // 모범 사례 점수 90점 이상
        'categories:seo': ['warn', { minScore: 0.9 }], // SEO 점수 90점 이상
      },
    },
  },
}
