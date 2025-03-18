# 1단계: 빌드용 이미지
FROM node:22-alpine AS builder
WORKDIR /app

# corepack 활성화 및 pnpm 설치
RUN corepack enable && corepack prepare pnpm@latest --activate

# 의존성 관련 파일 복사
COPY pnpm-workspace.yaml ./
COPY package.json ./
COPY turbo.json ./
COPY pnpm-lock.yaml ./

# 전체 모노레포 복사
COPY . .

# 의존성 설치
RUN pnpm install

# admin 프로젝트만 빌드
RUN pnpm build

# 2단계: 런타임 이미지
FROM node:22-alpine AS runner
WORKDIR /app

# corepack 및 pnpm 설치
RUN corepack enable && corepack prepare pnpm@latest --activate

# 루트 패키지 및 admin 빌드 결과만 복사
COPY --from=builder /app/package.json ./
COPY --from=builder /app/pnpm-workspace.yaml ./
COPY --from=builder /app/client/admin ./client/admin
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages

# 포트 오픈
EXPOSE 4000

WORKDIR /app/client/admin
RUN pnpm install
CMD ["pnpm", "dev"]

