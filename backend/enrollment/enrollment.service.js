const { Enrollment, Course } = require("../../db");

const enrollCourse = async (courseId, user) => {
    if (!courseId) {
        throw new Error("Course ID required");
    }

    const course = await Course.findById(courseId);
    if (!course) {
        throw new Error("Course not found");
    }

    try {
        const enrollment = await Enrollment.create({
            studentId: user.userId,
            courseId
        });

        return enrollment;
    } catch (err) {
        if (err.code === 11000) {
            throw new Error("Already enrolled in this course");
        }
        throw err;
    }
};

const getMyCourses = async (user) => {
    const enrollments = await Enrollment.find({
        studentId: user.userId
    }).populate("courseId");

    return enrollments.map(e => e.courseId);
};

const unenrollCourse = async (courseId, user) => {
    const enrollment = await Enrollment.findOneAndDelete({
        studentId: user.userId,
        courseId
    });

    if (!enrollment) {
        throw new Error("Enrollment not found");
    }

    return true;
};

module.exports = {
    enrollCourse,
    getMyCourses,
    unenrollCourse
};
