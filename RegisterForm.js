import React, { useState } from 'react';
import axios from 'axios';

function RegisterForm() {
  const [fullname, setFullname] = useState('');
  const [age, setAge] = useState('');
  const [isMarried, setIsMarried] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userData = { fullname, age: Number(age), isMarried };

    try {
      const res = await axios.post('http://localhost:3000/auth', userData);

      // LocalStorage ga yozamiz
      localStorage.setItem('user', JSON.stringify(res.data.user));

      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert('Xatolik yuz berdi!');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ismingiz"
        value={fullname}
        onChange={(e) => setFullname(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Yoshingiz"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        required
      />
      <label>
        Uylanganmisiz?
        <input
          type="checkbox"
          checked={isMarried}
          onChange={(e) => setIsMarried(e.target.checked)}
        />
      </label>
      <button type="submit">Kirish / Ro‘yxatdan o‘tish</button>
    </form>
  );
}

export default RegisterForm;
