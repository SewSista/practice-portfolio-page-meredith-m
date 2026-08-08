import { useState } from "react"
import'./App.css'
import './components/Button.jsx'

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
    });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log('Updating ${name}:', value);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.feedback) {
      alert("Please fill out all fields.");
      return;
    } else {
      setFormData({name: "", email: "", feedback: ""});
      alert("Feedback submitted successfully!")
    };
  };

   return (
    <>
      <h1>Feedback Form</h1>
      <form onSubmit={handleSubmit}>
         <label>
              Name: 
              <input
                type="text"
                name="Full Name"
                id="name"
                value={formData.name}
                onChange={handleChange}
              />
          </label>
          <br />
          <label>
              Email: 
              <input
                type="email"
                name="Email"
                id="email"
                value={formData.email}
                onChange={handleChange}             
              />
          </label>
          <br />
          <label>
              Feedback: 
              <input
                type="textarea"
                name="Feedback"
                id="feedback"
                value={formData.feedback}
                onChange={handleChange}
              />
          </label>
      </form>
    </>
  )
}

export default App;
