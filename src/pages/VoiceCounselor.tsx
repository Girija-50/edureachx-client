import { useState } from "react";
import axios from "axios";

export default function VoiceCounselor() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleCall = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5000/api/call",
        {
          name,
          phone
        }
      );

      alert("Call initiated");

      console.log(response.data);

    } catch (error) {

      console.error(error);

      alert("Call failed");
    }
  };

  return (
    <div>

      <h1>AI Voice Counselor</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <br />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
      />

      <br />

      <button onClick={handleCall}>
        Call Counselor
      </button>

    </div>
  );
}