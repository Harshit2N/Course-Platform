const OpenAI = require("openai");
const { Course, Lesson, Enrollment, AIUsage } = require("../../db");

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const askAI = async (data, user) => {
    const { courseId, lessonId, question } = data;

    if (!courseId || !question) {
        throw new Error("Course ID and question required");
    }

    const enrollment = await Enrollment.findOne({
        studentId: user.userId,
        courseId
    });

    if (!enrollment) {
        throw new Error("Not enrolled in this course");
    }

    const course = await Course.findById(courseId);

    if (!course) {
        throw new Error("Course not found");
    }

    let lessonContent = "";

    if (lessonId) {
        const lesson = await Lesson.findById(lessonId);
        if (lesson) {
            lessonContent = lesson.content;
        }
    }

    const systemPrompt = `
You are a helpful AI tutor.
Course context:
${lessonContent}
`;

    const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: question }
        ]
    });

    const answer = completion.choices[0].message.content;
    const tokensUsed = completion.usage.total_tokens;

    await AIUsage.create({
        studentId: user.userId,
        tenantId: course.tenantId,
        courseId,
        lessonId: lessonId || null,
        prompt: question,
        response: answer,
        tokensUsed
    });

    return {
        answer
    };
};

module.exports = { askAI };
