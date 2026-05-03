import mongoose, { Schema, Document } from "mongoose";

export interface INote extends Document {
    title: string;
    content: string;
    category: string;
    userId: mongoose.Types.ObjectId;
    createdAt: Date;
}

const NoteSchema: Schema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<INote>('Note', NoteSchema);