
import { Routes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import Home from "./components/Home";

// ============================================
// PROJECT 01
// ============================================

// Lesson
import Module01 from "./components/Module01";
import Learn01 from "./components/Learn01";
import Examples01 from "./components/Examples01";
import Practice01 from "./components/Practice01";
import LessonComplete01 from "./components/LessonComplete01";

// Homework
import Homework01 from "./components/Homework01";
import HomeworkTeams from "./components/HomeworkTeams";
import HomeworkEmail from "./components/HomeworkEmail";
import HomeworkCalendar from "./components/HomeworkCalendar";

// ============================================
// PROJECT 02
// ============================================

// Lesson
import Module02 from "./components/Module02";
import Learn02 from "./components/Learn02";
import Examples02 from "./components/Examples02";
import Practice02 from "./components/Practice02";
import LessonComplete02 from "./components/LessonComplete02";

// Homework
import Homework02 from "./components/Homework02";
import HomeworkTeams02 from "./components/HomeworkTeams02";
import HomeworkEmail02 from "./components/HomeworkEmail02";
import HomeworkCalendar02 from "./components/HomeworkCalendar02";

// ============================================
// PROJECT 03
// ============================================

// Lesson
import Module03 from "./components/Module03";
import Learn03 from "./components/Learn03";
import Examples03 from "./components/Examples03";
import Practice03 from "./components/Practice03";
import LessonComplete03 from "./components/LessonComplete03";

// Homework
import Homework03 from "./components/Homework03";
import HomeworkTeams03 from "./components/HomeworkTeams03";
import HomeworkEmail03 from "./components/HomeworkEmail03";
import HomeworkCalendar03 from "./components/HomeworkCalendar03";
import HomeworkWriting03 from "./components/HomeworkWriting03";
import HomeworkComplete03 from "./components/HomeworkComplete03";

// ============================================
// PROJECT 04
// ============================================

// Lesson
import Module04 from "./components/Module04";
import Learn04 from "./components/Learn04";
import Examples04 from "./components/Examples04";
import Practice04 from "./components/Practice04";
import LessonComplete04 from "./components/LessonComplete04";

// Homework
import Homework04 from "./components/Homework04";
import HomeworkPacking04 from "./components/HomeworkPacking04";
import HomeworkArrival04 from "./components/HomeworkArrival04";
import HomeworkMeeting04 from "./components/HomeworkMeeting04";
import HomeworkEmail04 from "./components/HomeworkEmail04";

// ============================================
// PROJECT 05
// ============================================

// Lesson
import Module05 from "./components/Module05";
import Learn05 from "./components/Learn05";
import Examples05 from "./components/Examples05";
import Practice05 from "./components/Practice05";
import LessonComplete05 from "./components/LessonComplete05";

// Homework
import Homework05 from "./components/Homework05";
import HomeworkRobots05 from "./components/HomeworkRobots05";
import HomeworkMeeting05 from "./components/HomeworkMeeting05";
import HomeworkReport05 from "./components/HomeworkReport05";
import HomeworkRecommendation05 from "./components/HomeworkRecommendation05";
import HomeworkComplete05 from "./components/HomeworkComplete05";

// ============================================
// PROJECT 06
// ============================================

// Lesson
import Module06 from "./components/Module06";
import Learn06 from "./components/Learn06";
import Examples06 from "./components/Examples06";
import Practice06 from "./components/Practice06";
import LessonComplete06 from "./components/LessonComplete06";

// Homework
import Homework06 from "./components/Homework06";
import HomeworkMachines06 from "./components/HomeworkMachines06";
import HomeworkMeeting06 from "./components/HomeworkMeeting06";
import HomeworkReport06 from "./components/HomeworkReport06";
import HomeworkRecommendation06 from "./components/HomeworkRecommendation06";
import HomeworkComplete06 from "./components/HomeworkComplete06";

// ============================================
// PROJECT 07
// ============================================

// Lesson
import Module07 from "./components/Module07";
import Learn07 from "./components/Learn07";
import Examples07 from "./components/Examples07";
import Practice07 from "./components/Practice07";
import LessonComplete07 from "./components/LessonComplete07";

// Homework
import Homework07 from "./components/Homework07";
import HomeworkDrawings07 from "./components/HomeworkDrawings07";
import HomeworkComments07 from "./components/HomeworkComments07";
import HomeworkUpdate07 from "./components/HomeworkUpdate07";
import HomeworkFinal07 from "./components/HomeworkFinal07";
import HomeworkComplete07 from "./components/HomeworkComplete07";

// ============================================
// PROJECT 08
// ============================================

// Lesson
import Module08 from "./components/Module08";
import Learn08 from "./components/Learn08";
import Examples08 from "./components/Examples08";
import Practice08 from "./components/Practice08";
import LessonComplete08 from "./components/LessonComplete08";

// Homework
import Homework08 from "./components/Homework08";
import HomeworkProgress08 from "./components/HomeworkProgress08";
import HomeworkConversation08 from "./components/HomeworkConversation08";
import HomeworkUpdate08 from "./components/HomeworkUpdate08";
import HomeworkComplete08 from "./components/HomeworkComplete08";

// ============================================
// APP ROUTES
// ============================================

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* ============================================
            PROJECT 01 — LESSON
            ============================================ */}

        <Route path="/project01" element={<Module01 />} />
        <Route path="/project01/grammar" element={<Learn01 />} />
        <Route path="/project01/examples" element={<Examples01 />} />
        <Route path="/project01/practice" element={<Practice01 />} />
        <Route
          path="/project01/complete"
          element={<LessonComplete01 />}
        />

        {/* PROJECT 01 — HOMEWORK */}

        <Route path="/project01/homework" element={<Homework01 />} />
        <Route path="/project01/homework/teams" element={<HomeworkTeams />} />
        <Route path="/project01/homework/email" element={<HomeworkEmail />} />
        <Route path="/project01/homework/calendar" element={<HomeworkCalendar />} />

        {/* ============================================
            PROJECT 02 — LESSON
            ============================================ */}

        <Route path="/project02" element={<Module02 />} />
        <Route path="/project02/grammar" element={<Learn02 />} />
        <Route path="/project02/examples" element={<Examples02 />} />
        <Route path="/project02/practice" element={<Practice02 />} />
        <Route
          path="/project02/complete"
          element={<LessonComplete02 />}
        />

        {/* PROJECT 02 — HOMEWORK */}

        <Route path="/project02/homework" element={<Homework02 />} />
        <Route path="/project02/homework/teams" element={<HomeworkTeams02 />} />
        <Route path="/project02/homework/email" element={<HomeworkEmail02 />} />
        <Route path="/project02/homework/calendar" element={<HomeworkCalendar02 />} />

        {/* ============================================
            PROJECT 03 — LESSON
            ============================================ */}

        <Route path="/project03" element={<Module03 />} />
        <Route path="/project03/grammar" element={<Learn03 />} />
        <Route path="/project03/examples" element={<Examples03 />} />
        <Route path="/project03/practice" element={<Practice03 />} />
        <Route
          path="/project03/complete"
          element={<LessonComplete03 />}
        />

        {/* PROJECT 03 — HOMEWORK */}

        <Route path="/project03/homework" element={<Homework03 />} />
        <Route path="/project03/homework/teams" element={<HomeworkTeams03 />} />
        <Route path="/project03/homework/email" element={<HomeworkEmail03 />} />
        <Route path="/project03/homework/calendar" element={<HomeworkCalendar03 />} />
        <Route path="/project03/homework/writing" element={<HomeworkWriting03 />} />
        <Route
          path="/project03/homework/complete"
          element={<HomeworkComplete03 />}
        />

        {/* ============================================
            PROJECT 04 — LESSON
            ============================================ */}

        <Route path="/project04" element={<Module04 />} />
        <Route path="/project04/grammar" element={<Learn04 />} />
        <Route path="/project04/examples" element={<Examples04 />} />
        <Route path="/project04/practice" element={<Practice04 />} />
        <Route
          path="/project04/complete"
          element={<LessonComplete04 />}
        />

        {/* PROJECT 04 — HOMEWORK */}

        <Route path="/project04/homework" element={<Homework04 />} />
        <Route
          path="/project04/homework/packing"
          element={<HomeworkPacking04 />}
        />
        <Route
          path="/project04/homework/arrival"
          element={<HomeworkArrival04 />}
        />
        <Route
          path="/project04/homework/meeting"
          element={<HomeworkMeeting04 />}
        />
        <Route
          path="/project04/homework/email"
          element={<HomeworkEmail04 />}
        />

        {/* ============================================
            PROJECT 05 — LESSON
            ============================================ */}

        <Route path="/project05" element={<Module05 />} />
        <Route path="/project05/grammar" element={<Learn05 />} />
        <Route path="/project05/examples" element={<Examples05 />} />
        <Route path="/project05/practice" element={<Practice05 />} />
        <Route
          path="/project05/complete"
          element={<LessonComplete05 />}
        />

        {/* PROJECT 05 — HOMEWORK */}

        <Route path="/project05/homework" element={<Homework05 />} />
        <Route
          path="/project05/homework/robots"
          element={<HomeworkRobots05 />}
        />
        <Route
          path="/project05/homework/meeting"
          element={<HomeworkMeeting05 />}
        />
        <Route
          path="/project05/homework/report"
          element={<HomeworkReport05 />}
        />
        <Route
          path="/project05/homework/recommendation"
          element={<HomeworkRecommendation05 />}
        />
        <Route
          path="/project05/homework/complete"
          element={<HomeworkComplete05 />}
        />

        {/* ============================================
            PROJECT 06 — LESSON
            ============================================ */}

        <Route path="/project06" element={<Module06 />} />
        <Route path="/project06/grammar" element={<Learn06 />} />
        <Route path="/project06/examples" element={<Examples06 />} />
        <Route path="/project06/practice" element={<Practice06 />} />
        <Route
          path="/project06/complete"
          element={<LessonComplete06 />}
        />

        {/* PROJECT 06 — HOMEWORK */}

        <Route path="/project06/homework" element={<Homework06 />} />
        <Route
          path="/project06/homework/machines"
          element={<HomeworkMachines06 />}
        />
        <Route
          path="/project06/homework/meeting"
          element={<HomeworkMeeting06 />}
        />
        <Route
          path="/project06/homework/report"
          element={<HomeworkReport06 />}
        />
        <Route
          path="/project06/homework/recommendation"
          element={<HomeworkRecommendation06 />}
        />
        <Route
          path="/project06/homework/complete"
          element={<HomeworkComplete06 />}
        />

        {/* ============================================
            PROJECT 07 — LESSON
            ============================================ */}

        <Route path="/project07" element={<Module07 />} />
        <Route path="/project07/grammar" element={<Learn07 />} />
        <Route path="/project07/examples" element={<Examples07 />} />
        <Route path="/project07/practice" element={<Practice07 />} />
        <Route
          path="/project07/complete"
          element={<LessonComplete07 />}
        />

        {/* PROJECT 07 — HOMEWORK */}

        <Route path="/project07/homework" element={<Homework07 />} />
        <Route
          path="/project07/homework/drawings"
          element={<HomeworkDrawings07 />}
        />
        <Route
          path="/project07/homework/comments"
          element={<HomeworkComments07 />}
        />
        <Route
          path="/project07/homework/update"
          element={<HomeworkUpdate07 />}
        />
        <Route
          path="/project07/homework/final"
          element={<HomeworkFinal07 />}
        />
        <Route
          path="/project07/homework/complete"
          element={<HomeworkComplete07 />}
        />

        {/* ============================================
            PROJECT 08 — LESSON
            ============================================ */}

        <Route path="/project08" element={<Module08 />} />
        <Route path="/project08/grammar" element={<Learn08 />} />
        <Route path="/project08/examples" element={<Examples08 />} />
        <Route path="/project08/practice" element={<Practice08 />} />
        <Route
          path="/project08/complete"
          element={<LessonComplete08 />}
        />

        {/* PROJECT 08 — HOMEWORK */}

        <Route
          path="/project08/homework"
          element={<Homework08 />}
        />
        <Route
          path="/project08/homework/progress"
          element={<HomeworkProgress08 />}
        />
        <Route
  path="/project08/homework/conversation"
  element={<HomeworkConversation08 />}
/>
<Route
  path="/project08/homework/update"
  element={<HomeworkUpdate08 />}

/><Route
  path="/project08/homework/complete"
  element={<HomeworkComplete08 />}
/>
      </Routes>
    </>
  );
}
