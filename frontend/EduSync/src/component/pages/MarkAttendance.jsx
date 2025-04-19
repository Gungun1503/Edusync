import React, { useState } from 'react';
import { markAttendance } from '../service/attendanceService';

const MarkAttendance = () => {
  const [email, setEmail] = useState('');
  const [classroom, setClassroom] = useState('');
  const [message, setMessage] = useState('');

  const handleMark = async () => {
    try {
      const res = await markAttendance(email, classroom);
      setMessage(`✅ ${res.data.user.name} marked Present`);
    } catch {
      setMessage('❌ Error marking attendance');
    }
  };

  return (
    <div className="card p-4 mt-4 shadow">
      <h3>Mark Attendance</h3>
      <input className="form-control my-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input className="form-control my-2" placeholder="Classroom" onChange={(e) => setClassroom(e.target.value)} />
      <button className="btn btn-success" onClick={handleMark}>Mark</button>
      {message && <div className="alert alert-info mt-3">{message}</div>}
    </div>
  );
};

export default MarkAttendance;
