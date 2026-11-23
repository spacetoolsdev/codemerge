<script setup lang="ts">
const { colorMode, setTheme } = useThemeToggle()

function toggleLightDark() {
    const nextTheme = colorMode.value === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
}
</script>

<template>
    <button @click="toggleLightDark"
        class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-app-border bg-app-bg hover:bg-app-card text-app-text transition-colors duration-300 cursor-pointer"
        :aria-label="$t('codemerge.aria.theme')">
        <Icon name="material-symbols-light:moon-stars-outline-rounded"
            class="text-xl shrink-0 inline-block light:hidden" />
        <Icon name="material-symbols-light:sunny-outline-rounded" class="text-xl shrink-0 hidden light:inline-block" />
    </button>
</template>