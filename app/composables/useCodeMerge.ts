const ALLOWED_EXTENSIONS = ['.ts', '.js', '.vue', '.json', '.css', '.html', '.md']
const IGNORED_FOLDERS = ['.output', '.data', '.nuxt', '.nitro', '.cache', 'dist', 'node_modules', '.git']

export const useCodeMerge = () => {
    const { t } = useI18n()
    const { formatMergedOutput } = useCodeFormatter()

    const files = ref<CodeMergeFile[]>([])
    const copied = ref(false)
    const isLoading = ref(false)
    const searchQuery = ref('')
    const removeClass = ref(false)
    const removeComments = ref(false)

    const handleFileUpload = async (event: Event) => {
        const target = event.target as HTMLInputElement
        const rawFiles = Array.from(target.files || [])
        if (!rawFiles.length) return

        isLoading.value = true

        for (const file of rawFiles) {
            const hasValidExt = ALLOWED_EXTENSIONS.some(ext => file.name.toLowerCase().endsWith(ext))
            if (!hasValidExt) continue

            const rawPath = file.webkitRelativePath || file.name
            const pathSegments = rawPath.split('/')
            const isIgnored = pathSegments.some(segment => IGNORED_FOLDERS.includes(segment))
            if (isIgnored) continue

            const relativePath = rawPath.replace(/\//g, '\\')
            const content = await file.text()

            files.value.push({
                id: crypto.randomUUID(),
                name: file.name,
                customPath: relativePath,
                content,
                selected: true
            })
        }

        isLoading.value = false
        target.value = ''
    }

    const removeFile = (id: string) => {
        files.value = files.value.filter(file => file.id !== id)
    }

    const moveUp = (id: string) => {
        const index = files.value.findIndex(file => file.id === id)
        if (index > 0) {
            const current = files.value[index]
            const previous = files.value[index - 1]
            if (current && previous) {
                files.value[index] = previous
                files.value[index - 1] = current
            }
        }
    }

    const moveDown = (id: string) => {
        const index = files.value.findIndex(file => file.id === id)
        if (index !== -1 && index < files.value.length - 1) {
            const current = files.value[index]
            const next = files.value[index + 1]
            if (current && next) {
                files.value[index] = next
                files.value[index + 1] = current
            }
        }
    }

    const clearAll = () => {
        files.value = []
        searchQuery.value = ''
    }

    const toggleSelectAll = (status: boolean) => {
        files.value.forEach((file) => {
            file.selected = status
        })
    }

    const deselectFolder = (filePath: string) => {
        const lastSlashIndex = filePath.lastIndexOf('\\')
        if (lastSlashIndex === -1) return

        const folderPath = filePath.substring(0, lastSlashIndex)
        if (!folderPath) return

        files.value.forEach((file) => {
            if (file.customPath.startsWith(`${folderPath}\\`) || file.customPath === folderPath) {
                file.selected = false
            }
        })
    }

    const filteredFiles = computed(() => {
        if (!searchQuery.value.trim()) return files.value
        const query = searchQuery.value.toLowerCase()
        return files.value.filter(file => file.customPath.toLowerCase().includes(query))
    })

    const selectedCount = computed(() => {
        return files.value.filter(file => file.selected).length
    })

    const buildOutput = () => {
        return formatMergedOutput(files.value, {
            removeComments: removeComments.value,
            removeClass: removeClass.value
        })
    }

    const copyOutput = async () => {
        if (selectedCount.value === 0) return
        const text = buildOutput()
        await navigator.clipboard.writeText(text)
        copied.value = true
        setTimeout(() => {
            copied.value = false
        }, 2000)
    }

    const downloadTxt = () => {
        if (selectedCount.value === 0) return
        const text = buildOutput()
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = t('codemerge.download_filename')
        link.click()
        URL.revokeObjectURL(url)
    }

    return {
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
    }
}