router.post(
  "/",
  authMiddleware,
  authorizeRole(["student"]),
  enrollCourse
);

router.get(
  "/my-courses",
  authMiddleware,
  authorizeRole(["student"]),
  getMyCourses
);

router.delete(
  "/:courseId",
  authMiddleware,
  authorizeRole(["student"]),
  unenrollCourse
);
