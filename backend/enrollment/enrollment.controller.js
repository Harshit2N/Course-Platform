const enrollmentService = require("./enrollment.service");

const enrollCourse = async (req, res) => {
    try {
        const enrollment = await enrollmentService.enrollCourse(
            req.body.courseId,
            req.user
        );
        res.status(201).json(enrollment);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getMyCourses = async (req, res) => {
    try {
        const courses = await enrollmentService.getMyCourses(req.user);
        res.json(courses);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const unenrollCourse = async (req, res) => {
    try {
        await enrollmentService.unenrollCourse(
            req.params.courseId,
            req.user
        );
        res.json({ message: "Unenrolled successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    enrollCourse,
    getMyCourses,
    unenrollCourse
};
