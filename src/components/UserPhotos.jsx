import React, { useState, useEffect } from 'react';
import { Typography, Card, CardMedia, CardContent, Divider, TextField, Button, Box } from '@mui/material';
import { useParams, Link } from 'react-router-dom';

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  // State để lưu nội dung bình luận cho từng ảnh (tránh việc nhập 1 ô hiện tất cả các ô)
  const [commentInputs, setCommentInputs] = useState({});

  // Hàm lấy dữ liệu từ Server để dùng lại nhiều lần
  const loadPhotos = () => {
    fetch(`/api/photo/photosOfUser/${userId}`)
      .then(res => res.json())
      .then(data => setPhotos(data))
      .catch(err => console.error("Error:", err));
  };

  useEffect(() => {
    loadPhotos();
  }, [userId]);

  // Cập nhật nội dung đang gõ cho từng ảnh cụ thể
  const handleInputChange = (photoId, value) => {
    setCommentInputs({ ...commentInputs, [photoId]: value });
  };

  // Gửi bình luận mới lên Server (Problem 2)
  const handleSubmitComment = (photoId) => {
    const text = commentInputs[photoId];
    if (!text || !text.trim()) return;

    fetch(`/api/photo/commentsOfPhoto/${photoId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: text })
    })
    .then(res => {
      if (res.ok) {
        setCommentInputs({ ...commentInputs, [photoId]: "" }); // Xóa trắng ô nhập sau khi gửi
        loadPhotos(); // Tải lại dữ liệu để hiện bình luận mới ngay lập tức
      } else {
        alert("Không thể gửi bình luận.");
      }
    })
    .catch(err => console.error("Submit error:", err));
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h4" gutterBottom>Photos of User</Typography>
      {photos.map(photo => (
        <Card key={photo._id} sx={{ marginBottom: 4 }}>
          <CardMedia
            component="img"
            image={`/images/${photo.file_name}`}
            alt="User Post"
          />
          <CardContent>
            <Typography variant="caption" color="textSecondary">
              Posted on: {new Date(photo.date_time).toLocaleString()}
            </Typography>
            
            <Typography variant="h6" sx={{ mt: 2 }}>Comments:</Typography>
            <Divider sx={{ my: 1 }} />
            
            {/* Hiển thị các bình luận cũ */}
            {photo.comments && photo.comments.map(c => (
              <Box key={c._id} sx={{ mb: 1.5, p: 1, bgcolor: '#f9f9f9', borderRadius: 1 }}>
                <Typography variant="subtitle2" component={Link} to={`/users/${c.user._id}`} sx={{ textDecoration: 'none', color: '#1976d2' }}>
                  {c.user.first_name} {c.user.last_name}
                </Typography>
                <Typography variant="body2">{c.comment}</Typography>
                <Typography variant="caption" color="gray">{new Date(c.date_time).toLocaleString()}</Typography>
              </Box>
            ))}

            {/* FORM THÊM BÌNH LUẬN MỚI (Yêu cầu Problem 2) */}
            <Box sx={{ display: 'flex', mt: 2, gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Write a comment..."
                value={commentInputs[photo._id] || ""}
                onChange={(e) => handleInputChange(photo._id, e.target.value)}
              />
              <Button 
                variant="contained" 
                onClick={() => handleSubmitComment(photo._id)}
              >
                Post
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;