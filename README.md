<!-- import { useState } from 'react'

function App() {
  const [feedback, setFeedback] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Feedback:", feedback)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Feedback Form</h1>

      <form onSubmit={handleSubmit}>
        <textarea 
          placeholder="Enter feedback"
          onChange={(e) => setFeedback(e.target.value)}
        /><br/><br/>

        <button type="submit">Send</button>
      </form>
    </div>
  )
}

export default App -->

<!-- 
import { useState } from 'react'

function App() {
  const [login, setLogin] = useState({
    username: "",
    password: ""
  })

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Login Data:", login)
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login Form</h1>

      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" onChange={handleChange} /><br/><br/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} /><br/><br/>

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default App -->


// import { useState } from 'react'

// function App() {
//   const [form, setForm] = useState({
//     name: "",
//     course: ""
//   })

//   const [users, setUsers] = useState([])

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()

//     console.log("Saved Data:", form)

//     // 🔥 Add to list
//     setUsers([...users, form])

//     // reset
//     setForm({ name: "", course: "" })
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Library Registration</h1>

//       <form onSubmit={handleSubmit}>
//         <input 
//           type="text" 
//           name="name" 
//           value={form.name}
//           placeholder="Name"
//           onChange={handleChange}
//         /><br/><br/>

//         <input 
//           type="text" 
//           name="course"
//           value={form.course}
//           placeholder="Course"
//           onChange={handleChange}
//         /><br/><br/>

//         <button type="submit">Add</button>
//       </form>

//       <h2>Registered Users</h2>

//       <ul>
//         {users.map((u, index) => (
//           <li key={index}>
//             {u.name} - {u.course}
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App
















// import { useState } from 'react'

// function App() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     course: ""
//   })

//   const [submitted, setSubmitted] = useState(false)

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()

//     // 🔥 Console me data print hoga
//     console.log("User Data:", form)

//     setSubmitted(true)
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>📚 Library Registration Form</h1>

//       {submitted ? (
//         <h2>✅ Registration Successful</h2>
//       ) : (
//         <form onSubmit={handleSubmit}>
//           <input type="text" name="name" placeholder="Name" onChange={handleChange} required /><br /><br />

//           <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br /><br />

//           <input type="text" name="phone" placeholder="Phone" onChange={handleChange} required /><br /><br />

//           <input type="text" name="course" placeholder="Course" onChange={handleChange} required /><br /><br />

//           <button type="submit">Register</button>
//         </form>
//       )}
//     </div>
//   )
// }

// export default App


/// libery app
