import { request } from "express";
import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        instructor: {
            type: String,
            required: true,
        },

        duration: {
            type: Number,
            required: true,
            min: 1
        },

        tags: {
            type: [String],
            default: []
        },
    },
    {timestamps: true }
);

const Course = mongoose.model("Course", courseSchema);

export default Course;