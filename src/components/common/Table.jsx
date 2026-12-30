import { Children, cloneElement, useId, useMemo, useState } from 'react'

function getText(node) {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getText).join(' ')
  return getText(node.props?.children)
}

function filterBody(node, query) {
  if (!node || typeof node !== 'object' || !node.props?.children) return node
  if (node.type !== 'tbody') return node
  const rows = (Array.isArray(node.props.children) ? node.props.children : [node.props.children])
    .filter((row) => !query || getText(row).toLocaleLowerCase().includes(query))
  return cloneElement(node, {}, rows.length ? rows : (
    <tr><td className="table-empty" colSpan="100">No matching records</td></tr>
  ))
}

export default function Table({ children, searchable = true, label = 'Search records' }) {
  const [search, setSearch] = useState('')
  const searchId = `table-search-${useId().replace(/:/g, '')}`
  const query = search.trim().toLocaleLowerCase()
  const filteredChildren = useMemo(() => {
    const nodes = Children.toArray(children)
    return nodes.map((child, index) => {
      const filtered = filterBody(child, query)
      return filtered?.type ? cloneElement(filtered, { key: filtered.key ?? `table-child-${index}` }) : filtered
    })
  }, [children, query])

  return (
    <>
      {searchable && (
        <div className="table-search">
          <label className="sr-only" htmlFor={searchId}>{label}</label>
          <input
            id={searchId}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={`${label}...`}
          />
          {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search">Clear</button>}
        </div>
      )}
      <table className="table">{filteredChildren}</table>
    </>
  )
}
