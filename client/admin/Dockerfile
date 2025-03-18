# Builder stage: 모노레포 루트의 의존성과 client/admin 프로젝트 빌드
FROM node:22-alpine AS builder
WORKDIR /app

# 모노레포 공용 파일 복사 (pnpm-workspace.yaml이 있다면 함께 복사)
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

# 배포할 프로젝트(client/admin) 전체 복사
COPY client/admin ./client/admin

# pnpm 활성화 및 전체 workspace 의존성 설치
RUN corepack enable && pnpm install --frozen-lockfile

# client/admin 프로젝트 빌드
WORKDIR /app/client/admin
RUN pnpm build

# Runner stage: production용으로 client/admin 빌드 결과만 복사
FROM node:22-alpine AS runner
WORKDIR /app

# client/admin의 package.json, 빌드 산출물(.next)과 public 폴더 복사
COPY --from=builder /app/client/admin/package.json ./client/admin/package.json
COPY --from=builder /app/client/admin/.next ./client/admin/.next
COPY --from=builder /app/client/admin/public ./client/admin/public

# production 전용 의존성 설치 (client/admin 프로젝트만 필터링)
RUN corepack enable && pnpm install --prod --frozen-lockfile --filter client/admin

EXPOSE 4000
# client/admin 프로젝트의 start 스크립트를 실행 (package.json의 start 스크립트가 Next.js 서버 실행을 포함)
CMD ["pnpm", "start", "--filter", "client/admin"]
