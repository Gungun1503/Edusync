import React, { useState } from 'react';
import { generateQr } from '../service/qrService';

const QrGenerator = () => {
  const [email, setEmail] = useState('');
  const [classroom, setClassroom] = useState('');
  const [qrCodeBase64, setQrCodeBase64] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!email || !classroom) {
      alert("Fill both fields!");
      return;
    }

    try {
      const res = await generateQr(email, classroom);
      console.log("QR Code response:", res);

      if (res) {
        setQrCodeBase64(res.data);
        setError('');
      } else {
        setError("Invalid QR Code format received from the server.");
        setQrCodeBase64('');
      }
    } catch (err) {
      console.error("Error during QR generation:", err);
      setError("QR generation failed.");
      setQrCodeBase64('');
    }
  };

  return (
    <div className="card p-4 mt-4 shadow">
      <h3>Generate QR Code</h3>
      <input
        className="form-control my-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="form-control my-2"
        placeholder="Classroom"
        onChange={(e) => setClassroom(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleGenerate}>Generate</button>

      {error && <div className="mt-4 text-danger">{error}</div>}

       {qrCodeBase64 && (
        <div className="mt-4 text-center">
          <img
            src={qrCodeBase64}
            alt="QR Code"
            style={{ width: "200px" }}
          />
        </div>
     )}
    </div>
  );
};

export default QrGenerator;


