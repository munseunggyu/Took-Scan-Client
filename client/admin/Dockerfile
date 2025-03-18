# client/admin/Dockerfile
FROM node:22-alpine AS builder
WORKDIR /app

# 모노레포 루트에 있는 의존성 파일들을 복사
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

# client/admin 폴더 복사 (모노레포 루트 기준)
COPY ./client/admin ./client/admin

# 전체 workspace 의존성 설치
RUN corepack enable && pnpm install --frozen-lockfile

# client/admin 프로젝트 빌드
WORKDIR /app/client/admin
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app

COPY --from=builder /app/client/admin/package.json ./client/admin/package.json
COPY --from=builder /app/client/admin/.next ./client/admin/.next
COPY --from=builder /app/client/admin/public ./client/admin/public

RUN corepack enable && pnpm install --prod --frozen-lockfile --filter client/admin

EXPOSE 3000
CMD ["pnpm", "start", "--filter", "client/admin"]
