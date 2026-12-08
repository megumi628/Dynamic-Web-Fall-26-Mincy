import {OTHER} from './categories'

export const validatePlace = ({title, choice, newName}, restaurants, ownId) => {
  const errors = {}
  const name = title.trim()

  if (!name) {
    errors.title = 'Give the place a name.'
  } else if (
    restaurants.some(
      (item) =>
        item.id !== ownId && item.title.trim().toLowerCase() === name.toLowerCase()
    )
  ) {
    errors.title = `"${name}" is already on your list.`
  }

  if (choice === OTHER && !newName.trim()) {
    errors.category = 'Type the new cuisine, or pick one from the list.'
  }

  return errors
}
