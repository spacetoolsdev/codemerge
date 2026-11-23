<script setup lang="ts">
definePageMeta({
    layout: 'codemerge'
})

const { t, locale } = useI18n()
const { site } = useAppConfig()
const ogImageUrl = `${site.url}/codemerge/og-image.png`

useSeoMeta({
    title: () => t('codemerge.seo.title'),
    description: () => t('codemerge.seo.description'),
    ogTitle: () => t('codemerge.seo.title'),
    ogDescription: () => t('codemerge.seo.description'),
    ogImage: ogImageUrl,
    ogImageAlt: () => t('codemerge.seo.ogAlt'),
    twitterTitle: () => t('codemerge.seo.title'),
    twitterDescription: () => t('codemerge.seo.description'),
    twitterImage: ogImageUrl,
    twitterImageAlt: () => t('codemerge.seo.ogAlt')
})

useSchemaOrg([
    defineSoftwareApp({
        '@type': 'WebApplication',
        name: `CodeMerge - ${site.name}`,
        description: () => t('codemerge.seo.description'),
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: () => locale.value,
        offers: {
            price: 0,
            priceCurrency: 'USD'
        }
    })
])

const {
    files,
    copied,
    isLoading,
    searchQuery,
    removeClass,
    removeComments,
    filteredFiles,
    selectedCount,
    handleFileUpload,
    removeFile,
    moveUp,
    moveDown,
    clearAll,
    toggleSelectAll,
    deselectFolder,
    copyOutput,
    downloadTxt
} = useCodeMerge()

const uploadZones = computed(() => [
    {
        key: 'files',
        icon: 'material-symbols-light:draft-outline-rounded',
        title: t('codemerge.selectFilesTitle'),
        desc: t('codemerge.selectFilesDesc'),
        accept: '.ts,.js,.vue,.json,.css,.html,.md',
        isDirectory: false
    },
    {
        key: 'folder',
        icon: 'material-symbols-light:folder-open-outline-rounded',
        title: t('codemerge.selectFolderTitle'),
        desc: t('codemerge.selectFolderDesc'),
        accept: undefined,
        isDirectory: true
    }
])

const bulkActions = computed(() => [
    { label: t('codemerge.selectAll'), action: () => toggleSelectAll(true), danger: false },
    { label: t('codemerge.deselectAll'), action: () => toggleSelectAll(false), danger: false },
    { label: t('codemerge.clearAll'), action: clearAll, danger: true }
])

const formatOptions = computed(() => [
    { model: removeClass, label: t('codemerge.removeClass') },
    { model: removeComments, label: t('codemerge.removeComments') }
])
</script>

<template>
    <main class="w-full mx-auto max-w-7xl px-6 py-16 lg:py-24 flex flex-col gap-4 lg:gap-8">
        <header class="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-app-text">
                    {{ $t('codemerge.title') }}
                </h1>
                <p class="text-sm text-app-text-secondary mt-1">
                    {{ $t('codemerge.subtitle') }}
                </p>
            </div>

            <div v-if="files.length > 0" class="flex flex-wrap items-center gap-2">
                <button v-for="btn in bulkActions" :key="btn.label" type="button" @click="btn.action" :class="[
                    'h-8 px-2.5 rounded-lg bg-app-bg hover:bg-app-card font-medium text-xs border border-app-border transition-colors cursor-pointer',
                    btn.danger ? 'text-rose-500 hover:border-rose-500/40' : 'text-app-text'
                ]">
                    {{ btn.label }}
                </button>
            </div>
        </header>

        <div class="bg-app-card border border-app-border rounded-xl p-5">
            <div v-if="isLoading"
                class="flex flex-col items-center justify-center p-8 border-2 border-dashed border-codemerge-brand/40 rounded-xl bg-app-bg/80">
                <div class="h-8 w-8 rounded-full border-2 border-codemerge-brand/20 border-t-codemerge-brand animate-spin mb-3" />
                <span class="text-sm font-semibold text-app-text">
                    {{ $t('codemerge.loading') }}
                </span>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label v-for="zone in uploadZones" :key="zone.key"
                    class="flex flex-col items-center justify-center p-8 border-2 border-dashed border-app-border hover:border-codemerge-brand rounded-xl bg-app-bg/50 hover:bg-app-bg/80 transition-colors cursor-pointer group">
                    <Icon :name="zone.icon"
                        class="text-4xl text-app-text-secondary group-hover:text-codemerge-brand-hover transition-colors mb-2" />
                    <span
                        class="text-sm font-semibold text-app-text group-hover:text-codemerge-brand-hover transition-colors">
                        {{ zone.title }}
                    </span>
                    <span class="text-xs text-app-text-secondary mt-1 text-center">
                        {{ zone.desc }}
                    </span>
                    <input type="file" multiple :accept="zone.accept" :webkitdirectory="zone.isDirectory || undefined"
                        :directory="zone.isDirectory || undefined" @change="handleFileUpload" class="hidden" />
                </label>
            </div>
        </div>

        <section v-if="files.length > 0" class="rounded-xl border border-app-border bg-app-card overflow-hidden">
            <div
                class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 border-b border-app-border bg-app-bg/40">
                <h2 class="text-xs font-semibold uppercase tracking-wider text-app-text-secondary">
                    {{ $t('codemerge.mappedFiles') }}
                    ({{ $t('codemerge.selectedSummary', { selected: selectedCount, total: files.length }) }})
                </h2>

                <input type="text" v-model="searchQuery" :placeholder="$t('codemerge.searchPlaceholder')"
                    class="w-full sm:w-64 bg-app-bg border border-app-border rounded-lg px-3 py-1.5 text-xs text-app-text focus:outline-none focus:border-codemerge-brand transition-colors" />
            </div>

            <div class="divide-y divide-app-border max-h-[60vh] overflow-y-auto">
                <div v-for="(item, index) in filteredFiles" :key="item.id"
                    class="px-4 py-2.5 flex items-center gap-3 hover:bg-app-bg/50 transition-colors"
                    :class="{ 'opacity-50': !item.selected }">
                    <input type="checkbox" v-model="item.selected"
                        class="w-4 h-4 rounded border-app-border bg-app-bg accent-codemerge-brand cursor-pointer shrink-0" />

                    <span class="text-xs font-mono text-app-text-secondary w-6 text-right select-none shrink-0">
                        {{ index + 1 }}
                    </span>

                    <input type="text" v-model="item.customPath" :placeholder="$t('codemerge.pathPlaceholder')"
                        class="flex-1 min-w-0 bg-app-bg border border-app-border rounded-lg px-3 py-1.5 text-xs text-app-text font-mono focus:outline-none focus:border-codemerge-brand transition-colors" />

                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" @click="deselectFolder(item.customPath)"
                            :title="$t('codemerge.deselectFolderTitle')"
                            class="hidden sm:inline-flex h-7 px-2 items-center bg-app-bg hover:bg-app-card border border-app-border text-app-text-secondary hover:text-app-text rounded-md text-[11px] transition-colors cursor-pointer">
                            {{ $t('codemerge.deselectFolder') }}
                        </button>

                        <button type="button" @click="moveUp(item.id)"
                            :disabled="Boolean(searchQuery.trim()) || index === 0"
                            :aria-label="$t('codemerge.moveUp')"
                            class="h-7 w-7 inline-flex items-center justify-center text-app-text-secondary hover:text-app-text disabled:opacity-30 disabled:cursor-not-allowed rounded-md hover:bg-app-bg transition-colors cursor-pointer">
                            <Icon name="material-symbols-light:keyboard-arrow-up-rounded" class="text-lg" />
                        </button>

                        <button type="button" @click="moveDown(item.id)"
                            :disabled="Boolean(searchQuery.trim()) || index === filteredFiles.length - 1"
                            :aria-label="$t('codemerge.moveDown')"
                            class="h-7 w-7 inline-flex items-center justify-center text-app-text-secondary hover:text-app-text disabled:opacity-30 disabled:cursor-not-allowed rounded-md hover:bg-app-bg transition-colors cursor-pointer">
                            <Icon name="material-symbols-light:keyboard-arrow-down-rounded" class="text-lg" />
                        </button>

                        <button type="button" @click="removeFile(item.id)" :aria-label="$t('codemerge.removeFile')"
                            class="h-7 w-7 inline-flex items-center justify-center text-rose-500 hover:bg-rose-500/10 rounded-md transition-colors cursor-pointer">
                            <Icon name="material-symbols-light:close-rounded" class="text-base" />
                        </button>
                    </div>
                </div>
            </div>

            <div
                class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-4 py-3.5 border-t border-app-border bg-app-bg/40">
                <div class="flex flex-wrap items-center gap-4">
                    <label v-for="opt in formatOptions" :key="opt.label"
                        class="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox" v-model="opt.model.value"
                            class="w-4 h-4 rounded border-app-border bg-app-bg accent-codemerge-brand cursor-pointer" />
                        <span class="text-xs text-app-text-secondary">{{ opt.label }}</span>
                    </label>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                    <button type="button" @click="copyOutput" :disabled="selectedCount === 0"
                        class="h-9 px-3 rounded-lg bg-app-bg hover:bg-app-card disabled:opacity-40 disabled:cursor-not-allowed font-medium text-xs text-app-text border border-app-border transition-all cursor-pointer flex items-center gap-1.5">
                        <Icon
                            :name="copied ? 'material-symbols-light:check-rounded' : 'material-symbols-light:content-copy-outline-rounded'"
                            class="text-lg" />
                        {{ copied ? $t('codemerge.copied') : $t('codemerge.copy') }}
                    </button>

                    <button type="button" @click="downloadTxt" :disabled="selectedCount === 0"
                        class="h-9 px-3.5 rounded-lg bg-codemerge-brand hover:bg-codemerge-brand-hover disabled:opacity-40 disabled:cursor-not-allowed font-medium text-xs text-white transition-all cursor-pointer flex items-center gap-1.5">
                        <Icon name="material-symbols-light:download-rounded" class="text-lg" />
                        {{ $t('codemerge.download') }}
                    </button>
                </div>
            </div>
        </section>

        <div v-else class="text-center py-12 border border-app-border rounded-xl bg-app-card/40">
            <p class="text-xs text-app-text-secondary">
                {{ $t('codemerge.emptyState') }}
            </p>
        </div>
    </main>
</template>