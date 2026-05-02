import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

 const handleSubmit = async (e) => {
  e.preventDefault();

  await fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(form)
  });

  alert("Message sent successfully ✅");
};

  return (
    <div>
      <h1>Contact Me</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ width: "80%", padding: "10px" }}
          /><br/><br/>

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ width: "80%", padding: "10px" }}
          /><br/><br/>

          <textarea
            placeholder="Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            style={{ width: "80%", padding: "10px" }}
          ></textarea><br/><br/>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;