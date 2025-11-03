const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth');
const {
  submitEnquiry,
  getPublicEnquiries,
  getPrivateEnquiries,
  claimLead
} = require('../controllers/enquiryController');

router.post('/public', submitEnquiry);
router.get('/public', protect, getPublicEnquiries);
router.get('/private', protect, getPrivateEnquiries);
router.patch('/:id/claim', protect, claimLead);

module.exports = router;
