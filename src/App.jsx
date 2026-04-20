
import { useState } from 'react'

function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Student Data:", form)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} /><br/><br/>
        <input name="age" placeholder="Age" onChange={handleChange} /><br/><br/>
        <input name="course" placeholder="Course" onChange={handleChange} /><br/><br/>

        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App