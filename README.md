# fcchernigiv

1. Install WP with docker (backend)
    cd docker
    docker compose -p fcchernigiv up -d

    # Установка WP (однократно)
    docker compose run --rm wpcli core install \
        --url="${WP_URL}" \
        --title="FC Chernigiv" \
        --admin_user=admin --admin_password=adminFC26 --admin_email=admin@example.com

    # Пермалинк-структура (нужна для нормальных урлов)
    docker compose run --rm wpcli rewrite structure '/%postname%/'
    docker compose run --rm wpcli rewrite flush --hard

    # WPGraphQL + ACF + ACF to GraphQL
    docker compose run --rm wpcli plugin install wp-graphql --activate
    docker compose run --rm wpcli plugin install advanced-custom-fields --activate
    docker compose run --rm wpcli plugin install wpgraphql-acf --activate

    # Установим и активируем дефолтную тему
    docker compose run --rm wpcli theme install twentytwentyfive --activate || \
    docker compose run --rm wpcli theme install twentytwentyfour --activate

2. Install headless (vue + nuxt)
    cd fcchernigiv
    npx nuxi@latest init web
    
    cd web
    pnpm i
    pnpm i -D @nuxtjs/tailwindcss
    pnpm i graphql @urql/vue nuxt-urql @vueuse/nuxt
    pnpm i -D @nuxt/image
    pnpm add -D typescript vue-tsc @types/node
    pnpm add @bicou/nuxt-urql @urql/vue graphql

3. How to run localy
    run docker (start container)
    cd web
    npm run dev
    open http://localhost:3000/

4.     


