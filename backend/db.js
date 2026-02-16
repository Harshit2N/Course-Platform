const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password_hash: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["teacher", "student"],
        required: true
    },
    tenantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tenant",
        default: null
    }
}, { timestamps: true });

const tenantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    plan: {
        type: String,
        enum: ["free", "pro", "enterprise"],
        default: "free"
    }
}, { timestamps: true });

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    price: {
        type: Number,
        default: 0
    },
    tenantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tenant",
        required: true
    }
}, { timestamps: true });

const lessonSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    content: String,
    orderIndex: Number
}, { timestamps: true });

const enrollmentSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    enrolledAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

enrollmentSchema.index(
    { studentId: 1, courseId: 1 },
    { unique: true }
);

const aiUsageSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    tenantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tenant",
        required: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    lessonId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lesson"
    },
    prompt: String,
    response: String,
    tokensUsed: Number
}, { timestamps: true });

const AIUsage = mongoose.model("AIUsage", aiUsageSchema);


const mongoose = require("mongoose");

const User = mongoose.model("User", userSchema);
const Tenant = mongoose.model("Tenant", tenantSchema);
const Course = mongoose.model("Course", courseSchema);
const Lesson = mongoose.model("Lesson", lessonSchema);
const Enrollment = mongoose.model("Enrollment", enrollmentSchema);

module.exports = {
    User,
    Tenant,
    Course,
    Lesson,
    Enrollment
};

