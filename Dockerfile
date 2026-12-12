# syntax=docker/dockerfile:1

# Build: static export into /app/out
FROM node:22-alpine AS build
WORKDIR /app

# All config is build-time (NEXT_PUBLIC_*). Pass as build args; unset values
# fall back to the defaults in src/lib/api-config.js and src/app/layout.js.
ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_LIVE_API_BASE_URL
ARG NEXT_PUBLIC_WEBSITE_LEADS_API_BASE_URL
ARG NEXT_PUBLIC_ERP17_ORGANIZATION_ID
ARG NEXT_PUBLIC_ERP17_COMPANY_ID
ARG NEXT_PUBLIC_ERP17_BRANCH_ID
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

COPY . .
RUN npm run build

# Serve: plain nginx, no Node runtime
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
