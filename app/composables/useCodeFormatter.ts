export interface CodeMergeFile {
    id: string
    name: string
    customPath: string
    content: string
    selected: boolean
}

export interface CodeFormatOptions {
    removeComments: boolean
    removeClass: boolean
}

export const useCodeFormatter = () => {
    const stripComments = (content: string) => {
        const cleaned = content.replace(
            /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(?<!:)\/\/.*$/gm,
            (match, str) => (str ? str : '')
        )
        return cleaned
            .replace(/[ \t]+$/gm, '')
            .replace(/\n{3,}/g, '\n\n')
    }

    const stripClasses = (content: string) => {
        return content.replace(/\s+:?class=(["'])(?:(?!\1)[\s\S])*?\1/g, '')
    }

    const formatMergedOutput = (files: CodeMergeFile[], options: CodeFormatOptions) => {
        return files
            .filter(file => file.selected)
            .map((file) => {
                let content = file.content

                if (options.removeComments) {
                    content = stripComments(content)
                }

                if (options.removeClass) {
                    content = stripClasses(content)
                }

                return (
                    `================================================================================\n` +
                    `FILE: ${file.customPath}\n` +
                    `================================================================================\n` +
                    `${content}\n\n`
                )
            })
            .join('')
    }

    return {
        formatMergedOutput
    }
}