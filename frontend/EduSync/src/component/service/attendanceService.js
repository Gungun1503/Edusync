import axios from 'axios';

export const markAttendance = (email, classroom, status = "Present") =>
  axios.post(`http://localhost:9921/api/attendance/mark?email=${email}&classroom=${classroom}&status=${status}`);
