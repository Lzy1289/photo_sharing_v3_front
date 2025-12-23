import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Divider, Button, Box, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function UserList({ loggedInUser }) {
  const [users, setUsers] = useState([]);

  // Lấy danh sách user chỉ khi đã đăng nhập
  useEffect(() => {
    if (loggedInUser) {
      fetch("/api/user/list")
        .then(res => res.json())
        .then(data => setUsers(data))
        .catch(err => console.error("Error fetching users:", err));
    }
  }, [loggedInUser]);

  // Giao diện khi CHƯA đăng nhập
  if (!loggedInUser) {
    return (
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="body2" color="textSecondary" align="center">
          Vui lòng chọn:
        </Typography>
        <Button 
          component={Link} 
          to="/login-register?type=login" // Đổi từ #login sang ?type=login
          fullWidth
        >
          Đăng nhập
        </Button>

        <Button 
          component={Link} 
          to="/login-register?type=register" // Đổi từ #register sang ?type=register
          fullWidth
        >
          Đăng ký
        </Button>
      </Box>
    );
  }

  // Giao diện khi ĐÃ đăng nhập (Danh sách user)
  return (
    <List component="nav">
      <Typography variant="h6" sx={{ p: 2 }}>Người dùng</Typography>
      <Divider />
      {users.map((user) => (
        <React.Fragment key={user._id}>
          <ListItem button component={Link} to={`/users/${user._id}`}>
            <ListItemText primary={`${user.first_name} ${user.last_name}`} />
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}

export default UserList;