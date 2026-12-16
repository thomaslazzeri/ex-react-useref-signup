/* // Milestone 1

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

export default App; */

// Milestone 2

/* import "./App.css";
import { useState } from "react";

const initialForm = {
  name: "",
  username: "",
  password: "",
  specialization: "",
  experience: "",
  description: "",
};

const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";

const isUsernameValid = (username) => {
  const lungoOk = username.length >= 6;
  const caratteriOk = username.toLowerCase().split("").every((char) => letters.includes(char) || numbers.includes(char));
  return lungoOk && caratteriOk;
};

const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

const isPasswordValid = (password) => {
  const chars = password.split("");
  const pswLungaOk = password.length >= 8;
  const hasLetter = chars.some((c) => letters.includes(c.toLowerCase()));
  const hasNumber = chars.some((c) => numbers.includes(c));
  const hasSymbol = chars.some((c) => symbols.includes(c));
  return pswLungaOk && hasLetter && hasNumber && hasSymbol;
};

const isDescriptionValid = (description) => {
  const trimmedLength = description.trim().length;
  return trimmedLength >= 100 && trimmedLength <= 1000;
}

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

    if (!isUsernameValid(username)) {
      setError("Lo username deve avere almeno 6 caratteri alfanumerici.");
      return;
    }

    if (!isPasswordValid(password)) {
      setError("La password deve avere almeno 8 caratteri , 1 lettera, 1 numero e 1 simbolo.")
      return;
    }

    if (!(Number(experience) > 0)) {
      setError("Gli anni di esperienza devono essere un numero positivo.");
      return;
    }

    if (!isDescriptionValid(description)) {
      setError("La descrizione deve contenere tra 100 e 1000 caratteri (senza spazi iniziali e finali).")
      return;
    }


    setError("");
    console.log("Dati del form:", {
      ...formData,
      experience: Number(experience),
    });
  };

  const usernameValid = isUsernameValid(formData.username);
  const passwordValid = isPasswordValid(formData.password);
  const descriptionValid = isDescriptionValid(formData.description);
  const trimmedDescriptionLength = formData.description.trim().length;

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
          {formData.username && (
            <p style={{ color: usernameValid ? "green" : "red" }}>
              {usernameValid
                ? "Username valido"
                : "Almeno 6 caratteri, solo lettere e numeri"}
            </p>
          )}
        </section>
        <section className="password">
          <h3>Password</h3>
          <input type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
          />
          {formData.password && (
            <p style={{ color: passwordValid ? "green" : "red" }}>
              {passwordValid
                ? "Password valida"
                : "Almeno 8 caratteri, 1 lettera, 1 numero e 1 simbolo"}
            </p>
          )}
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
          {formData.description && (
            <p style={{color: descriptionValid ? "green" : "red"}}>
              {descriptionValid
              ? `Descrizione valida (${trimmedDescriptionLength}/1000 caratteri)`
            : `Deve contenere tra 100 e 1000 caratteri senza spazi iniziali/finali (attuali: ${trimmedDescriptionLength})`}
            </p>
          )}
        </section>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button className="registrazione" type="submit">Registrati</button>
      </form>
    </div>
  );
};

export default App; */

// Milestone 3

import "./App.css";
import { useState, useRef } from "react";

const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";

const isUsernameValid = (username) => {
  const lungoOk = username.length >= 6;
  const caratteriOk = username.toLowerCase().split("").every((char) => letters.includes(char) || numbers.includes(char));
  return lungoOk && caratteriOk;
};

const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

const isPasswordValid = (password) => {
  const chars = password.split("");
  const pswLungaOk = password.length >= 8;
  const hasLetter = chars.some((c) => letters.includes(c.toLowerCase()));
  const hasNumber = chars.some((c) => numbers.includes(c));
  const hasSymbol = chars.some((c) => symbols.includes(c));
  return pswLungaOk && hasLetter && hasNumber && hasSymbol;
};

const isDescriptionValid = (description) => {
  const trimmedLength = description.trim().length;
  return trimmedLength >= 100 && trimmedLength <= 1000;
}

const App = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState("");

  const nameRef = useRef(null);
  const specializationRef = useRef(null);
  const experienceRef = useRef(null);

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current ? nameRef.current.value : "";
    const specialization = specializationRef.current
      ? specializationRef.current.value
      : "";
    const experience = experienceRef.current
      ? experienceRef.current.value
      : "";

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

    if (!isUsernameValid(username)) {
      setError("Lo username deve avere almeno 6 caratteri alfanumerici.");
      return;
    }

    if (!isPasswordValid(password)) {
      setError("La password deve avere almeno 8 caratteri , 1 lettera, 1 numero e 1 simbolo.")
      return;
    }

    if (!(Number(experience) > 0)) {
      setError("Gli anni di esperienza devono essere un numero positivo.");
      return;
    }

    if (!isDescriptionValid(description)) {
      setError("La descrizione deve contenere tra 100 e 1000 caratteri (senza spazi iniziali e finali).")
      return;
    }


    setError("");
    console.log("Dati del form:", {
      name: name.trim(),
      username,
      password,
      specialization,
      experience: Number(experience),
      description,
    });
  };

  const usernameValid = isUsernameValid(username);
  const passwordValid = isPasswordValid(password);
  const descriptionValid = isDescriptionValid(description);
  const trimmedDescriptionLength = description.trim().length;

  return (
    <div>
      <h1>Registrazione per sviluppatori web</h1>
      <form onSubmit={handleSubmit}>
        <section className="name">
          <h3>Nome</h3>
          <input type="text"
            name="name"
            ref={nameRef}
            placeholder="Nome"
          />
        </section>
        <section className="username">
          <h3>Username</h3>
          <input type="text"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
          />
          {username && (
            <p style={{ color: usernameValid ? "green" : "red" }}>
              {usernameValid
                ? "Username valido"
                : "Almeno 6 caratteri, solo lettere e numeri"}
            </p>
          )}
        </section>
        <section className="password">
          <h3>Password</h3>
          <input type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          {password && (
            <p style={{ color: passwordValid ? "green" : "red" }}>
              {passwordValid
                ? "Password valida"
                : "Almeno 8 caratteri, 1 lettera, 1 numero e 1 simbolo"}
            </p>
          )}
        </section>
        <section className="specialization">
          <h3>Specializzazione</h3>
          <select
            name="specialization"
            ref={specializationRef}
            defaultValue=""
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
            ref={experienceRef}
            placeholder="Esperienza"
          />
        </section>
        <section className="description">
          <h3>Descrizione dello sviluppatore</h3>
          <textarea
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {description && (
            <p style={{ color: descriptionValid ? "green" : "red" }}>
              {descriptionValid
                ? `Descrizione valida (${trimmedDescriptionLength}/1000 caratteri)`
                : `Deve contenere tra 100 e 1000 caratteri senza spazi iniziali/finali (attuali: ${trimmedDescriptionLength})`}
            </p>
          )}
        </section>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button className="registrazione" type="submit">Registrati</button>
      </form>
    </div>
  );
};

export default App;