const { Enquiry } = require('../models');

exports.submitEnquiry = async (req, res) => {
  try {
    const { name, email, courseInterest } = req.body;
    const enquiry = await Enquiry.create({ name, email, courseInterest, claimed: false, counselorId: null });
    res.status(201).json({ message: 'Enquiry submitted', enquiry });
  } catch (err) {
    res.status(500).json({ message: 'Submission failed', error: err.message });
  }
};

exports.getPublicEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({ where: { claimed: false } });
    res.status(200).json(enquiries);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch', error: err.message });
  }
};

exports.getPrivateEnquiries = async (req, res) => {
  try {
    const counselorId = req.user;
    const enquiries = await Enquiry.findAll({ where: { counselorId } });
    res.status(200).json(enquiries);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch', error: err.message });
  }
};

exports.claimLead = async (req, res) => {
  try {
    const enquiryId = req.params.id;
    const counselorId = req.user;
    const enquiry = await Enquiry.findByPk(enquiryId);
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
    if (enquiry.claimed) return res.status(409).json({ message: 'Already claimed' });
    enquiry.claimed = true;
    enquiry.counselorId = counselorId;
    await enquiry.save();
    res.status(200).json({ message: 'Lead claimed', enquiry });
  } catch (err) {
    res.status(500).json({ message: 'Claim failed', error: err.message });
  }
};
