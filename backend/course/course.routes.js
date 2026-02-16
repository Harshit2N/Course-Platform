router.post(
  "/",
  authMiddleware,
  authorizeRole(["teacher"]),
  createCourse
);

router.get("/", getAllCourses);

router.get("/:id", getCourseById);

router.put(
  "/:id",
  authMiddleware,
  authorizeRole(["teacher"]),
  updateCourse
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRole(["teacher"]),
  deleteCourse
);
