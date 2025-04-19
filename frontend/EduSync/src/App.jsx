import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserList from './component/pages/UserList';
import QrGenerator from './component/pages/QrGenerator';
import MarkAttendance from './component/pages/MarkAttendance';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<UserList />} />
                <Route path="/users" element={<UserList />} />
                <Route path="/qr" element={<QrGenerator />} />
                <Route path="/mark" element={<MarkAttendance />} />
            </Routes>
        </Router>
    );
}

export default App;