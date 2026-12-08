export const OTHER = '__other__'

export const resolveCategory = (choice, newName, categories) => {
  if (choice !== OTHER) {
    return choice
  }
  const name = newName.trim()
  const existing = categories.find(
    (category) => category.toLowerCase() === name.toLowerCase()
  )
  return existing || name
}
