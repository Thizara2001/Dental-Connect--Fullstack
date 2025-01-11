FROM node:18 AS base

FROM base AS deps
WORKDIR /app
COPY package*.json ./

RUN npm ci;

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production

ENV PORT=3000

ARG JWT_SECRET
ENV JWT_SECRET=$JWT_SECRET

ARG MONGO_URI
ENV MONGO_URI=$MONGO_URI

ARG MONGO_DB
ENV MONGO_DB=$MONGO_DB

ARG MEET_SECRET
ENV MEET_SECRET=$MEET_SECRET

RUN npm run build

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

ENV PORT=3000

ARG HOSTNAME="0.0.0.0"
ENV HOSTNAME=$HOSTNAME

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

COPY .do ./.do

USER nextjs

EXPOSE $PORT

CMD ["node", "server.js"]