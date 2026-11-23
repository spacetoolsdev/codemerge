<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
    <footer class="w-full mt-auto">
        <div
            class="mx-auto max-w-7xl px-4 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-app-text-secondary">
            <div class="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center leading-relaxed">
                <span>© {{ currentYear }}</span>
                <span>CodeMerge - {{ $t('codemerge.footer') }}</span>
            </div>
        </div>
    </footer>
</template>