import { useState, useEffect } from 'react';
import {
  Switch,
  FormControlLabel,
  Box,
  Typography,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField
} from '@mui/material';
import { useToast } from '../../contexts/ToastContext';

//api
import { getAllUsers, updateUserDetail } from '../../services/userService';

const thStyle = {
  border: '1px solid #ddd',
  padding: '12px'
};

const tdStyle = {
  border: '1px solid #ddd',
  padding: '12px',
  textAlign: 'center'
};


const Users = () => {
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
  const { showToast } = useToast();
  const [usersData, setUsersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsersData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateUserStatus = async (customerCode, status) => {
    try {      
      const { data } = await updateUserDetail(customerCode, {
        status,
      });
      console.log(data);
      if (data.success) {
        showToast('User status updated successfully', 'success');
        setUsersData((prevUsers) => prevUsers.map((user) => (user.customerCode === customerCode ? { ...user, status } : user)));
      }
    } catch (error) {
      console.log(error);
      showToast('Something went wrong', 'error');
    }
  };

  const filteredUsers = usersData.filter((user) => {
    const matchesSearch =
      !searchTerm ||
      user.customerCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name?.toLowerCase().includes(searchTerm.toLowerCase());
  
    return matchesSearch;   
  });

  return (
    <div
      style={{
        padding: '20px',
        background: '#fff',
        borderRadius: '10px'
      }}
    >
      <h1>Users - Management</h1>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          p: 2,
          backgroundColor: '#fff',
          borderRadius: 2,
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          border: '1px solid #e5e7eb'
        }}
      >
        <Box>
      
          <FormControl size="small" sx={{ minWidth: 260 }}>
          <TextField
            size="small"
            label="Search Users"
            placeholder="Search by CustCode / name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          </FormControl>
        </Box>
      </Box>

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse'
        }}
      >
        <thead>
          <tr
            style={{
              background: '#ccfb96'
            }}
          >
            <th style={thStyle}>Image</th>
            <th style={thStyle}>Cust-Code</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Phone</th>
            <th style={thStyle}>Address</th>
            <th style={thStyle}>Country_name</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.filter((user) => user.role === 'user').length === 0 ? (
            <tr>
              <td
                colSpan="7"
                style={{
                  textAlign: 'center',
                  padding: '20px'
                }}
              >
                No User Found
              </td>
            </tr>
          ) : (
            filteredUsers.filter((user) => user.role === 'user').map((user, index) => (
              <tr key={user.customerCode}>
                <td style={tdStyle}>
                  <Avatar src={`${SERVER_URL}/${user?.profilePath}`} alt={user.name} sx={{ width: 40, height: 40 }} />
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{user.customerCode}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{user.name}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{user.email}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{user.phone}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{user.address}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{user.country_name}</Typography>
                </td>          

                <td style={tdStyle}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={user?.status}                     
                        onChange={(e) => updateUserStatus(user.customerCode, e.target.checked)}
                        color="success"
                      />
                    }
                    label={user?.status ? 'Active' : 'Inactive'}
                  />
                </td>
                
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
