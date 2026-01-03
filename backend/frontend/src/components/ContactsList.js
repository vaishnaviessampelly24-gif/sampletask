import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/contacts";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    axios.get(API).then(res => setContacts(res.data));
  }, []);

  const deleteContact = async (id) => {
    await axios.delete(`${API}/${id}`);
    setContacts(contacts.filter(c => c._id !== id));
  };

  return (
    <ul>
      {contacts.map(c => (
        <li key={c._id}>
          <span>{c.name} | {c.email} | {c.phone}</span>
          <button onClick={() => deleteContact(c._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
