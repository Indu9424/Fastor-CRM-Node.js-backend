const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const { sequelize } = require('./models');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.get('/', (req, res) => res.send('CRM API is running.'));

app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/enquiries', require('./routes/enquiryRoutes'));

sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}).catch(err => console.log('Database error:', err));
