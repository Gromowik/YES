import { useEffect, useMemo, useState } from 'react'
import { allDocs, docCategories } from '../docs/loadDocs'
import '../styles/Docs.css'

function Docs() {
  const [selectedId, setSelectedId] = useState(allDocs[0]?.id ?? '')
  const [search, setSearch] = useState('')
  const [markedReady, setMarkedReady] = useState(Boolean(window.marked))

  useEffect(() => {
    if (window.marked) {
      setMarkedReady(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/marked@15.0.7/marked.min.js'
    script.onload = () => setMarkedReady(true)
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  const selectedDoc = allDocs.find((doc) => doc.id === selectedId) ?? allDocs[0]

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return docCategories

    return docCategories
      .map((category) => ({
        ...category,
        docs: category.docs.filter(
          (doc) =>
            doc.title.toLowerCase().includes(query) ||
            doc.content.toLowerCase().includes(query)
        ),
      }))
      .filter((category) => category.docs.length > 0)
  }, [search])

  const renderedHtml = useMemo(() => {
    if (!selectedDoc || !markedReady || !window.marked) return ''
    return window.marked.parse(selectedDoc.content)
  }, [selectedDoc, markedReady])

  return (
    <div className="docs-page">
      <header className="docs-header">
        <h1>📚 Справочник</h1>
        <p>Вся документация проекта: README и файлы из public</p>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          <input
            type="search"
            className="docs-search"
            placeholder="Поиск по документам..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredCategories.map((category) => (
            <div key={category.id} className="docs-category">
              <h3>{category.title}</h3>
              <ul>
                {category.docs.map((doc) => (
                  <li key={doc.id}>
                    <button
                      type="button"
                      className={`docs-nav-btn ${selectedDoc?.id === doc.id ? 'active' : ''}`}
                      onClick={() => setSelectedId(doc.id)}
                    >
                      {doc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p className="docs-empty">Ничего не найдено</p>
          )}
        </aside>

        <article className="docs-content">
          {selectedDoc ? (
            <>
              <div className="docs-content-header">
                <h2>{selectedDoc.title}</h2>
                <span className="docs-filename">{selectedDoc.id}</span>
              </div>

              {!markedReady ? (
                <p className="docs-loading">Загрузка просмотрщика...</p>
              ) : (
                <div
                  className="markdown-body"
                  dangerouslySetInnerHTML={{ __html: renderedHtml }}
                />
              )}
            </>
          ) : (
            <p className="docs-empty">Документы не найдены</p>
          )}
        </article>
      </div>
    </div>
  )
}

export default Docs
