
const STORAGE_KEY = "projectEnglishProgress";
const PROGRESS_EVENT = "projectEnglishProgressChanged";

// ============================================
// READ SAVED PROGRESS
// ============================================

export function getAllProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return {};

    const parsed = JSON.parse(saved);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return {};
    }

    return parsed;
  } catch (error) {
    console.error("Error reading progress:", error);
    return {};
  }
}

// ============================================
// GET PROGRESS FOR ONE PROJECT
// ============================================

export function getProjectProgress(projectNumber) {
  const allProgress = getAllProgress();

  const projectKey = `project${String(
    projectNumber
  ).padStart(2, "0")}`;

  const project = allProgress[projectKey] || {};

  const lesson = project.lesson === true;
  const homework = project.homework === true;

  return {
    lesson,
    homework,
    completed: lesson && homework,
  };
}

// ============================================
// MARK LESSON OR HOMEWORK AS COMPLETE
// ============================================

export function markProjectPartComplete(
  projectNumber,
  part
) {
  if (part !== "lesson" && part !== "homework") {
    console.error("Invalid project part:", part);
    return;
  }

  const allProgress = getAllProgress();

  const projectKey = `project${String(
    projectNumber
  ).padStart(2, "0")}`;

  const existing = allProgress[projectKey] || {};

  allProgress[projectKey] = {
    ...existing,
    [part]: true,
  };

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(allProgress)
    );

    // Notify the homepage when progress changes.

    window.dispatchEvent(
      new Event(PROGRESS_EVENT)
    );
  } catch (error) {
    console.error("Error saving progress:", error);
  }
}

// ============================================
// COUNT COMPLETED PROJECTS
// ============================================

export function getCompletedProjectCount(
  totalProjects = 8
) {
  let completed = 0;

  for (
    let number = 1;
    number <= totalProjects;
    number++
  ) {
    if (getProjectProgress(number).completed) {
      completed++;
    }
  }

  return completed;
}

// ============================================
// LISTEN FOR PROGRESS UPDATES
// ============================================

export function subscribeToProgress(callback) {
  window.addEventListener(
    PROGRESS_EVENT,
    callback
  );

  window.addEventListener(
    "storage",
    callback
  );

  return () => {
    window.removeEventListener(
      PROGRESS_EVENT,
      callback
    );

    window.removeEventListener(
      "storage",
      callback
    );
  };
}
