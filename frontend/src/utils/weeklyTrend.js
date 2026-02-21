export function getWeeklyTrend(data) {
  const trend = {};

  data.forEach((item) => {
    const week = new Date(item.created_at).toLocaleDateString("en-US", {
      weekday: "short",
    });

    if (!trend[week]) {
      trend[week] = 0;
    }

    trend[week]++;
  });

  return Object.keys(trend).map((key) => ({
    week: key,
    count: trend[key],
  }));
}
