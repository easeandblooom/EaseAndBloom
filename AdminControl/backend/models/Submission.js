const mongoose = require('mongoose');

// Messages sent from the website's forms. Only super admins can read them.
const submissionSchema = new mongoose.Schema({
  form: { type: String, enum: ['partner', 'big-sister', 'volunteer'], required: true },
  answers: { type: mongoose.Schema.Types.Mixed, required: true },
  status: { type: String, enum: ['new', 'done'], default: 'new' }
}, { timestamps: true });

submissionSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Submission', submissionSchema);
