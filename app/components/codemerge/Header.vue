<script setup lang="ts">
const localePath = useLocalePath()
const { site } = useAppConfig()
</script>

<template>
    <header class="sticky top-0 z-50 w-full border-b border-app-border bg-app-bg">
        <div class="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">

            <div class="flex items-center gap-3">
                <NuxtLink :to="localePath('/codemerge')" class="flex items-center gap-2 cursor-pointer select-none"
                    :aria-label="$t('breadcrumbs.home')">
                    <img src="/codemerge/codemerge-logo.svg" :alt="`CodeMerge - ${site.name}`" class="h-6 sm:h-7 w-auto" />
                </NuxtLink>
            </div>

            <div class="md:flex items-center gap-4">
                <div class="flex items-center gap-2">
                    <CodemergeCommonLanguageToggle />
                    <CodemergeCommonThemeToggle />
                    <CodemergeCommonHomeButton />
                    <CodemergeCommonGithubButton />
                </div>
            </div>
        </div>
    </header>
</template>