import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Box, Paper, Alert } from '@mui/material';
import { useLocation } from 'react-router-dom';

function LoginRegister({ onLoginSuccess }) {
  const location = useLocation();
  const [isLoginMode, setIsLoginMode] = useState(true);

  // Theo dõi sự thay đổi của URL để chuyển Form
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setIsLoginMode(params.get("type") !== "register");
  }, [location]);

  // States cho Login
  const [loginName, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  
  // States cho Register 
  const [regData, setRegData] = useState({
    login_name: "", password: "", password_confirm: "",
    first_name: "", last_name: "", location: "",
    description: "", occupation: ""
  });

  const [message, setMessage] = useState({ text: "", isError: false });

  const handleRegChange = (e) => {
    setRegData({ ...regData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    fetch("/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login_name: loginName, password: password })
    })
    .then(res => {
      if (res.ok) return res.json();
      return res.text().then(text => { throw new Error(text) });
    })
    .then(user => onLoginSuccess(user))
    .catch(err => setMessage({ text: err.message, isError: true }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (regData.password !== regData.password_confirm) {
      setMessage({ text: "Mật khẩu xác nhận không khớp!", isError: true });
      return;
    }

    fetch("/admin/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(regData)
    })
    .then(res => {
      if (res.ok) {
        setMessage({ text: "Đăng ký thành công! Mời bạn đăng nhập.", isError: false });
        window.location.hash = "login"; 
      } else {
        return res.text().then(text => { throw new Error(text) });
      }
    })
    .catch(err => setMessage({ text: err.message, isError: true }));
  };

  return (
    <Box sx={{ maxWidth: 500, margin: 'auto', mt: 4 }}>
      {message.text && (
        <Alert severity={message.isError ? "error" : "success"} sx={{ mb: 2 }}>
          {message.text}
        </Alert>
      )}

      {isLoginMode ? (
        /* FORM ĐĂNG NHẬP */
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" align="center" gutterBottom>Đăng nhập</Typography>
          <form onSubmit={handleLogin}>
            <TextField 
              fullWidth label="Login Name" margin="normal" 
              value={loginName} onChange={(e) => setLoginName(e.target.value)} 
              required 
              InputLabelProps={{ shrink: true }} // CHỐNG CHỒNG CHỮ
            />
            <TextField 
              fullWidth label="Password" type="password" margin="normal" 
              value={password} onChange={(e) => setPassword(e.target.value)} 
              required 
              InputLabelProps={{ shrink: true }} // CHỐNG CHỒNG CHỮ
            />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 3, py: 1.5 }}>
              Login
            </Button>
          </form>
        </Paper>
      ) : (
        /* FORM ĐĂNG KÝ (Problem 4) */
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" align="center" gutterBottom>Đăng ký tài khoản</Typography>
          <form onSubmit={handleRegister}>
            <TextField fullWidth label="Login Name *" name="login_name" margin="dense" value={regData.login_name} onChange={handleRegChange} required InputLabelProps={{ shrink: true }} />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField fullWidth label="Password *" name="password" type="password" margin="dense" value={regData.password} onChange={handleRegChange} required InputLabelProps={{ shrink: true }} />
              <TextField fullWidth label="Confirm Password *" name="password_confirm" type="password" margin="dense" value={regData.password_confirm} onChange={handleRegChange} required InputLabelProps={{ shrink: true }} />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField fullWidth label="First Name *" name="first_name" margin="dense" value={regData.first_name} onChange={handleRegChange} required InputLabelProps={{ shrink: true }} />
              <TextField fullWidth label="Last Name *" name="last_name" margin="dense" value={regData.last_name} onChange={handleRegChange} required InputLabelProps={{ shrink: true }} />
            </Box>
            <TextField fullWidth label="Location" name="location" margin="dense" value={regData.location} onChange={handleRegChange} InputLabelProps={{ shrink: true }} />
            <TextField fullWidth label="Occupation" name="occupation" margin="dense" value={regData.occupation} onChange={handleRegChange} InputLabelProps={{ shrink: true }} />
            <TextField fullWidth label="Description" name="description" multiline rows={2} margin="dense" value={regData.description} onChange={handleRegChange} InputLabelProps={{ shrink: true }} />
            
            <Button type="submit" variant="contained" color="success" fullWidth sx={{ mt: 3, py: 1.5 }}>
              Register Me
            </Button>
          </form>
        </Paper>
      )}
    </Box>
  );
}

export default LoginRegister;