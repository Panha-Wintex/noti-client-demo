# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Copy only package.json and yarn.lock first for better cache
COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

# Copy the rest of the files
COPY . .

RUN yarn build

# Production stage
FROM node:22-alpine AS production
WORKDIR /app

# Copy only the built output and minimal files
COPY --from=builder /app/.output ./.output
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/yarn.lock ./yarn.lock

EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
