# ---------- build stage ----------
FROM node:18-alpine AS builder
WORKDIR /app

# copy package files và cài dependencies (bỏ qua peer conflicts)
COPY package*.json ./
RUN npm ci --legacy-peer-deps

# copy source và build
COPY . .
RUN npm run build

# loại bỏ devDependencies để node_modules chỉ chứa production deps
RUN npm prune --production

# ---------- production stage ----------
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

# copy build artifacts và public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# copy package.json (tùy chọn)
COPY --from=builder /app/package*.json ./

# copy node_modules đã prune từ builder
COPY --from=builder /app/node_modules ./node_modules

# tạo user non-root (tùy chọn)
RUN adduser -D appuser
USER appuser

EXPOSE 3000
CMD ["npm", "run", "start"]
