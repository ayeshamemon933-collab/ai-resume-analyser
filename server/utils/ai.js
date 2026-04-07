console.log("NEW AI FILE RUNNING");

const analyzeResume = async (text) => {
  let suggestions = [];

  if (!text || text.length < 50) {
    return "Resume content is too weak or could not be read properly.";
  }

  if (!text.toLowerCase().includes("skills")) {
    suggestions.push("Add a dedicated Skills section.");
  }

  if (!text.toLowerCase().includes("project")) {
    suggestions.push("Include projects to showcase practical experience.");
  }

  if (!text.match(/\d+/)) {
    suggestions.push("Add measurable achievements.");
  }

  if (!text.toLowerCase().includes("experience")) {
    suggestions.push("Add work experience section.");
  }

  if (suggestions.length === 0) {
    suggestions.push("Your resume looks strong. Minor improvements can be formatting.");
  }

  return suggestions.join("\n");
};

module.exports = analyzeResume;