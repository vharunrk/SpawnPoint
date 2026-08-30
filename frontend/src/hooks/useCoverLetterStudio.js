import { useMemo, useState } from 'react'
import { createBlankLetter, initialCoverLetters } from '../utils/coverLetterData.js'

function touchLetter(letter, historyItem) {
  return {
    ...letter,
    updatedAt: new Date().toISOString(),
    history: historyItem ? [historyItem, ...letter.history].slice(0, 6) : letter.history,
  }
}

export function useCoverLetterStudio() {
  const [letters, setLetters] = useState(initialCoverLetters)
  const [selectedLetterId, setSelectedLetterId] = useState(initialCoverLetters[0].id)
  const [search, setSearch] = useState('')
  const [previewOnly, setPreviewOnly] = useState(false)
  const [autosaveStatus, setAutosaveStatus] = useState('Saved')

  const selectedLetter = letters.find((letter) => letter.id === selectedLetterId) || letters[0]

  const filteredLetters = useMemo(() => {
    const query = search.toLowerCase().trim()

    return letters
      .filter((letter) =>
        query
          ? `${letter.title} ${letter.company} ${letter.jobTitle}`.toLowerCase().includes(query)
          : true,
      )
      .sort((a, b) => {
        if (a.pinned !== b.pinned) {
          return a.pinned ? -1 : 1
        }

        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      })
  }, [letters, search])

  function updateSelectedLetter(updates, historyItem) {
    setAutosaveStatus('Saving...')
    setLetters((current) =>
      current.map((letter) =>
        letter.id === selectedLetterId
          ? touchLetter({ ...letter, ...updates }, historyItem)
          : letter,
      ),
    )
    window.setTimeout(() => setAutosaveStatus('Autosaved'), 350)
  }

  function createNewLetter() {
    const letter = createBlankLetter()
    setLetters((current) => [letter, ...current])
    setSelectedLetterId(letter.id)
    setAutosaveStatus('Draft created')
  }

  function duplicateLetter() {
    const duplicate = {
      ...selectedLetter,
      id: createBlankLetter().id,
      title: `${selectedLetter.title} Copy`,
      pinned: false,
      updatedAt: new Date().toISOString(),
      history: ['Duplicated from existing letter', ...selectedLetter.history].slice(0, 6),
    }

    setLetters((current) => [duplicate, ...current])
    setSelectedLetterId(duplicate.id)
    setAutosaveStatus('Duplicated')
  }

  function deleteLetter(letterId) {
    setLetters((current) => {
      if (current.length === 1) {
        const blankLetter = createBlankLetter()
        setSelectedLetterId(blankLetter.id)
        return [blankLetter]
      }

      const nextLetters = current.filter((letter) => letter.id !== letterId)

      if (letterId === selectedLetterId) {
        setSelectedLetterId(nextLetters[0]?.id || '')
      }

      return nextLetters
    })
  }

  function renameLetter(letterId, title) {
    setLetters((current) =>
      current.map((letter) =>
        letter.id === letterId ? touchLetter({ ...letter, title }, 'Renamed letter') : letter,
      ),
    )
  }

  function toggleFavorite(letterId) {
    setLetters((current) =>
      current.map((letter) =>
        letter.id === letterId
          ? touchLetter({ ...letter, favorite: !letter.favorite }, 'Updated favorite status')
          : letter,
      ),
    )
  }

  function togglePinned(letterId) {
    setLetters((current) =>
      current.map((letter) =>
        letter.id === letterId
          ? touchLetter({ ...letter, pinned: !letter.pinned }, 'Updated pinned status')
          : letter,
      ),
    )
  }

  return {
    autosaveStatus,
    createNewLetter,
    deleteLetter,
    duplicateLetter,
    filteredLetters,
    previewOnly,
    renameLetter,
    search,
    selectedLetter,
    selectedLetterId,
    setPreviewOnly,
    setSearch,
    setSelectedLetterId,
    toggleFavorite,
    togglePinned,
    updateSelectedLetter,
  }
}
