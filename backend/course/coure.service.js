const { Course } = require("../../db");

const createCourse = async (data, user) => {
    if (!user.tenantId) {
        throw new Error("Tenant not found");
    }

    const course = await Course.create({
        title: data.title,
        description: data.description,
        price: data.price,
        tenantId: user.tenantId
    });

    return course;
};

const updateCourse = async (courseId, data, user) => {
    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    if (course.tenantId.toString() !== user.tenantId) {
        throw new Error("Unauthorized");
    }

    course.title = data.title || course.title;
    course.description = data.description || course.description;
    course.price = data.price || course.price;

    await course.save();

    return course;
};

const deleteCourse = async (courseId, user) => {
    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    if (course.tenantId.toString() !== user.tenantId) {
        throw new Error("Unauthorized");
    }

    await Course.findByIdAndDelete(courseId);
};

const getMyCourses = async (user) => {
    return await Course.find({ tenantId: user.tenantId });
};
