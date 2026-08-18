const rootModules = import.meta.glob(
  [
    '../../README.md',
    '../../README_YOUR_EXCHANGE_SHELL.md',
    '../../FILE_STRUCTURE.md',
    '../../COMPLETION_REPORT.md',
    '../../PROJECT_OVERVIEW.md',
    '../../QUICK_START.md',
  ],
  { query: '?raw', import: 'default', eager: true }
)

const publicModules = import.meta.glob('../../public/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const titles = {
  'README.md': 'README',
  'README_YOUR_EXCHANGE_SHELL.md': 'Your Exchange Shell',
  'FILE_STRUCTURE.md': 'Структура файлов',
  'COMPLETION_REPORT.md': 'Отчёт о завершении',
  'PROJECT_OVERVIEW.md': 'Обзор проекта',
  'QUICK_START.md': 'Быстрый старт',
  'PHILOSOPHY.md': 'Философия',
  'SPHERE_INSTRUCTIONS.md': 'Инструкция: Сфера',
  'UI.md': 'UI',
  'way.md': 'Way — размышления о деньгах',
}

function toDocEntry(path, content) {
  const filename = path.split('/').pop()
  return {
    id: path.replace(/^\.\.\/\.\.\//, ''),
    filename,
    title: titles[filename] || filename.replace(/\.md$/, ''),
    content,
  }
}

export const docCategories = [
  {
    id: 'project',
    title: 'Документация проекта',
    docs: Object.entries(rootModules)
      .map(([path, content]) => toDocEntry(path, content))
      .sort((a, b) => a.title.localeCompare(b.title, 'ru')),
  },
  {
    id: 'public',
    title: 'Public',
    docs: Object.entries(publicModules)
      .map(([path, content]) => toDocEntry(path, content))
      .sort((a, b) => a.title.localeCompare(b.title, 'ru')),
  },
]

export const allDocs = docCategories.flatMap((category) =>
  category.docs.map((doc) => ({ ...doc, category: category.title }))
)
