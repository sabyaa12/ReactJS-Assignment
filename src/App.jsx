import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login      from './pages/Login';
import List       from './pages/List';
import Details    from './pages/Details';
import PhotoResult from './pages/PhotoResult';
import Chart      from './pages/Chart';
import Map        from './pages/Map';

function App() {
  // simple auth flag, gets set to true after login
  const [isAuth, setIsAuth] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* redirect to list if already logged in */}
        <Route path="/login"       element={!isAuth ? <Login setIsAuth={setIsAuth} /> : <Navigate to="/list" replace />} />
        <Route path="/list"        element={isAuth ? <List setIsAuth={setIsAuth} /> : <Navigate to="/login" replace />} />
        <Route path="/details/:id" element={isAuth ? <Details />     : <Navigate to="/login" replace />} />
        <Route path="/photo"       element={isAuth ? <PhotoResult /> : <Navigate to="/login" replace />} />
        <Route path="/chart"       element={isAuth ? <Chart />       : <Navigate to="/login" replace />} />
        <Route path="/map"         element={isAuth ? <Map />         : <Navigate to="/login" replace />} />
        <Route path="*"            element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
