import { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/contacts";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios.post(API, form);
    window.location.reload();
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} required />
      <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} />
      <input placeholder="Phone" onChange={e => setForm({...form, phone:e.target.value})} />
      <button>Add Contact</button>
    </form>
  );
}
