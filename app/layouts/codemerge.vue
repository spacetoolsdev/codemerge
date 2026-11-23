<script setup lang="ts">
useHead({
    titleTemplate: null,
    link: [
        { key: 'favicon-ico', rel: 'icon', type: 'image/x-icon', href: '/codemerge/favicon.ico' },
        { key: 'favicon-svg', rel: 'icon', type: 'image/svg+xml', href: '/codemerge/favicon.svg' },
        { key: 'apple-touch-icon', rel: 'apple-touch-icon', href: '/codemerge/apple-touch-icon.png' }
    ]
})
</script>

<template>
    <div
        class="min-h-screen flex flex-col bg-app-bg text-app-text antialiased selection:bg-codemerge-brand/20 selection:text-codemerge-brand">
        <CodemergeHeader />
        <div class="flex-1 w-full">
            <slot />
        </div>
        <CodemergeFooter />
    </div>
</template>