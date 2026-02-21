import { useState } from "react";
import activities from "../data/activities.json";

import { removeDuplicates } from "../utils/removeDuplicates";
import { getTeacherSummary } from "../utils/teacherSummary";
import { getWeeklyTrend } from "../utils/weeklyTrend";
import WeeklyTrendChart from "../charts/WeeklyTrendChart";

export default function Dashboard() {
  const cleanData = removeDuplicates(activities);

  const [selectedTeacher, setSelectedTeacher] = useState("all");

  const filteredData =
    selectedTeacher === "all"
      ? cleanData
      : cleanData.filter(
          (item) => item.teacher_id === selectedTeacher
        );

  const teacherSummary = getTeacherSummary(filteredData);
  const weeklyTrend = getWeeklyTrend(filteredData);

  const teacherList = [
    ...new Map(
      cleanData.map((item) => [item.teacher_id, item])
    ).values(),
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        Teacher Insights Dashboard
      </h2>

      {/* Teacher Filter */}
      <select
        className="mb-6 p-2 border rounded-lg"
        onChange={(e) => setSelectedTeacher(e.target.value)}
      >
        <option value="all">All Teachers</option>
        {teacherList.map((teacher) => (
          <option
            key={teacher.teacher_id}
            value={teacher.teacher_id}
          >
            {teacher.teacher_name}
          </option>
        ))}
      </select>

      {/* Summary Table */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="text-lg font-semibold mb-4">
          Activity Summary
        </h3>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>Teacher</th>
              <th>Lessons</th>
              <th>Quizzes</th>
              <th>Assessments</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {teacherSummary.map((teacher, index) => (
              <tr key={index} className="border-b">
                <td>{teacher.teacher_name}</td>
                <td>{teacher.lessons}</td>
                <td>{teacher.quizzes}</td>
                <td>{teacher.assessments}</td>
                <td>{teacher.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Weekly Trend Chart */}
      <WeeklyTrendChart data={weeklyTrend} />
    </div>
  );
}
