import React, { useRef } from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

function TopBar({ loggedInUser, onLogout }) {
  const fileInput = useRef();

  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const domForm = new FormData();
    domForm.append("photo_file", file);

    fetch("/api/photo/new", {
      method: "POST",
      body: domForm, 
      // Không set Content-Type header để trình duyệt tự điền boundary cho FormData
    })
    .then(res => {
      if (res.ok) {
        alert("Đã đăng ảnh thành công!");
        // Thay vì reload(), ta có thể dùng điều hướng hoặc đơn giản là thông báo.
        // Tuy nhiên, reload() vẫn là cách dễ nhất cho bài tập này để cập nhật danh sách ảnh.
      } else if (res.status === 401) {
        alert("Phiên đăng nhập hết hạn, vui lòng login lại.");
        onLogout(); // Gọi hàm logout ở App.js để xóa state user
      } else {
        alert("Đăng ảnh thất bại.");
      }
    })
    .catch(err => console.error("Lỗi upload:", err));
  };

  return (
    <AppBar position="static">
      <Toolbar style={{ justifyContent: 'space-between' }}>
        <Typography variant="h6">
          {loggedInUser ? `Photos of ${loggedInUser.first_name}` : "Photo Sharing App"}
        </Typography>
        
        {loggedInUser ? (
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            {/* Input chọn file ẩn */}
            <input 
               type="file" 
               accept="image/*" 
               ref={fileInput} 
               style={{ display: 'none' }} 
               onChange={handleUpload} 
            />
            
            <Button 
              color="inherit" 
              variant="outlined" 
              onClick={() => fileInput.current.click()}
            >
              Add Photo
            </Button>
            
            <Typography variant="body1">Hi {loggedInUser.first_name}</Typography>
            
            <Button color="inherit" onClick={onLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <Typography variant="body1">Please Login</Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;