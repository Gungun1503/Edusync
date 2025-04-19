import axios from 'axios';

export const generateQr = (email, classroom) =>
  axios.get(`http://localhost:9921/api/qr/generate?email=${email}&classroom=${classroom}`);
