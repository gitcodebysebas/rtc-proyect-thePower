function FormField({ label, error, ...inputProps }) {
  return (
    <label className='field'>
      {label}
      <input {...inputProps} />
      {error && <span className='error'>{error.message}</span>}
    </label>
  )
}

export default FormField
