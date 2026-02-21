export function removeDuplicates(data) {
  const unique = new Map();

  data.forEach((item) => {
    const key = JSON.stringify(item);
    unique.set(key, item);
  });

  return Array.from(unique.values());
}
