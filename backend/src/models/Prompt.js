const { mongoose } = require('../db');

const promptSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    promptText: { type: String, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    notes: { type: String, default: null },
    exampleImageUrl: { type: String, default: null },
    exampleImageData: { type: Buffer, default: null },
    exampleImageMimeType: { type: String, default: null },
    isFavorite: { type: Boolean, default: false },
    usageCount: { type: Number, default: 0 },
    rating: { type: Number, default: null },
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Prompt', default: null },
    tagIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' }],
  },
  { timestamps: true }
);

promptSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    return ret;
  },
});

module.exports = mongoose.model('Prompt', promptSchema);
