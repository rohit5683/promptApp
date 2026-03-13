const { mongoose } = require('../db');

const collectionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    promptIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Prompt' }],
  },
  { timestamps: true }
);

collectionSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  },
});

module.exports = mongoose.model('Collection', collectionSchema);
