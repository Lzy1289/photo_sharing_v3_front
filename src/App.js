import React, { useState } from 'react';
import { BrowserRouter, Route, Switch, Redirect } from 'react-router-dom';
import { Grid, Paper } from '@mui/material';

import './App.css';
import TopBar from './components/TopBar';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import UserPhotos from './components/UserPhotos';
import LoginRegister from './components/LoginRegister';

function App() {
  // Trạng thái đăng nhập: null nếu chưa login, chứa object user nếu đã login
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Hàm đăng xuất
  const handleLogout = () => {
    fetch("/admin/logout", { method: "POST" })
      .then(() => {
        setLoggedInUser(null);
      })
      .catch(err => console.error("Logout error:", err));
  };

  return (
    <BrowserRouter>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {/* Truyền thông tin user và hàm logout vào TopBar để hiện "Hi <name>" */}
            <TopBar loggedInUser={loggedInUser} onLogout={handleLogout} />
          </Grid>
          <div className="main-layout" style={{ display: 'flex', width: '100%', marginTop: '16px' }}>
            <Grid item sm={3}>
              <Paper className="sidebar-paper" elevation={3} style={{ margin: '0 8px' }}>
                <UserList loggedInUser={loggedInUser} />
              </Paper>
            </Grid>
            <Grid item sm={9}>
              <Paper className="main-content-paper" elevation={3} style={{ margin: '0 8px', padding: '16px', minHeight: '80vh' }}>
                <Switch>
                  {/* ROUTE CHO LOGIN */}
                  <Route path="/login-register">
                    {loggedInUser ? (
                      <Redirect to={`/users/${loggedInUser._id}`} />
                    ) : (
                      <LoginRegister onLoginSuccess={(user) => setLoggedInUser(user)} />
                    )}
                  </Route>

                  {/* CÁC ROUTE BẢO VỆ (Chỉ vào được nếu đã login) */}
                  <Route path="/users/:userId">
                    {loggedInUser ? <UserDetail /> : <Redirect to="/login-register" />}
                  </Route>
                  
                  <Route path="/photos/:userId">
                    {loggedInUser ? <UserPhotos /> : <Redirect to="/login-register" />}
                  </Route>

                  {/* TRANG CHỦ (Endpoint /) */}
                  <Route exact path="/">
                    {loggedInUser ? (
                      <div>
                        <h2>Welcome, {loggedInUser.first_name}!</h2>
                        <p>Chọn một người dùng ở bên trái để xem thông tin chi tiết.</p>
                      </div>
                    ) : (
                      <Redirect to="/login-register" />
                    )}
                  </Route>

                  {/* Mặc định nếu không khớp route nào thì về trang chủ */}
                  <Redirect to="/" />
                </Switch>
              </Paper>
            </Grid>
          </div>
        </Grid>
      </div>
    </BrowserRouter>
  );
}

export default App;