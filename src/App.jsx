// Milestone 1

import "./App.css";
import { useState } from "react";

const initialForm = {
  name: "",
  username: "",
  password: "",
  specialization: "",
  experience: "",
  description: "",
};

const App = () => {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, username, password, specialization, experience, description } = formData;

    if (
      !name.trim() ||
      !username.trim() ||
      !password.trim() ||
      !specialization ||
      !experience ||
      !description.trim()
    ) {
      setError("Compila tutti i campi.");
      return;
    }

    if (!(Number(experience) > 0)) {
      setError("Gli anni di esperienza devono essere un numero positivo.");
      return;
    }


    setError("");
    console.log("Dati del form:", {
      ...formData,
      experience: Number(experience),
    });
  };

  return (
    <div>
      <h1>Registrazione per sviluppatori web</h1>
      <form onSubmit={handleSubmit}>
        <section className="name">
          <h3>Nome</h3>
          <input type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nome"
          />
        </section>
        <section className="username">
          <h3>Username</h3>
          <input type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
          />
        </section>
        <section className="password">
          <h3>Password</h3>
          <input type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
          />
        </section>
        <section className="specialization">
          <h3>Specializzazione</h3>
          <select
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
          >
            <option value="">Scegli...</option>
            <option value="Full Stack">Full Stack</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
          </select>
        </section>
        <section className="experience">
          <h3>Anni di esperienza</h3>
          <input type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="Esperienza"
          />
        </section>
        <section className="description">
          <h3>Descrizione dello sviluppatore</h3>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </section>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button className="registrazione" type="submit">Registrati</button>
      </form>
    </div>
  )
}

export default App;