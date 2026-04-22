describe('Navigation History', () => {
  describe('History Stack Operations', () => {
    let stack
    let index

    beforeEach(() => {
      stack = []
      index = -1
    })

    const pushHistory = (historyItem) => {
      if (index < stack.length - 1) {
        stack.splice(index + 1)
      }

      const lastItem = stack[stack.length - 1]
      if (!lastItem || lastItem.pathname !== historyItem.pathname) {
        stack.push(historyItem)
        index = stack.length - 1
      }
    }

    it('should push first item to empty stack', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      expect(stack.length).to.equal(1)
      expect(index).to.equal(0)
      expect(stack[0].pathname).to.equal('/path/to/file1.md')
    })

    it('should push multiple items to stack', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file2.md', filename: 'file2.md' })
      pushHistory({ pathname: '/path/to/file3.md', filename: 'file3.md' })

      expect(stack.length).to.equal(3)
      expect(index).to.equal(2)
    })

    it('should not push duplicate consecutive items', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })

      expect(stack.length).to.equal(1)
      expect(index).to.equal(0)
    })

    it('should clear forward history when pushing new item after going back', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file2.md', filename: 'file2.md' })
      pushHistory({ pathname: '/path/to/file3.md', filename: 'file3.md' })

      expect(stack.length).to.equal(3)
      expect(index).to.equal(2)

      index = 0

      pushHistory({ pathname: '/path/to/file4.md', filename: 'file4.md' })

      expect(stack.length).to.equal(2)
      expect(index).to.equal(1)
      expect(stack[0].pathname).to.equal('/path/to/file1.md')
      expect(stack[1].pathname).to.equal('/path/to/file4.md')
    })

    it('should go back to previous item', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file2.md', filename: 'file2.md' })
      pushHistory({ pathname: '/path/to/file3.md', filename: 'file3.md' })

      expect(index).to.equal(2)
      expect(stack[index].pathname).to.equal('/path/to/file3.md')

      index = 1
      expect(stack[index].pathname).to.equal('/path/to/file2.md')

      index = 0
      expect(stack[index].pathname).to.equal('/path/to/file1.md')
    })

    it('should not go back beyond first item', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file2.md', filename: 'file2.md' })

      index = 0
      expect(index).to.equal(0)

      if (index > 0) {
        index = index - 1
      }
      expect(index).to.equal(0)
    })

    it('should go forward to next item', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file2.md', filename: 'file2.md' })
      pushHistory({ pathname: '/path/to/file3.md', filename: 'file3.md' })

      index = 1
      expect(stack[index].pathname).to.equal('/path/to/file2.md')

      index = 2
      expect(stack[index].pathname).to.equal('/path/to/file3.md')
    })

    it('should not go forward beyond last item', () => {
      pushHistory({ pathname: '/path/to/file1.md', filename: 'file1.md' })
      pushHistory({ pathname: '/path/to/file2.md', filename: 'file2.md' })

      expect(index).to.equal(1)
      expect(stack.length).to.equal(2)

      if (index < stack.length - 1) {
        index = index + 1
      }
      expect(index).to.equal(1)
    })
  })
})
