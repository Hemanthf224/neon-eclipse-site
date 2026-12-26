import { readFileSync, writeFileSync } from 'node:fs'
const read = (f) => readFileSync('dist/' + f, 'utf8')
const file = read('index.html')
  .replace(
    /<script [^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, f) =>
      '<script type="module">' +
      read(f).replaceAll('</script', '<\\/script') +
      '</script>',
  )
  .replace(
    /<link rel="stylesheet" [^>]*href="([^"]+)"[^>]*>/,
    (_, f) => '<style>' + read(f) + '</style>',
  )
writeFileSync('Neon Skyverse.html', file)

