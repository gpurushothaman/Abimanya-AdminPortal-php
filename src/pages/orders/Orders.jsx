import { useState, useEffect } from 'react';
import { Switch, FormControlLabel, Box, Typography, Avatar, FormControl, InputLabel, Select, MenuItem, TextField } from '@mui/material';
import { useToast } from '../../contexts/ToastContext';

//api
import { getAllOrders, updateOrders } from '../../services/orderService';

const thStyle = {
  border: '1px solid #ddd',
  padding: '12px'
};

const tdStyle = {
  border: '1px solid #ddd',
  padding: '12px',
  textAlign: 'center'
};

const Orders = () => {
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
  const { showToast } = useToast();
  const [ordersData, setOrdersData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchDate, setSearchDate] = useState('');

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      const response = await getAllOrders();
      setOrdersData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {      
      const { data } = await updateOrders(orderId, {
        orderStatus: status,
      });
      console.log(data);
      if (data.success) {
        showToast('Order status updated successfully', 'success');
        setOrdersData((prevOrders) => prevOrders.map((order) => (order._id === orderId ? { ...order, orderStatus: status } : order)));
      }
    } catch (error) {
      console.log(error);
      showToast('Something went wrong', 'error');
    }
  };

  const filteredOrders = ordersData.filter((order) => {
    const matchesSearch = !searchTerm || order.customerCode?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDate = !searchDate || new Date(order.createdAt).toISOString().split('T')[0] === searchDate;

    return matchesSearch && matchesDate;
  });

  const formatDate = (date) => {
    if (!date) return '-';

    const d = new Date(date);

    const day = new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      timeZone: 'Asia/Kolkata'
    }).format(d);

    const suffix =
      day % 10 === 1 && day % 100 !== 11
        ? 'st'
        : day % 10 === 2 && day % 100 !== 12
          ? 'nd'
          : day % 10 === 3 && day % 100 !== 13
            ? 'rd'
            : 'th';

    const rest = new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata'
    }).format(d);

    return `${day}${suffix} ${rest}`;
  };

  return (
    <div
      style={{
        padding: '20px',
        background: '#fff',
        borderRadius: '10px'
      }}
    >
      <h1>Orders - Management</h1>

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
        <Box display="flex" gap={2}>
          <TextField
            size="small"
            label="Search Orders"
            placeholder="Search by CustCode..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <TextField
            size="small"
            type="date"
            label="Filter Date"
            InputLabelProps={{ shrink: true }}
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
          />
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
            <th style={thStyle}>Title</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Cust-Code</th>
            <th style={thStyle}>Quantity</th>
            <th style={thStyle}>Price</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredOrders.length === 0 ? (
            <tr>
              <td
                colSpan="7"
                style={{
                  textAlign: 'center',
                  padding: '20px'
                }}
              >
                No Orders Found
              </td>
            </tr>
          ) : (
            filteredOrders.map((order, index) => (
              <tr key={order._id}>
                <td style={tdStyle}>
                  <Avatar src={`${SERVER_URL}/${order?.frontImage}`} alt={order.customerCode} sx={{ width: 40, height: 40 }} />
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{order.title}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{formatDate(order.orderDate)}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{order.customerCode}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{order.quantity}</Typography>
                </td>

                <td style={tdStyle}>
                  <Typography fontWeight={600}>{Number(order.price).toFixed(2)}</Typography>
                </td>

                <td style={tdStyle}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={order?.orderStatus === 'Delivered'}
                        onChange={(e) => updateOrderStatus(order._id, e.target.checked ? 'Delivered' : 'Pending')}
                        color="success"
                      />
                    }
                    label={order?.orderStatus === 'Delivered' ? 'Delivered' : 'Pending'}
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

export default Orders;
