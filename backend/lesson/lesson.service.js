const { Lesson, Course, Enrollment } = require("../../db");

const createLesson = async (data, user) => {
    const { courseId, title, content, orderIndex } = data;

    if (!courseId || !title) {
        throw new Error("Course ID and title required");
    }

    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    if (course.tenantId.toString() !== user.tenantId) {
        throw new Error("Unauthorized");
    }

    const lesson = await Lesson.create({
        courseId,
        title,
        content,
        orderIndex
    });

    return lesson;
};

const getLessonsByCourse = async (courseId, user) => {
    const enrollment = await Enrollment.findOne({
        studentId: user.userId,
        courseId
    });

    if (!enrollment) {
        throw new Error("Not enrolled in this course");
    }

    const lessons = await Lesson.find({ courseId }).sort({ orderIndex: 1 });

    return lessons;
};

const updateLesson = async (lessonId, data, user) => {
    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
        throw new Error("Lesson not found");
    }

    const course = await Course.findById(lesson.courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    if (course.tenantId.toString() !== user.tenantId) {
        throw new Error("Unauthorized");
    }

    lesson.title = data.title || lesson.title;
    lesson.content = data.content || lesson.content;
    lesson.orderIndex = data.orderIndex ?? lesson.orderIndex;

    await lesson.save();

    return lesson;
};

const deleteLesson = async (lessonId, user) => {
    const lesson = await Lesson.findById(lessonId);

    if (!lesson) {
        throw new Error("Lesson not found");
    }

    const course = await Course.findById(lesson.courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    if (course.tenantId.toString() !== user.tenantId) {
        throw new Error("Unauthorized");
    }

    await Lesson.findByIdAndDelete(lessonId);

    return true;
};

module.exports = {
    createLesson,
    getLessonsByCourse,
    updateLesson,
    deleteLesson
};
