const express = require('express');
const rateLimit = require('express-rate-limit');
const { body, matchedData, validationResult } = require('express-validator');
const Submission = require('../models/Submission');
const { authenticate, authorize } = require('../middleware/auth');
const { sendEmail } = require('../utils/email');

const router = express.Router();
const TEAM_EMAIL = process.env.TEAM_EMAIL || 'hello@easeandbloom.org';

const sendLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many tries. Please wait a while.' }
});

// The "website" box is hidden from people. If it has text, a robot sent this: say thanks, keep nothing.
const spamTrap = (req, res, next) => (req.body.website ? res.status(201).json({ success: true }) : next());

const checked = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  return res.status(400).json({ success: false, fields: errors.array().map((e) => e.path) });
};

const text = (name, max) => body(name).isString().trim().isLength({ min: 1, max });
const optionalText = (name, max) => body(name).optional().isString().trim().isLength({ max });
const oneOf = (name, options) => body(name).isString().isIn(options);
const someOf = (name, options) => [
  body(name).isArray({ min: 1, max: options.length }),
  body(`${name}.*`).isString().isIn(options)
];
const ticked = (name) => oneOf(name, ['Yes']);
const email = body('email').isString().trim().isEmail().isLength({ max: 254 });

// The options must match the ones in the website's src/pages forms.
const FORMS = {
  partner: {
    subject: 'New partnership message on the website',
    rules: [text('name', 100), text('organisation', 150), email, text('idea', 3000)]
  },
  volunteer: {
    subject: 'New volunteer on the website',
    rules: [
      text('name', 100), email, text('place', 150),
      ...someOf('helpWith', ['Design', 'Writing', 'Planning', 'Health', 'Other']),
      text('about', 3000),
      oneOf('time', ['A few hours once', 'A few hours a month', 'A few hours a week']),
      optionalText('link', 300), ticked('agreeKeep')
    ]
  },
  'big-sister': {
    subject: 'New Big Sister application on the website',
    rules: [
      text('name', 100), email, text('phone', 40), text('place', 150),
      oneOf('over25', ['Yes']), // under 25: the website explains the rule and doesn't send
      text('work', 300), text('why', 3000),
      oneOf('mentored', ['Yes', 'No']), optionalText('mentoredMore', 2000),
      ...someOf('helpWith', ['Periods and her body', 'Confidence', 'School', 'Career', 'Friendships', 'Other']),
      oneOf('time', ['1 hour a week', '2 hours a week', '2 hours a month']),
      text('languages', 200),
      text('contact1Name', 100), text('contact1Knows', 200), text('contact1Reach', 254),
      text('contact2Name', 100), text('contact2Knows', 200), text('contact2Reach', 254),
      ticked('agreeChecks'), ticked('agreeRules'), ticked('agreeKeep')
    ]
  }
};

// @route   POST /api/forms/partner, /volunteer and /big-sister
// @access  Public
for (const [form, { subject, rules }] of Object.entries(FORMS)) {
  router.post(`/${form}`, sendLimit, spamTrap, rules, checked, async (req, res) => {
    try {
      // Only the questions listed above are kept
      await Submission.create({ form, answers: matchedData(req, { locations: ['body'] }) });
    } catch (error) {
      console.error('Saving a form failed:', error.message);
      return res.status(500).json({ success: false });
    }
    // The answers stay in the dashboard; the email only says that something arrived.
    try {
      await sendEmail(
        TEAM_EMAIL,
        subject,
        '<p>Someone filled in a form on easeandbloom.org.</p><p>Sign in to the admin dashboard and open Messages to read it.</p>'
      );
    } catch (error) {
      console.error('Form saved, but the email to the team failed:', error.message);
    }
    return res.status(201).json({ success: true });
  });
}

// @route   POST /api/forms/newsletter
// @desc    Adds her email to the Resend contact list
// @access  Public
router.post('/newsletter', sendLimit, spamTrap, [
  body('email').isString().trim().isEmail().isLength({ max: 254 })
], checked, async (req, res) => {
  const { RESEND_API_KEY, RESEND_NEWSLETTER_SEGMENT_ID } = process.env;
  if (!RESEND_API_KEY || !RESEND_NEWSLETTER_SEGMENT_ID) {
    console.error('Newsletter sign-up refused: the Resend settings are missing.');
    return res.status(503).json({ success: false });
  }
  try {
    const reply = await fetch('https://api.resend.com/contacts', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: req.body.email, segments: [{ id: RESEND_NEWSLETTER_SEGMENT_ID }] })
    });
    if (!reply.ok) throw new Error(`Resend replied ${reply.status}`);
    return res.status(201).json({ success: true });
  } catch (error) {
    console.error('Newsletter sign-up failed:', error.message);
    return res.status(502).json({ success: false });
  }
});

// @route   GET /api/forms
// @access  Private (super admin only)
router.get('/', authenticate, authorize('super_admin'), async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 }).limit(200);
    res.json({ success: true, data: { submissions } });
  } catch (error) {
    console.error('Reading forms failed:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/forms/:id/status
// @access  Private (super admin only)
router.put('/:id/status', authenticate, authorize('super_admin'), [
  body('status').isIn(['new', 'done'])
], checked, async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!submission) return res.status(404).json({ success: false, message: 'Message not found' });
    return res.json({ success: true, data: { submission } });
  } catch (error) {
    console.error('Updating a form failed:', error.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
