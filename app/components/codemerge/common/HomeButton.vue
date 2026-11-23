<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
    <NuxtLink :to="localePath('/')"
        class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-app-border bg-app-bg hover:bg-app-card text-app-text transition-colors duration-300 cursor-pointer select-none"
        :aria-label="$t('codemerge.aria.home')">
        <Icon name="material-symbols-light:home-outline-rounded" class="text-xl shrink-0" />
    </NuxtLink>
</template>