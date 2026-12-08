export const mapLink = (restaurant) => {
  return (
    restaurant.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      restaurant.title
    )}`
  )
}
