FROM node:22-alpine AS builder
WORKDIR /app

# 모노레포 루트의 의존성 파일들을 복사 (pnpm-lock.yaml, package.json, pnpm-workspace.yaml)
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./

# 모노레포 전체를 복사하여, 공유 파일들도 포함 (모노레포 루트 기준 빌드 컨텍스트 사용)
COPY . .

# pnpm 설치 (잠시 --no-frozen-lockfile 옵션 사용)
RUN corepack enable && pnpm install --no-frozen-lockfile

# client/admin 프로젝트 빌드
WORKDIR /app/client/admin
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app/client/admin

COPY --from=builder /app/client/admin/package.json ./client/admin/package.json
COPY --from=builder /app/client/admin/.next ./client/admin/.next
COPY --from=builder /app/client/admin/public ./client/admin/public

RUN corepack enable && pnpm install --prod --no-frozen-lockfile --filter client/admin

EXPOSE 4000
CMD ["pnpm", "start", "--filter", "client/admin"]
