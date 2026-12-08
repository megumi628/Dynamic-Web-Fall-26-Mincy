const FieldError = (props) => {
  const {message} = props

  if (!message) {
    return null
  }

  return <p className="px-1 text-sm text-apple-red">{message}</p>
}

export default FieldError
