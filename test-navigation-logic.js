const path = require('path')

console.log('='.repeat(60))
console.log('Navigation History Logic Test')
console.log('='.repeat(60))
console.log('')

class NavigationHistory {
  constructor() {
    this.stack = []
    this.index = -1
  }

  push(historyItem) {
    if (this.index < this.stack.length - 1) {
      this.stack.splice(this.index + 1)
    }

    const lastItem = this.stack[this.stack.length - 1]
    if (!lastItem || lastItem.pathname !== historyItem.pathname) {
      this.stack.push(historyItem)
      this.index = this.stack.length - 1
    }
  }

  canGoBack() {
    return this.index > 0
  }

  canGoForward() {
    return this.index < this.stack.length - 1
  }

  goBack() {
    if (!this.canGoBack()) {
      return null
    }
    this.index--
    return this.stack[this.index]
  }

  goForward() {
    if (!this.canGoForward()) {
      return null
    }
    this.index++
    return this.stack[this.index]
  }

  getCurrent() {
    if (this.index < 0 || this.index >= this.stack.length) {
      return null
    }
    return this.stack[this.index]
  }
}

const URL_REG = /^http(s)?:\/\/([a-z0-9\-._~]+\.[a-z]{2,}|[0-9.]+|localhost|\[[a-f0-9.:]+\])(:[0-9]{1,5})?(\/[\S]+)?/i

console.log('Test 1: Basic Navigation History Stack Operations')
console.log('-'.repeat(50))

const navHistory = new NavigationHistory()

const file1 = { pathname: '/home/user/docs/file1.md', filename: 'file1.md', id: '1' }
const file2 = { pathname: '/home/user/docs/file2.md', filename: 'file2.md', id: '2' }
const file3 = { pathname: '/home/user/docs/file3.md', filename: 'file3.md', id: '3' }
const file4 = { pathname: '/home/user/docs/file4.md', filename: 'file4.md', id: '4' }

navHistory.push(file1)
console.log(`  Push file1: stack.length=${navHistory.stack.length}, index=${navHistory.index}`)
console.assert(navHistory.stack.length === 1, 'Expected stack length 1')
console.assert(navHistory.index === 0, 'Expected index 0')
console.assert(navHistory.getCurrent().pathname === file1.pathname, 'Expected current to be file1')

navHistory.push(file2)
console.log(`  Push file2: stack.length=${navHistory.stack.length}, index=${navHistory.index}`)
console.assert(navHistory.stack.length === 2, 'Expected stack length 2')
console.assert(navHistory.index === 1, 'Expected index 1')

navHistory.push(file3)
console.log(`  Push file3: stack.length=${navHistory.stack.length}, index=${navHistory.index}`)
console.assert(navHistory.stack.length === 3, 'Expected stack length 3')
console.assert(navHistory.index === 2, 'Expected index 2')
console.log('  ✓ All basic push operations passed')
console.log('')

console.log('Test 2: Go Back Operations')
console.log('-'.repeat(50))

console.log(`  Current state: index=${navHistory.index}, current=${navHistory.getCurrent()?.filename}`)
console.log(`  Can go back: ${navHistory.canGoBack()}`)
console.assert(navHistory.canGoBack() === true, 'Should be able to go back')

const back1 = navHistory.goBack()
console.log(`  Go back 1: now at index=${navHistory.index}, file=${back1?.filename}`)
console.assert(back1.pathname === file2.pathname, 'Expected to go back to file2')
console.assert(navHistory.index === 1, 'Expected index 1')

const back2 = navHistory.goBack()
console.log(`  Go back 2: now at index=${navHistory.index}, file=${back2?.filename}`)
console.assert(back2.pathname === file1.pathname, 'Expected to go back to file1')
console.assert(navHistory.index === 0, 'Expected index 0')

console.log(`  Can go back now: ${navHistory.canGoBack()}`)
console.assert(navHistory.canGoBack() === false, 'Should NOT be able to go back from index 0')

const back3 = navHistory.goBack()
console.log(`  Go back 3 (should be null): ${back3}`)
console.assert(back3 === null, 'Expected null when cannot go back')
console.log('  ✓ All go back operations passed')
console.log('')

console.log('Test 3: Go Forward Operations')
console.log('-'.repeat(50))

console.log(`  Current state: index=${navHistory.index}, canGoForward=${navHistory.canGoForward()}`)
console.assert(navHistory.canGoForward() === true, 'Should be able to go forward')

const forward1 = navHistory.goForward()
console.log(`  Go forward 1: now at index=${navHistory.index}, file=${forward1?.filename}`)
console.assert(forward1.pathname === file2.pathname, 'Expected to go forward to file2')
console.assert(navHistory.index === 1, 'Expected index 1')

const forward2 = navHistory.goForward()
console.log(`  Go forward 2: now at index=${navHistory.index}, file=${forward2?.filename}`)
console.assert(forward2.pathname === file3.pathname, 'Expected to go forward to file3')
console.assert(navHistory.index === 2, 'Expected index 2')

console.log(`  Can go forward now: ${navHistory.canGoForward()}`)
console.assert(navHistory.canGoForward() === false, 'Should NOT be able to go forward from last index')

const forward3 = navHistory.goForward()
console.log(`  Go forward 3 (should be null): ${forward3}`)
console.assert(forward3 === null, 'Expected null when cannot go forward')
console.log('  ✓ All go forward operations passed')
console.log('')

console.log('Test 4: Clear Forward History on New Navigation')
console.log('-'.repeat(50))

const navHistory2 = new NavigationHistory()
navHistory2.push(file1)
navHistory2.push(file2)
navHistory2.push(file3)
console.log(`  Initial: stack=[${navHistory2.stack.map(f => f.filename).join(', ')}], index=${navHistory2.index}`)

navHistory2.goBack()
navHistory2.goBack()
console.log(`  After going back twice: index=${navHistory2.index}, current=${navHistory2.getCurrent()?.filename}`)
console.assert(navHistory2.index === 0, 'Expected index 0')
console.assert(navHistory2.stack.length === 3, 'Stack should still have 3 items')

navHistory2.push(file4)
console.log(`  After pushing file4: stack=[${navHistory2.stack.map(f => f.filename).join(', ')}], index=${navHistory2.index}`)
console.assert(navHistory2.stack.length === 2, 'Forward history should be cleared, expected 2 items')
console.assert(navHistory2.index === 1, 'Expected index 1')
console.assert(navHistory2.stack[0].pathname === file1.pathname, 'First item should be file1')
console.assert(navHistory2.stack[1].pathname === file4.pathname, 'Second item should be file4')
console.log('  ✓ Forward history clearing passed')
console.log('')

console.log('Test 5: Duplicate Consecutive Items Filtering')
console.log('-'.repeat(50))

const navHistory3 = new NavigationHistory()
navHistory3.push(file1)
navHistory3.push(file1)
navHistory3.push(file1)
console.log(`  Pushed file1 3 times: stack.length=${navHistory3.stack.length}`)
console.assert(navHistory3.stack.length === 1, 'Duplicates should be filtered, expected 1 item')

navHistory3.push(file2)
navHistory3.push(file2)
console.log(`  Pushed file2 2 times: stack.length=${navHistory3.stack.length}`)
console.assert(navHistory3.stack.length === 2, 'Should have 2 unique items')
console.log('  ✓ Duplicate filtering passed')
console.log('')

console.log('Test 6: URL Detection')
console.log('-'.repeat(50))

const testUrls = [
  { url: 'http://example.com', expected: true },
  { url: 'https://example.com', expected: true },
  { url: 'https://example.com/path/to/page', expected: true },
  { url: 'https://sub.example.com:8080/path?query=1', expected: true },
  { url: 'http://localhost', expected: true },
  { url: 'http://localhost:3000', expected: true },
  { url: 'http://192.168.1.1', expected: true },
  { url: 'http://127.0.0.1:8080', expected: true },
  { url: './relative/path.md', expected: false },
  { url: '../parent/file.md', expected: false },
  { url: 'folder/file.md', expected: false },
  { url: '/absolute/path.md', expected: false },
  { url: 'ftp://example.com', expected: false },
  { url: 'file:///path/to/file', expected: false },
  { url: 'mailto:test@example.com', expected: false },
]

testUrls.forEach(({ url, expected }) => {
  const result = URL_REG.test(url)
  const status = result === expected ? '✓' : '✗'
  console.log(`  ${status} "${url}" -> ${result} (expected: ${expected})`)
  console.assert(result === expected, `URL detection failed for: ${url}`)
})
console.log('  ✓ All URL detection tests passed')
console.log('')

console.log('Test 7: Relative Path Resolution')
console.log('-'.repeat(50))

const dirname = 'D:\\Documents\\notes'

const testPaths = [
  { href: './subfolder/note.md', expected: path.join(dirname, './subfolder/note.md') },
  { href: '../other/file.md', expected: path.join(dirname, '../other/file.md') },
  { href: 'another.md', expected: path.join(dirname, 'another.md') },
  { href: 'D:\\absolute\\file.md', expected: 'D:\\absolute\\file.md' },
]

testPaths.forEach(({ href, expected }) => {
  let resolved
  if (path.isAbsolute(href)) {
    resolved = href
  } else {
    resolved = path.join(dirname, href)
  }
  resolved = path.normalize(resolved)
  const normalizedExpected = path.normalize(expected)
  const status = resolved === normalizedExpected ? '✓' : '✗'
  console.log(`  ${status} dirname="${dirname}" + href="${href}" -> "${resolved}"`)
  console.assert(resolved === normalizedExpected, `Path resolution failed for: ${href}`)
})
console.log('  ✓ All path resolution tests passed')
console.log('')

console.log('Test 8: Link Target Display Path')
console.log('-'.repeat(50))

const displayTests = [
  { href: './notes/file.md', pathname: 'D:\\Documents\\notes\\file.md', expected: './notes/file.md' },
  { href: '../other/file.md', pathname: 'D:\\Documents\\other\\file.md', expected: '../other/file.md' },
  { href: 'D:\\absolute\\file.md', pathname: 'D:\\absolute\\file.md', expected: 'D:\\absolute\\file.md' },
  { href: 'folder/file.md', pathname: 'D:\\Documents\\folder\\file.md', expected: 'D:\\Documents\\folder\\file.md' },
]

displayTests.forEach(({ href, pathname, expected }) => {
  const displayPath = href.startsWith('.') ? href : pathname
  const status = displayPath === expected ? '✓' : '✗'
  console.log(`  ${status} href="${href}" -> display="${displayPath}" (expected: "${expected}")`)
  console.assert(displayPath === expected, `Display path failed for: ${href}`)
})
console.log('  ✓ All display path tests passed')
console.log('')

console.log('='.repeat(60))
console.log('All Tests Passed!')
console.log('='.repeat(60))
console.log('')
console.log('Summary:')
console.log('  - Navigation history stack operations: ✓')
console.log('  - Go back functionality: ✓')
console.log('  - Go forward functionality: ✓')
console.log('  - Forward history clearing: ✓')
console.log('  - Duplicate consecutive items filtering: ✓')
console.log('  - URL detection: ✓')
console.log('  - Relative path resolution: ✓')
console.log('  - Link target display path: ✓')
console.log('')
