// App.jsx
import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    diners: "",
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (!formData.diners) newErrors.diners = "Number of diners is required";
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email format is invalid";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
    setErrors({});
  };

  return (
    <div className="App">
      <header>
        <h1>🍋 Little Lemon Restaurant</h1>
        <p>Reserve your table online with ease!</p>
      </header>

      <main>
        <form onSubmit={handleSubmit} aria-label="Table Booking Form">
          <div>
            <label htmlFor="date">Date:</label>
            <input
              type="date"
              name="date"
              id="date"
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && <p className="error">{errors.date}</p>}
          </div>

          <div>
            <label htmlFor="time">Time:</label>
            <input
              type="time"
              name="time"
              id="time"
              value={formData.time}
              onChange={handleChange}
            />
            {errors.time && <p className="error">{errors.time}</p>}
          </div>

          <div>
            <label htmlFor="diners">Number of Diners:</label>
            <input
              type="number"
              name="diners"
              id="diners"
              min="1"
              max="10"
              value={formData.diners}
              onChange={handleChange}
            />
            {errors.diners && <p className="error">{errors.diners}</p>}
          </div>

          <div>
            <label htmlFor="name">Full Name:</label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="example@domain.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <button type="submit">Reserve Table</button>
        </form>

        {submitted && (
          <div className="success">
            <h2>✅ Booking Confirmed!</h2>
            <p>Thank you {formData.name}, your table has been reserved.</p>
          </div>
        )}
      </main>

      <footer>
        <p>&copy; 2025 Little Lemon Restaurant</p>
      </footer>
    </div>
  );
}

export default App;
