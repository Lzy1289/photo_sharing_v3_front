import React, { useState, useEffect } from 'react';
import { Typography, Button } from '@mui/material';
import { useParams, Link } from 'react-router-dom';

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`/api/user/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error(err));
  }, [userId]);

  if (!user) return <Typography>Loading user details...</Typography>;

  return (
    <div>
      <Typography variant="h4">{user.first_name} {user.last_name}</Typography>
      <Typography variant="h6" style={{ marginTop: '10px' }}>Location: {user.location}</Typography>
      <Typography variant="h6">Occupation: {user.occupation}</Typography>
      <Typography variant="body1" style={{ margin: '20px 0', fontStyle: 'italic' }}>{user.description}</Typography>
      <Button variant="contained" component={Link} to={`/photos/${userId}`}>
        View Photos
      </Button>
    </div>
  );
}

export default UserDetail;