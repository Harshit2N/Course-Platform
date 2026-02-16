const lessonService = require("./lesson.service");

const createLesson = async (req, res) => {
    try {
        const lesson = await lessonService.createLesson(req.body, req.user);
        res.status(201).json(lesson);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getLessonsByCourse = async (req, res) => {
    try {
        const lessons = await lessonService.getLessonsByCourse(
            req.params.courseId,
            req.user
        );
        res.json(lessons);
    } catch (error) {
        res.status(403).json({ error: error.message });
    }
};

const updateLesson = async (req, res) => {
    try {
        const lesson = await lessonService.updateLesson(
            req.params.id,
            req.body,
            req.user
        );
        res.json(lesson);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteLesson = async (req, res) => {
    try {
        await lessonService.deleteLesson(req.params.id, req.user);
        res.json({ message: "Lesson deleted" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createLesson,
    getLessonsByCourse,
    updateLesson,
    deleteLesson
};
