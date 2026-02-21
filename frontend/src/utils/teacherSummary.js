export function getTeacherSummary(data) {
  const summary = {};

  data.forEach((item) => {
    if (!summary[item.teacher_id]) {
      summary[item.teacher_id] = {
        teacher_name: item.teacher_name,
        lessons: 0,
        quizzes: 0,
        assessments: 0,
        total: 0,
      };
    }

    if (item.activity_type === "lesson") {
      summary[item.teacher_id].lessons++;
    }
    if (item.activity_type === "quiz") {
      summary[item.teacher_id].quizzes++;
    }
    if (item.activity_type === "assessment") {
      summary[item.teacher_id].assessments++;
    }

    summary[item.teacher_id].total++;
  });

  return Object.values(summary);
}
