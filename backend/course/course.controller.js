const courseService = require("./course.service");

const createCourse = async (req, res) => {
    try {
        const course = await courseService.createCourse(req.body, req.user);
        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateCourse = async (req, res) => {
    try {
        const course = await courseService.updateCourse(req.params.id, req.body, req.user);
        res.json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteCourse = async (req, res) => {
    try {
        await courseService.deleteCourse(req.params.id, req.user);
        res.json({ message: "Course deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getMyCourses = async (req, res) => {
    try {
        const courses = await courseService.getMyCourses(req.user);
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createCourse,
    updateCourse,
    deleteCourse,
    getMyCourses
};