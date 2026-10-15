# fcchernigiv

Сайт футбольного клуба ФК Чернигов

Requires Node.js 22.21.1 (see `.nvmrc` and `.node-version`).

# Local installation

## 1. Start WordPress

Create `docker/.env` with the values used by `docker/docker-compose.yml`, then:

```bash
    cd docker
    docker compose -p fcchernigiv up -d
```

Initial WordPress setup:

```bash
    docker compose run --rm wpcli core install \
        --url="${WP_URL}" \
        --title="FC Chernigiv" \
        --admin_user="${WP_ADMIN_USER}" \
        --admin_password="${WP_ADMIN_PASSWORD}" \
        --admin_email="${WP_ADMIN_EMAIL}"

    docker compose run --rm wpcli rewrite structure '/%postname%/'
    docker compose run --rm wpcli rewrite flush --hard
```

Install the required plugins:

```bash
    docker compose run --rm wpcli plugin install wp-graphql --activate
    docker compose run --rm wpcli plugin install advanced-custom-fields --activate
    docker compose run --rm wpcli plugin install wpgraphql-acf --activate
```

Install and activate a default theme:

```bash
    docker compose run --rm wpcli theme install twentytwentyfive --activate || \
    docker compose run --rm wpcli theme install twentytwentyfour --activate
```

## 2. Start the Nuxt frontend

```bash
    cd web
    cp .env.example .env.local
    pnpm install
    pnpm dev
```

Open <http://localhost:3000>.

## Checks

```bash
cd web
pnpm check
pnpm generate
```
