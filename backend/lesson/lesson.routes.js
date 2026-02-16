router.post(
  "/",
  authMiddleware,
  authorizeRole(["teacher"]),
  createLesson
);

router.get(
  "/course/:courseId",
  authMiddleware,
  getLessonsByCourse
);

router.put(
  "/:id",
  authMiddleware,
  authorizeRole(["teacher"]),
  updateLesson
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRole(["teacher"]),
  deleteLesson
);
