
function ContactFinder({ onChange }) {

  const handleChange = (event) => {
    const { value } = event.target;
    onChange(value);
  }

  return (
    <div className="form-floating mb-3">
      <input type="text" className="form-control" id="finder-name-input" onChange={handleChange} />
      <label htmlFor="finder-name-input">Find by name or last name...</label>
    </div>
  )
}

export default ContactFinder;