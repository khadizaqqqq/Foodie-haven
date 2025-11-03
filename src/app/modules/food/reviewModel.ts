import mongoose, { Schema, Document } from "mongoose";

export interface IReview extends Document {
  foodId: mongoose.Types.ObjectId;  // Reference to the food item
  email: string;                    // User's email who gave the review
  rating: number;                   // Rating (1-5)
  comment: string;                  // Review comment
  createdAt: Date;                  // When the review was created
  updatedAt: Date;                  // When the review was last updated
}

const ReviewSchema = new Schema<IReview>(
  {
    foodId: { type: Schema.Types.ObjectId, ref: 'Food', required: true },
    email: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

// Create a compound index to ensure one user can only review a food item once
ReviewSchema.index({ foodId: 1, email: 1 }, { unique: true });

const ReviewModel = mongoose.model<IReview>("Review", ReviewSchema);
export default ReviewModel; 