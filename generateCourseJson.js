const fs = require("fs");
const path = require("path");

// Path to your course folder
const baseDir = "D:/React Front To Back 2023";

// Function to recursively build course JSON
function buildCourseStructure(dirPath) {
  const items = fs.readdirSync(dirPath, { withFileTypes: true });

  const modules = [];

  items.forEach((item) => {
    if (item.isDirectory()) {
      const modulePath = path.join(dirPath, item.name);
      const lessons = fs
        .readdirSync(modulePath)
        .filter((file) => /\.(mp4|mkv|mov|avi)$/i.test(file))
        .map((file) => ({
          title: path.parse(file).name,
          url: path.join(modulePath, file).replace(/\\/g, "/"), // use forward slashes
        }));

      modules.push({
        title: item.name,
        lessons,
      });
    }
  });

  return modules;
}

// Generate JSON data
const courseData = buildCourseStructure(baseDir);

// Save it to a file
const outputFile = path.join(__dirname, "courseData.json");
fs.writeFileSync(outputFile, JSON.stringify(courseData, null, 2), "utf8");

console.log("✅ Course JSON generated successfully at:", outputFile);
