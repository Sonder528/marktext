import path from 'path'

describe('Link Navigation', () => {
  describe('URL Detection', () => {
    const URL_REG = /^http(s)?:\/\/([a-z0-9\-._~]+\.[a-z]{2,}|[0-9.]+|localhost|\[[a-f0-9.:]+\])(:[0-9]{1,5})?(\/[\S]+)?/i

    it('should detect http URLs', () => {
      expect(URL_REG.test('http://example.com')).to.equal(true)
      expect(URL_REG.test('http://example.com/path')).to.equal(true)
      expect(URL_REG.test('http://example.com:8080/path')).to.equal(true)
    })

    it('should detect https URLs', () => {
      expect(URL_REG.test('https://example.com')).to.equal(true)
      expect(URL_REG.test('https://example.com/path')).to.equal(true)
      expect(URL_REG.test('https://sub.example.com/path?query=1')).to.equal(true)
    })

    it('should detect localhost URLs', () => {
      expect(URL_REG.test('http://localhost')).to.equal(true)
      expect(URL_REG.test('http://localhost:3000/path')).to.equal(true)
    })

    it('should detect IP addresses', () => {
      expect(URL_REG.test('http://192.168.1.1')).to.equal(true)
      expect(URL_REG.test('http://127.0.0.1:8080')).to.equal(true)
    })

    it('should not detect relative paths as URLs', () => {
      expect(URL_REG.test('./relative/path.md')).to.equal(false)
      expect(URL_REG.test('../parent/file.md')).to.equal(false)
      expect(URL_REG.test('folder/file.md')).to.equal(false)
    })

    it('should not detect absolute paths as URLs', () => {
      expect(URL_REG.test('/absolute/path.md')).to.equal(false)
      expect(URL_REG.test('C:\\Windows\\path.md')).to.equal(false)
    })

    it('should not detect other protocols', () => {
      expect(URL_REG.test('ftp://example.com')).to.equal(false)
      expect(URL_REG.test('file:///path/to/file')).to.equal(false)
      expect(URL_REG.test('mailto:test@example.com')).to.equal(false)
    })
  })

  describe('Relative Path Resolution', () => {
    const dirname = '/home/user/documents'

    it('should resolve relative path starting with ./', () => {
      const href = './notes/file.md'
      const resolved = path.join(dirname, href)
      expect(resolved).to.equal('/home/user/documents/notes/file.md')
    })

    it('should resolve relative path starting with ../', () => {
      const href = '../other/file.md'
      const resolved = path.join(dirname, href)
      expect(resolved).to.equal('/home/user/other/file.md')
    })

    it('should resolve relative path without prefix', () => {
      const href = 'subfolder/file.md'
      const resolved = path.join(dirname, href)
      expect(resolved).to.equal('/home/user/documents/subfolder/file.md')
    })

    it('should keep absolute path unchanged', () => {
      const href = '/tmp/file.md'
      const isAbsolute = path.isAbsolute(href)
      expect(isAbsolute).to.equal(true)
    })

    it('should normalize paths', () => {
      const href = './notes/../file.md'
      const resolved = path.normalize(path.join(dirname, href))
      expect(resolved).to.equal('/home/user/documents/file.md')
    })
  })

  describe('Link Target Display', () => {
    it('should use relative path for display when it starts with .', () => {
      const href = './notes/file.md'
      const pathname = '/home/user/documents/notes/file.md'

      const displayPath = href.startsWith('.') ? href : pathname
      expect(displayPath).to.equal('./notes/file.md')
    })

    it('should use full path for display when it does not start with .', () => {
      const href = '/tmp/file.md'
      const pathname = '/tmp/file.md'

      const displayPath = href.startsWith('.') ? href : pathname
      expect(displayPath).to.equal('/tmp/file.md')
    })

    it('should use full path for display when href is absolute', () => {
      const href = '/home/user/other/file.md'
      const pathname = '/home/user/other/file.md'

      const displayPath = href.startsWith('.') ? href : pathname
      expect(displayPath).to.equal('/home/user/other/file.md')
    })
  })
})
