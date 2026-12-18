function replaceOnce(source, marker, replacement) {
  if (source.split(marker).length !== 2) throw Error('Изменилась разметка Word Atlas: ' + marker)
  return source.replace(marker, replacement)
}

export function integrateAtlas(source) {
  const main = '<main className="main" id="main">'
  const link = `{route.page === "today" && (
    <div className="academic-entry">
      <a className="btn btn-ghost"
         href={import.meta.env.BASE_URL + "practice/?profile=" + encodeURIComponent(profiles.current) + "&theme=" + theme}>
        GRE General Test · Практика по 3 разделам
      </a>
    </div>
  )}`
  source = replaceOnce(source, main, main + link)
  source = replaceOnce(source, 'className="btn btn-ghost profile-select"', 'className="btn profile-select"')
  source = replaceOnce(source, '<kbd>⌘K</kbd>', `<kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"}</kbd><kbd>K</kbd>`)
  source = replaceOnce(source, 'aria-label="Найти слово"', 'aria-label="Найти слово" aria-keyshortcuts="Control+k Meta+k"')
  return replaceOnce(source,
    'href="#/about" aria-label="О проекте и исходном коде" title="О проекте и исходном коде"',
    'href="https://github.com/danlikendy/gre-learn-project" target="_blank" rel="noopener noreferrer" aria-label="Исходный код на GitHub" title="Исходный код на GitHub"')
}
