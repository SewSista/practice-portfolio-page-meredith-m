import { useState } from "react"
import'./App.css'
import Input from "./input/Input.jsx";
import Button from './input/Button.jsx'

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
    });

  const handleChange = (e) => {
    const { id, value } = e.target;
    console.log('Updating ${name}:', value);
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.feedback) {
      alert("Please fill out all fields.");
      return;
    } else {
      setFormData({name: "", email: "", feedback:""})
    }
  };

   return (
    <div className = "form">
      <h1>Feedback Form</h1>
      <form>
         <label>
              Name: 
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
              />
          </label>
          <br />
          <label>
              Email: 
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={handleChange}             
              />
          </label>
          <br />
          <label>
              Feedback: 
              <Input
                id="feedback"
                type="textarea"
                value={formData.feedback}
                onChange={handleChange}
              />
          </label>
          <br />
          <label>
            <Button
              id={`submit-event-${event.id}`}
              type="submit"
              label="Submit"
              classes="submit-feeback-button"
              handleClick={handleSubmit}
            />
            </label>
      </form>
      </div>
  )
}

export default App;
