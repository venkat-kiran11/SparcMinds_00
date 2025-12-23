// ============================================================================
// QUIZ SYSTEM - VISUAL ARCHITECTURE & COMPONENT HIERARCHY
// ============================================================================

/*
┌─────────────────────────────────────────────────────────────────────────┐
│                        COMPONENT HIERARCHY                               │
└─────────────────────────────────────────────────────────────────────────┘

App
└── Route: /devops-daywise
    └── Daywise (Main Component)
        ├── Header
        │   ├── Logo
        │   ├── Search Bar
        │   └── User Avatar
        │
        ├── Main Content Area
        │   ├── Sidebar
        │   │   ├── Progress Bar
        │   │   ├── Day-wise Curriculum (collapsible)
        │   │   │   └── Day Items (1-54)
        │   │   │       └── Quiz Button ← User clicks here
        │   │   │
        │   │   └── Alternative Sections
        │   │       ├── Learning Resources
        │   │       ├── Assessments
        │   │       ├── Certification
        │   │       └── May Quiz Collection (new)
        │   │
        │   └── Course Content
        │       ├── Video Player
        │       ├── Lesson Description
        │       └── Complete Button
        │
        └── Quiz Modal (Conditional Render)
            └── QuizComponent ✨ (NEW)
                ├── Quiz Taking View
                │   ├── Header (Day Title)
                │   ├── Progress Bar
                │   ├── Question Display
                │   │   └── 4 Radio Button Options
                │   └── Navigation Buttons
                │       ├── Previous (conditional)
                │       ├── Next (conditional)
                │       └── Submit (last question only)
                │
                └── Results View (after submit)
                    ├── Score Display
                    │   ├── Large Score (7/10)
                    │   └── Percentage (70%)
                    ├── Success/Fail Message
                    ├── Question Review
                    │   └── For each question:
                    │       ├── Question Text
                    │       ├── Your Answer
                    │       ├── Correct Answer
                    │       └── Status (✓/✗)
                    └── Action Buttons
                        ├── Retake Quiz
                        └── Close
*/

// ============================================================================
// DATA FLOW DIAGRAM
// ============================================================================

/*
┌─────────────────────────────────────────────────────────────────────────┐
│                          DATA FLOW                                       │
└─────────────────────────────────────────────────────────────────────────┘

USER INTERACTION LAYER:
  User clicks Quiz button on Day 1
  └─→ openQuiz({ day: 1, title: "What is DevOps?" })
      └─→ setQuizForDay()
      └─→ setQuizOpen(true)

COMPONENT LAYER:
  Daywise component renders quiz modal
  └─→ Import quizData from quizData.ts
  └─→ getQuizByDay(1) returns QuizData object
  └─→ Pass to QuizComponent as prop

QUIZ COMPONENT LAYER:
  QuizComponent({ quiz, onClose, onComplete })
  ├─→ Initialize state:
  │   ├─ currentQuestionIndex = 0
  │   ├─ selectedAnswers = new Map()
  │   ├─ quizSubmitted = false
  │   └─ score = 0
  │
  └─→ Display Question 1 of 5
      ├─ Render question text
      ├─ Render 4 options with radio buttons
      └─ Disable Next button (until answer selected)

USER SELECTS ANSWER:
  User clicks radio button for Option B
  └─→ handleSelectAnswer(1) // index 1 = Option B
      └─→ selectedAnswers.set(questionId, 1)
          └─→ Next button becomes enabled

USER CLICKS NEXT:
  └─→ handleNext()
      └─→ currentQuestionIndex = 1
          └─→ Re-render with Question 2

... REPEAT for Questions 3, 4 ...

USER REACHES QUESTION 5 (LAST):
  └─→ Submit button appears instead of Next

USER CLICKS SUBMIT:
  └─→ handleSubmit()
      ├─→ Calculate results:
      │   └─ For each question:
      │      ├─ selectedAnswer = selectedAnswers.get(questionId)
      │      ├─ correctAnswer = question.correctAnswer
      │      └─ isCorrect = (selectedAnswer === correctAnswer)
      │
      ├─→ Count correct: score = 7
      ├─→ Store results: quizResults = [...]
      ├─→ setQuizSubmitted(true)
      │
      └─→ Call onComplete()
          └─→ handleQuizComplete() in Daywise
              └─→ handleMarkComplete(dayNumber)
                  └─→ Supabase.upsert('course_progress')
                      └─→ Update completedDays Set
                          └─→ Progress bar increases

SHOW RESULTS:
  QuizComponent renders Results View
  ├─→ Show Score: 7/10 (70%)
  ├─→ Show Success Message: "Great job! You passed! 🎉"
  ├─→ Show Answer Review:
  │   ├─ Q1: ✓ Correct (green)
  │   ├─ Q2: ✗ Incorrect (red)
  │   ├─ Q3: ✓ Correct (green)
  │   └─ ...
  └─→ Show Buttons: [Retake] [Close]

USER CLICKS CLOSE:
  └─→ closeQuiz()
      ├─→ setQuizOpen(false)
      └─→ Day marked complete in progress bar ✓
          └─→ Progress: "2 of 54 Complete (4%)"
*/

// ============================================================================
// STATE MACHINE DIAGRAM
// ============================================================================

/*
                    QUIZ STATES

    ┌──────────────────────────────────────┐
    │     Quiz Not Started                 │
    │  quizOpen = false                    │
    │  quizForDay = null                   │
    └──────────────────────────────────────┘
                    │
                    │ User clicks Quiz button
                    ↓
    ┌──────────────────────────────────────┐
    │     Quiz Modal Open                  │
    │  quizOpen = true                     │
    │  quizForDay = { day, title }        │
    └──────────────────────────────────────┘
                    │
                    │ QuizComponent loads
                    ↓
    ┌──────────────────────────────────────┐
    │     Question Display                 │
    │  currentQuestionIndex = 0             │
    │  quizSubmitted = false                │
    ├──────────────────────────────────────┤
    │ User selects answer, clicks Next     │
    └──────────────────────────────────────┘
                    │
                    │ Navigate through questions
                    ↓
    ┌──────────────────────────────────────┐
    │     Last Question                    │
    │  currentQuestionIndex = 4 (Q5)       │
    │  Show Submit button                  │
    └──────────────────────────────────────┘
                    │
                    │ User clicks Submit
                    ↓
    ┌──────────────────────────────────────┐
    │     Calculate Score                  │
    │  score = 7 (out of 10)               │
    │  quizResults = [...]                 │
    └──────────────────────────────────────┘
                    │
                    ↓
    ┌──────────────────────────────────────┐
    │     Show Results                     │
    │  quizSubmitted = true                │
    │  Display: 7/10 (70%)                │
    │  Show answer review                  │
    └──────────────────────────────────────┘
                    │
         ┌──────────┴──────────┐
         │                      │
    User clicks Close      User clicks Retake
         │                      │
         ↓                      ↓
    closeQuiz()           resetQuiz()
    Mark day complete     Reset state
    │                     currentQuestionIndex = 0
    │                     selectedAnswers.clear()
    ↓                     quizSubmitted = false
    Back to Course        │
    Quiz closed           ↓
                          Show Question 1 again
                          Ready for retake
*/

// ============================================================================
// COMPONENT PROPS & STATE FLOW
// ============================================================================

/*
DAY-WISE COMPONENT (Parent)
┌─────────────────────────────────────────────────────────────────┐
│ State:                                                          │
│   - quizOpen: boolean                                          │
│   - quizForDay: { day, title } | null                         │
│   - completedDays: Set<number>                                │
│   - selectedDay: { day, title }                               │
│   - completedCount: number                                    │
│                                                                 │
│ Handlers:                                                      │
│   - openQuiz(day) → setQuizForDay, setQuizOpen(true)         │
│   - closeQuiz() → setQuizOpen(false), setQuizForDay(null)    │
│   - handleQuizComplete() → handleMarkComplete(day)           │
│   - handleMarkComplete(day) → Update Supabase                │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ Pass quiz data
                            ↓
QUIZ COMPONENT (Child)
┌─────────────────────────────────────────────────────────────────┐
│ Props:                                                          │
│   - quiz: QuizData                                            │
│   - onClose: () => void                                       │
│   - onComplete: () => Promise<void>                           │
│                                                                │
│ State:                                                         │
│   - currentQuestionIndex: number (0-4)                       │
│   - selectedAnswers: Map<id, index>                          │
│   - quizSubmitted: boolean                                   │
│   - quizResults: QuizResult[]                                │
│   - score: number                                            │
│                                                                │
│ Handlers:                                                      │
│   - handleSelectAnswer(optionIndex)                          │
│   - handleNext()                                              │
│   - handlePrevious()                                          │
│   - handleSubmit() → calls onComplete()                      │
│   - resetQuiz()                                              │
│                                                                │
│ Computed:                                                      │
│   - currentQuestion = quiz.questions[currentQuestionIndex]   │
│   - isAnswered = selectedAnswers.has(currentQuestion.id)    │
│   - isLastQuestion = currentQuestionIndex === length - 1    │
│   - isFirstQuestion = currentQuestionIndex === 0             │
└─────────────────────────────────────────────────────────────────┘
*/

// ============================================================================
// ANSWER VALIDATION LOGIC
// ============================================================================

/*
When user submits quiz:

FOR EACH question in quiz.questions:
  ┌─────────────────────────────────────────────────┐
  │ selectedIndex = selectedAnswers.get(question.id)│
  │ correctIndex = question.correctAnswer           │
  │                                                 │
  │ if selectedIndex === correctIndex:             │
  │   ✓ isCorrect = true                           │
  │   score++                                       │
  │ else:                                           │
  │   ✗ isCorrect = false                          │
  │                                                 │
  │ Store in quizResults array                      │
  └─────────────────────────────────────────────────┘

Final Score Calculation:
  score = 7
  totalQuestions = 10
  percentage = (7 / 10) * 100 = 70%
  
Display Logic:
  if percentage >= 70:
    Show GREEN header: "Great job! You passed! 🎉"
  else:
    Show RED header: "Don't worry! Review the material..."
*/

// ============================================================================
// FILE DEPENDENCIES
// ============================================================================

/*
DEPENDENCY TREE:

App
  ├── routes
  │   └── /devops-daywise
  │       └── DevopsDaywise.tsx
  │           ├── imports:
  │           │   ├── React (useState, useEffect)
  │           │   ├── lucide-react icons
  │           │   ├── QuizComponent ✨ NEW
  │           │   ├── quizData (getQuizByDay) ✨ NEW
  │           │   ├── react-router-dom (useNavigate)
  │           │   └── @supabase/supabase-js
  │           │
  │           └── renders:
  │               └── QuizComponent (when quizOpen)
  │                   │
  │                   └── imports:
  │                       ├── React (useState)
  │                       ├── lucide-react icons
  │                       └── (QuizData, QuizQuestion types)
  │
  └── data/
      └── quizData.ts ✨ NEW
          ├── exports:
          │   ├── devopsQuizzes (object)
          │   ├── getQuizByDay (function)
          │   └── QuizData interface
          │
          └── uses:
              └── sample quiz content

DATABASE:
  Supabase
  └── course_progress table
      ├── day (int)
      ├── completed (boolean)
      └── timestamp
*/

// ============================================================================
// QUIZ PROGRESSION TIMELINE
// ============================================================================

/*
TIME        EVENT                           STATE CHANGES
─────────────────────────────────────────────────────────────────────
T0          User clicks Quiz button         quizOpen=true, quizForDay={1,"..."}
T1          Component loads                 Fetch quizData
T2          Question 1 renders              currentQuestionIndex=0
T3          User selects Option B           selectedAnswers.set(1,1)
T4          User clicks Next                currentQuestionIndex=1
T5          Question 2 renders              Display new question
...         ... user answers questions ...  Add answers to Map
T20         User on Question 5              currentQuestionIndex=4
T21         User selects answer             selectedAnswers.set(5,3)
T22         User clicks Submit              Call handleSubmit()
T23         Calculate results               score=7, quizResults=[...]
T24         Set submitted flag              quizSubmitted=true
T25         Call onComplete                 handleQuizComplete()
T26         Mark day complete               handleMarkComplete(1)
T27         Update Supabase                 course_progress upsert
T28         Results view renders            Display 7/10 (70%)
T29         User reads feedback             Sees correct/wrong answers
T30         User clicks Close               closeQuiz()
T31         Mark day 1 complete ✓           Progress bar increases
T32         Back to course view             Ready for Day 2 quiz

Total time: ~30 seconds to 2 minutes depending on user speed
*/

// ============================================================================
// ERROR HANDLING FLOW
// ============================================================================

/*
SCENARIO 1: Quiz not found for day
  └─→ getQuizByDay(99) returns undefined
      └─→ Render fallback message
          └─→ "Quiz Not Available - Check back later"
              └─→ Close button takes user back

SCENARIO 2: User doesn't answer last question
  └─→ isAnswered = false
      └─→ Submit button disabled
          └─→ "Please select an answer" message

SCENARIO 3: Supabase connection fails on mark complete
  └─→ try/catch in handleMarkComplete()
      └─→ Revert optimistic state update
          └─→ Show error toast (future: add toast notifications)

SCENARIO 4: User closes browser mid-quiz
  └─→ Local state lost (no persistence)
      └─→ Must retake from beginning (enhancement: add persistence)

SCENARIO 5: Quiz data corrupts
  └─→ TypeScript type checking prevents
      └─→ Type mismatch would cause compile error
*/

// ============================================================================
// FUTURE ENHANCEMENT POSSIBILITIES
// ============================================================================

/*
1. PERSISTENCE:
   - Save quiz state to localStorage
   - Resume mid-quiz if user closes browser
   - Show "Resume Quiz" button

2. TIME LIMITS:
   - Add countdown timer
   - Auto-submit on time expire
   - Store time taken per quiz

3. ANALYTICS:
   - Track attempt count
   - Store all attempt results in DB
   - Generate performance reports
   - Show trends over time

4. GAMIFICATION:
   - Add badges for 100% score
   - Leaderboard of top scorers
   - Streak counter for consecutive passes
   - Points system

5. DIFFICULTY SCALING:
   - Easy/Medium/Hard variants
   - Adaptive difficulty based on performance
   - Different questions per user level

6. QUESTION RANDOMIZATION:
   - Shuffle answer options
   - Shuffle question order
   - Different questions each attempt

7. FEEDBACK SYSTEM:
   - Detailed explanations for correct answers
   - Resources to learn more
   - Common mistake explanations
   - Links to lesson content

8. PROCTORING:
   - Camera monitoring (advanced)
   - Plagiarism detection
   - Time tracking per question
   - Multiple choice lock-in
*/

// ============================================================================
// QUICK TROUBLESHOOTING GUIDE
// ============================================================================

/*
Problem: Quiz not appearing
Solution:
  1. Check quizForDay state is set
  2. Verify quizOpen = true
  3. Check browser console for errors
  4. Verify QuizComponent import path

Problem: Score calculation wrong
Solution:
  1. Check correctAnswer indices (0-3)
  2. Verify selectedAnswers Map populated
  3. Log quiz data to console
  4. Verify question IDs are unique

Problem: Day not marked complete
Solution:
  1. Check Supabase connection
  2. Verify API response in Network tab
  3. Check completedDays Set updated
  4. Clear browser cache and retry

Problem: Button states wrong
Solution:
  1. Check isAnswered computation
  2. Verify selectedAnswers has question ID
  3. Check isLastQuestion logic
  4. Check button disabled props

Problem: Styling looks broken
Solution:
  1. Clear browser cache
  2. Verify Tailwind CSS loaded
  3. Check for conflicting CSS classes
  4. Inspect element in DevTools
*/

export {};  // TypeScript file marker
