

"use client";


import { useEffect, useMemo, useState, type FormEvent } from "react";


type Transaction = {
  id: number;
  type: "Ingreso" | "Gasto";
  description: string;
  category: string;
  amount: number;
  date: string;
};


type Budget = {
  category: string;
  limit: number;
};


type Goal = {
  id: number;
  name: string;
  target: number;
  saved: number;
};


type CalendarEvent = {
  id: number;
  title: string;
  date: string;
  time: string;
  category: string;
  notes: string;
};

type Habit = {
  id: number;
  name: string;
  completedDates: string[];
};

type QuickNote = { id: number; title: string; content: string; updatedAt: string };

type GradeEvaluation = { id: number; title: string; grade: number; date: string; notes: string };
type GradeComponent = { id: number; name: string; weight: number; evaluations: GradeEvaluation[] };
type SchoolSubject = { id: number; name: string; period: string; target: number; components: GradeComponent[] };
type AttendanceRecord = { id: number; subjectId: number; date: string; status: "Presente" | "Ausente" | "Tarde"; notes: string };
type StudyCard = { id: number; subject: string; front: string; back: string };
type StudyCompetency = { id: number; subjectId: number; name: string; level: number; notes: string };
type StudyProject = { id: number; title: string; subject: string; dueDate: string; status: string; teammates: string; notes: string };
type ClassSlot = { id: number; day: string; subject: string; start: string; end: string; room: string; teacher: string };
type PersonalGoal = { id: number; title: string; area: string; targetDate: string; progress: number; notes: string };
type WorkoutEntry = { id: number; date: string; activity: string; minutes: number; intensity: string; notes: string };
type FlightEntry = { id: number; date: string; activity: string; hours: number; category: string; notes: string };

type PersonalTask = {
  id: number;
  title: string;
  notes: string;
  category: string;
  dueDate: string;
  priority: "Alta" | "Media" | "Baja";
  completed: boolean;
};


const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Finanzas", icon: "💰" },
  { name: "Organización", icon: "📅" },
  { name: "Estudios", icon: "📚" },
  { name: "Fitness", icon: "💪" },
  { name: "Aviation Center", icon: "✈️" },
  { name: "Mi espacio", icon: "🪐" },
  { name: "Bad Bunny Corner", icon: "🎵" },
  { name: "F1 Zone", icon: "🏎️" },
  { name: "Estadísticas", icon: "📊" },
];


const categories = [
  "Alimentación",
  "Transporte",
  "Educación",
  "Entretenimiento",
  "Salud",
  "Compras",
  "Salario",
  "Ahorros",
  "Regalos",
  "Otros",
];


const money = (value: number) =>
  value.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });


const today = () => new Date().toLocaleDateString("en-CA");


export default function Home() {
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [dailyMood, setDailyMood] = useState("Con energía");
  const [memoryPhotos, setMemoryPhotos] = useState<{id:number;date:string;caption:string;src:string}[]>([]);
  const [memoryCaption, setMemoryCaption] = useState("");
  const [f1LiveCalendar, setF1LiveCalendar] = useState<any[]>([]);
  const [f1DriverStandings, setF1DriverStandings] = useState<any[]>([]);
  const [f1ConstructorStandings, setF1ConstructorStandings] = useState<any[]>([]);
  const [f1LiveLoading, setF1LiveLoading] = useState(false);
  const [f1LiveError, setF1LiveError] = useState("");
  const [f1LastUpdated, setF1LastUpdated] = useState("");
  const [favoriteSongs, setFavoriteSongs] = useState<string[]>([]);
  const [badBunnyTab, setBadBunnyTab] = useState("Para hoy");
  const [f1Tab, setF1Tab] = useState("Race Weekend");
  const [f1RaceName, setF1RaceName] = useState("");
  const [f1RaceDate, setF1RaceDate] = useState(today());
  const [f1RaceCircuit, setF1RaceCircuit] = useState("");
  const [f1RaceStatus, setF1RaceStatus] = useState("Pendiente");
  const [f1Results, setF1Results] = useState<{id:number;grandPrix:string;date:string;driver:string;position:string;points:number}[]>([]);
  const [f1Driver, setF1Driver] = useState("Max Verstappen");
  const [f1Position, setF1Position] = useState("1");
  const [f1Points, setF1Points] = useState("25");
  const [f1GrandPrix, setF1GrandPrix] = useState("");
  const [spaceNote, setSpaceNote] = useState("");
  const [spaceNickname, setSpaceNickname] = useState("");
  const [badBunnyHistory, setBadBunnyHistory] = useState<{date:string;songs:string[]}[]>([]);
  const [financeTab, setFinanceTab] = useState("Resumen");


  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [tasks, setTasks] = useState<PersonalTask[]>([]);
  const [subjects, setSubjects] = useState<SchoolSubject[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null);
  const [subjectName, setSubjectName] = useState("");
  const [subjectPeriod, setSubjectPeriod] = useState("Periodo 1");
  const [subjectTarget, setSubjectTarget] = useState("3");
  const [componentName, setComponentName] = useState("");
  const [componentWeight, setComponentWeight] = useState("60");
  const [evaluationTitle, setEvaluationTitle] = useState("");
  const [evaluationGrade, setEvaluationGrade] = useState("3");
  const [evaluationDate, setEvaluationDate] = useState(today());
  const [evaluationNotes, setEvaluationNotes] = useState("");
  const [simulatedGrade, setSimulatedGrade] = useState("3.5");
  const [simulatedWeight, setSimulatedWeight] = useState("20");
  const [simulatedComponentId, setSimulatedComponentId] = useState(0);
  const [studyStage, setStudyStage] = useState("Colegio");
  const [studyTab, setStudyTab] = useState("Dashboard");
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [studyCards, setStudyCards] = useState<StudyCard[]>([]);
  const [competencies, setCompetencies] = useState<StudyCompetency[]>([]);
  const [studyProjects, setStudyProjects] = useState<StudyProject[]>([]);
  const [classSchedule, setClassSchedule] = useState<ClassSlot[]>([]);
  const [scheduleDay, setScheduleDay] = useState("Lunes");
  const [scheduleSubject, setScheduleSubject] = useState("");
  const [scheduleStart, setScheduleStart] = useState("07:00");
  const [scheduleEnd, setScheduleEnd] = useState("08:00");
  const [scheduleRoom, setScheduleRoom] = useState("");
  const [scheduleTeacher, setScheduleTeacher] = useState("");
  const [scheduleNow, setScheduleNow] = useState(new Date());
  const [attendanceSubject, setAttendanceSubject] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceRecord["status"]>("Presente");
  const [cardSubject, setCardSubject] = useState("");
  const [cardFront, setCardFront] = useState("");
  const [cardBack, setCardBack] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectSubject, setProjectSubject] = useState("");
  const [projectDue, setProjectDue] = useState(today());
  const [projectTeammates, setProjectTeammates] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [competencyName, setCompetencyName] = useState("");
  const [competencyLevel, setCompetencyLevel] = useState("3");
  const [calculatorTarget, setCalculatorTarget] = useState("3");
  const [calculatorWeight, setCalculatorWeight] = useState("30");
  const [calculatorCurrent, setCalculatorCurrent] = useState("2.8");
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const [personalGoals, setPersonalGoals] = useState<PersonalGoal[]>([]);
  const [goalTitle, setGoalTitle] = useState("");
  const [goalArea, setGoalArea] = useState("Personal");
  const [goalDate, setGoalDate] = useState(today());
  const [goalNotes, setGoalNotes] = useState("");
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);
  const [workoutActivity, setWorkoutActivity] = useState("Entrenamiento");
  const [workoutMinutes, setWorkoutMinutes] = useState("30");
  const [workoutIntensity, setWorkoutIntensity] = useState("Media");
  const [flightEntries, setFlightEntries] = useState<FlightEntry[]>([]);
  const [flightActivity, setFlightActivity] = useState("Estudio teórico");
  const [flightHours, setFlightHours] = useState("1");
  const [flightCategory, setFlightCategory] = useState("Teoría");
  const [flightNotes, setFlightNotes] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [quickNotes, setQuickNotes] = useState<QuickNote[]>([]);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [calendarView, setCalendarView] = useState<"Mes" | "Semana">("Mes");
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState(today());
  const [eventTime, setEventTime] = useState("08:00");
  const [eventCategory, setEventCategory] = useState("Tarea y Entrega");
  const [eventNotes, setEventNotes] = useState("");
  const [habitName, setHabitName] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [pomodoroMinutes, setPomodoroMinutes] = useState(25);
  const [pomodoroSeconds, setPomodoroSeconds] = useState(25 * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState(false);
  const [pomodoroEndAt, setPomodoroEndAt] = useState<number | null>(null);
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [notifiedEventIds, setNotifiedEventIds] = useState<number[]>([]);


  const [type, setType] = useState<"Ingreso" | "Gasto">("Gasto");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Alimentación");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today());


  const [budgetCategory, setBudgetCategory] = useState("Alimentación");
  const [budgetAmount, setBudgetAmount] = useState("");


  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [contributions, setContributions] = useState<Record<number, string>>({});


  const [filterCategory, setFilterCategory] = useState("Todas");
  const [filterType, setFilterType] = useState("Todos");


  const [taskTitle, setTaskTitle] = useState("");
  const [taskNotes, setTaskNotes] = useState("");
  const [taskCategory, setTaskCategory] = useState("Personal");
  const [taskDueDate, setTaskDueDate] = useState(today());
  const [taskPriority, setTaskPriority] = useState<PersonalTask["priority"]>("Media");
  const [taskFilter, setTaskFilter] = useState("Pendientes");
  const [taskPriorityFilter, setTaskPriorityFilter] = useState("Todas");
  const [taskSearch, setTaskSearch] = useState("");


  useEffect(() => {
    let cancelled = false;
    const loadF1 = async () => {
      setF1LiveLoading(true);
      setF1LiveError("");
      try {
        const base = "https://api.jolpi.ca/ergast/f1";
        const [calendar, drivers, teams] = await Promise.all([
          fetch(`${base}/current/races/?limit=100`),
          fetch(`${base}/current/driverstandings/?limit=100`),
          fetch(`${base}/current/constructorstandings/?limit=100`),
        ]);
        if (!calendar.ok || !drivers.ok || !teams.ok) throw new Error("F1 data unavailable");
        const [c, d, t] = await Promise.all([calendar.json(), drivers.json(), teams.json()]);
        if (cancelled) return;
        setF1LiveCalendar(c?.MRData?.RaceTable?.Races || []);
        setF1DriverStandings(d?.MRData?.StandingsTable?.StandingsLists?.[0]?.DriverStandings || []);
        setF1ConstructorStandings(t?.MRData?.StandingsTable?.StandingsLists?.[0]?.ConstructorStandings || []);
        setF1LastUpdated(new Date().toLocaleString("es-CO"));
      } catch {
        if (!cancelled) setF1LiveError("No pudimos conectar con la fuente de resultados. Intenta actualizar más tarde.");
      } finally {
        if (!cancelled) setF1LiveLoading(false);
      }
    };
    loadF1();
    const interval = window.setInterval(loadF1, 30 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  // Cargar todos los datos guardados desde el navegador
  useEffect(() => {
    try {
      const savedTransactions = localStorage.getItem("personal-hub-transactions");
      const savedBudgets = localStorage.getItem("personal-hub-budgets");
      const savedGoals = localStorage.getItem("personal-hub-goals");
      const savedTasks = localStorage.getItem("personal-hub-tasks");
      const savedEvents = localStorage.getItem("personal-hub-calendar-events");
      const savedHabits = localStorage.getItem("personal-hub-habits");
      const savedNotes = localStorage.getItem("personal-hub-quick-notes");
      const savedSubjects = localStorage.getItem("personal-hub-subjects");
      const savedAttendance = localStorage.getItem("personal-hub-attendance");
      const savedStudyCards = localStorage.getItem("personal-hub-study-cards");
      const savedCompetencies = localStorage.getItem("personal-hub-competencies");
      const savedStudyProjects = localStorage.getItem("personal-hub-study-projects");
      const savedSchedule = localStorage.getItem("personal-hub-class-schedule");
      const savedStudyStage = localStorage.getItem("personal-hub-study-stage");
      const savedPersonalGoals = localStorage.getItem("personal-hub-personal-goals");
      const savedWorkouts = localStorage.getItem("personal-hub-workouts");
      const savedFlightEntries = localStorage.getItem("personal-hub-flight-entries");
      const savedMood = localStorage.getItem("personal-hub-daily-mood");
      const savedMoodDate = localStorage.getItem("personal-hub-daily-mood-date");
      const savedFavoriteSongs = localStorage.getItem("personal-hub-bad-bunny-favorites");
      const savedF1Results = localStorage.getItem("personal-hub-f1-results");
      const savedF1Weekend = localStorage.getItem("personal-hub-f1-weekend");
      if(savedF1Weekend){const data=JSON.parse(savedF1Weekend);if(data){setF1RaceName(data.name||"");setF1RaceDate(data.date||today());setF1RaceCircuit(data.circuit||"");setF1RaceStatus(data.status||"Pendiente");}}
      const savedSpaceNote = localStorage.getItem("personal-hub-space-note");
      const savedSpaceNickname = localStorage.getItem("personal-hub-space-nickname");
      const savedMemoryPhotos = localStorage.getItem("personal-hub-memory-photos");
      if(savedMemoryPhotos){const photos=JSON.parse(savedMemoryPhotos);if(Array.isArray(photos))setMemoryPhotos(photos);} 
      const savedBadBunnyHistory = localStorage.getItem("personal-hub-bad-bunny-history");
      if (savedF1Results) { const data=JSON.parse(savedF1Results); if(Array.isArray(data)) setF1Results(data); }
      if (savedSpaceNote) setSpaceNote(savedSpaceNote);
      if (savedSpaceNickname) setSpaceNickname(savedSpaceNickname);
      if (savedBadBunnyHistory) { const data=JSON.parse(savedBadBunnyHistory); if(Array.isArray(data)) setBadBunnyHistory(data); }
      if (savedMoodDate === today() && savedMood) setDailyMood(savedMood);
      if (savedFavoriteSongs) { const data = JSON.parse(savedFavoriteSongs); if (Array.isArray(data)) setFavoriteSongs(data); }


      if (savedSubjects) {
        const data = JSON.parse(savedSubjects);
        if (Array.isArray(data)) setSubjects(data.map((subject: any) => ({
          ...subject,
          target: Number(subject.target) || 3,
          components: (Array.isArray(subject.components) ? subject.components : []).map((component: any) => ({
            ...component, weight: Number(component.weight) || 0,
            evaluations: (Array.isArray(component.evaluations) ? component.evaluations : []).map((evaluation: any) => ({ ...evaluation, grade: Number(evaluation.grade) }))
          }))
        })));
      }

      if (savedAttendance) { const data = JSON.parse(savedAttendance); if (Array.isArray(data)) setAttendance(data); }
      if (savedStudyCards) { const data = JSON.parse(savedStudyCards); if (Array.isArray(data)) setStudyCards(data); }
      if (savedCompetencies) { const data = JSON.parse(savedCompetencies); if (Array.isArray(data)) setCompetencies(data); }
      if (savedStudyProjects) { const data = JSON.parse(savedStudyProjects); if (Array.isArray(data)) setStudyProjects(data); }
      if (savedSchedule) { const data = JSON.parse(savedSchedule); if (Array.isArray(data)) setClassSchedule(data); }
      if (savedStudyStage) setStudyStage(savedStudyStage);
      if (savedPersonalGoals) { const data = JSON.parse(savedPersonalGoals); if (Array.isArray(data)) setPersonalGoals(data); }
      if (savedWorkouts) { const data = JSON.parse(savedWorkouts); if (Array.isArray(data)) setWorkouts(data); }
      if (savedFlightEntries) { const data = JSON.parse(savedFlightEntries); if (Array.isArray(data)) setFlightEntries(data); }

      if (savedTransactions) {
        const data = JSON.parse(savedTransactions);
        if (Array.isArray(data)) setTransactions(data);
      }


      if (savedBudgets) {
        const data = JSON.parse(savedBudgets);
        if (Array.isArray(data)) setBudgets(data);
      }


      if (savedGoals) {
        const data = JSON.parse(savedGoals);
        if (Array.isArray(data)) {
          setGoals(data.map((goal) => ({
            ...goal,
            target: Number(goal.target) || 0,
            saved: Number(goal.saved) || 0,
          })));
        }
      }


      if (savedEvents) {
        const data = JSON.parse(savedEvents);
        if (Array.isArray(data)) setCalendarEvents(data);
      }
      if (savedHabits) {
        const data = JSON.parse(savedHabits);
        if (Array.isArray(data)) setHabits(data);
      }
      if (savedNotes) {
        const data = JSON.parse(savedNotes);
        if (Array.isArray(data)) setQuickNotes(data);
      }

      if (savedTasks) {
        const data = JSON.parse(savedTasks);
        if (Array.isArray(data)) {
          setTasks(data.map((task) => ({
            ...task,
            notes: task.notes || "",
            category: task.category || "Personal",
            priority: task.priority || "Media",
            completed: Boolean(task.completed),
          })));
        }
      }
    } catch {
      console.error("No se pudieron cargar los datos guardados.");
    }


    setLoaded(true);
  }, []);


  // Guardar automáticamente los cambios
  useEffect(() => {
    if (!loaded) return;


    try {
      localStorage.setItem(
        "personal-hub-transactions",
        JSON.stringify(transactions)
      );
      localStorage.setItem("personal-hub-budgets", JSON.stringify(budgets));
      localStorage.setItem("personal-hub-goals", JSON.stringify(goals));
      localStorage.setItem("personal-hub-tasks", JSON.stringify(tasks));
      localStorage.setItem("personal-hub-calendar-events", JSON.stringify(calendarEvents));
      localStorage.setItem("personal-hub-habits", JSON.stringify(habits));
      localStorage.setItem("personal-hub-quick-notes", JSON.stringify(quickNotes));
      localStorage.setItem("personal-hub-subjects", JSON.stringify(subjects));
      localStorage.setItem("personal-hub-attendance", JSON.stringify(attendance));
      localStorage.setItem("personal-hub-study-cards", JSON.stringify(studyCards));
      localStorage.setItem("personal-hub-competencies", JSON.stringify(competencies));
      localStorage.setItem("personal-hub-study-projects", JSON.stringify(studyProjects));
      localStorage.setItem("personal-hub-class-schedule", JSON.stringify(classSchedule));
      localStorage.setItem("personal-hub-study-stage", studyStage);
      localStorage.setItem("personal-hub-personal-goals", JSON.stringify(personalGoals));
      localStorage.setItem("personal-hub-workouts", JSON.stringify(workouts));
      localStorage.setItem("personal-hub-flight-entries", JSON.stringify(flightEntries));
      localStorage.setItem("personal-hub-daily-mood", dailyMood);
      localStorage.setItem("personal-hub-daily-mood-date", today());
      localStorage.setItem("personal-hub-bad-bunny-favorites", JSON.stringify(favoriteSongs));
      localStorage.setItem("personal-hub-f1-results", JSON.stringify(f1Results));
      localStorage.setItem("personal-hub-f1-weekend", JSON.stringify({name:f1RaceName,date:f1RaceDate,circuit:f1RaceCircuit,status:f1RaceStatus}));
      localStorage.setItem("personal-hub-space-note", spaceNote);
      localStorage.setItem("personal-hub-space-nickname", spaceNickname);
      localStorage.setItem("personal-hub-bad-bunny-history", JSON.stringify(badBunnyHistory));
    } catch {
      console.error("No se pudieron guardar los datos.");
    }
  }, [transactions, budgets, goals, tasks, calendarEvents, habits, quickNotes, subjects, attendance, studyCards, competencies, studyProjects, classSchedule, studyStage, personalGoals, workouts, flightEntries, favoriteSongs, dailyMood, f1Results, f1RaceName, f1RaceDate, f1RaceCircuit, f1RaceStatus, spaceNote, spaceNickname, badBunnyHistory, loaded]);


  useEffect(() => {
    const refresh = () => setScheduleNow(new Date());
    document.addEventListener("visibilitychange", refresh);
    const clock = window.setInterval(() => setScheduleNow(new Date()), 30000);
    return () => { window.clearInterval(clock); document.removeEventListener("visibilitychange", refresh); };
  }, []);

  useEffect(() => {
    if (!pomodoroRunning || pomodoroEndAt === null) return;
    const updateCountdown = () => {
      const remaining = Math.max(0, Math.ceil((pomodoroEndAt - Date.now()) / 1000));
      setPomodoroSeconds(remaining);
      if (remaining <= 0) {
        setPomodoroRunning(false);
        setPomodoroEndAt(null);
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("Personal Hub", { body: "¡Terminó tu sesión de concentración! Tómate un descanso." });
        }
      }
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 250);
    const onVisible = () => updateCountdown();
    document.addEventListener("visibilitychange", onVisible);
    return () => { window.clearInterval(timer); document.removeEventListener("visibilitychange", onVisible); };
  }, [pomodoroRunning, pomodoroEndAt]);

  useEffect(() => {
    if (!remindersEnabled || !("Notification" in window) || Notification.permission !== "granted") return;
    const checkEvents = () => {
      const now = new Date();
      calendarEvents.forEach((item) => {
        if (notifiedEventIds.includes(item.id)) return;
        const eventMoment = new Date(`${item.date}T${item.time || "00:00"}:00`);
        const difference = eventMoment.getTime() - now.getTime();
        if (difference >= 0 && difference <= 60 * 1000) {
          new Notification(`Próximo evento: ${item.title}`, { body: `${item.category} · ${item.time}` });
          setNotifiedEventIds((previous) => [...previous, item.id]);
        }
      });
    };
    checkEvents();
    const reminderTimer = window.setInterval(checkEvents, 30000);
    return () => window.clearInterval(reminderTimer);
  }, [remindersEnabled, calendarEvents, notifiedEventIds]);

  const currentMonth = today().slice(0, 7);
  const badBunnySongs = [
    {title:"Tití Me Preguntó",album:"Un Verano Sin Ti",mood:"Con energía"},{title:"Moscow Mule",album:"Un Verano Sin Ti",mood:"Relajado"},{title:"Ojitos Lindos",album:"Un Verano Sin Ti",mood:"Romántico"},{title:"Neverita",album:"Un Verano Sin Ti",mood:"Con energía"},{title:"Me Porto Bonito",album:"Un Verano Sin Ti",mood:"Con energía"},{title:"Efecto",album:"Un Verano Sin Ti",mood:"Con energía"},{title:"Después de la Playa",album:"Un Verano Sin Ti",mood:"Con energía"},{title:"MONACO",album:"nadie sabe lo que va a pasar mañana",mood:"Con confianza"},{title:"WHERE SHE GOES",album:"WHERE SHE GOES",mood:"Con confianza"},{title:"un x100to",album:"un x100to",mood:"Melancólico"},{title:"DtMF",album:"DeBÍ TiRAR MáS FOToS",mood:"Melancólico"},{title:"BAILE INoLVIDABLE",album:"DeBÍ TiRAR MáS FOToS",mood:"Romántico"},{title:"NUEVAYoL",album:"DeBÍ TiRAR MáS FOToS",mood:"Con energía"},{title:"Callaíta",album:"Un Verano Sin Ti",mood:"Relajado"},{title:"La Canción",album:"OASIS",mood:"Melancólico"},{title:"Safaera",album:"YHLQMDLG",mood:"Con energía"},{title:"Yo Perreo Sola",album:"YHLQMDLG",mood:"Con energía"},{title:"DÁKITI",album:"EL ÚLTIMO TOUR DEL MUNDO",mood:"Relajado"},{title:"Vete",album:"YHLQMDLG",mood:"Melancólico"},{title:"Si Veo a Tu Mamá",album:"YHLQMDLG",mood:"Melancólico"}
  ];
  const daySeed=today().replace(/-/g,"").split("").reduce((sum,digit)=>sum+Number(digit),0);
  const dailySongs=Array.from({length:5},(_,index)=>badBunnySongs[(daySeed*3+index*7)%badBunnySongs.length]);
  const dailyHistory=badBunnyHistory.some(item=>item.date===today())?badBunnyHistory:[{date:today(),songs:dailySongs.map(song=>song.title)},...badBunnyHistory].slice(0,30);
  useEffect(()=>{if(loaded&&!badBunnyHistory.some(item=>item.date===today()))setBadBunnyHistory(dailyHistory);},[loaded,badBunnyHistory,dailyHistory]);
  const moodRecommendations=badBunnySongs.filter(song=>song.mood===dailyMood).slice(0,5);
  const badBunnyAlbums=[{name:"X 100PRE",year:"2018",tone:"El inicio"},{name:"YHLQMDLG",year:"2020",tone:"Reggaetón y energía"},{name:"LAS QUE NO IBAN A SALIR",year:"2020",tone:"Lados inesperados"},{name:"EL ÚLTIMO TOUR DEL MUNDO",year:"2020",tone:"Sonido experimental"},{name:"Un Verano Sin Ti",year:"2022",tone:"Verano y nostalgia"},{name:"nadie sabe lo que va a pasar mañana",year:"2023",tone:"Trap y actitud"},{name:"DeBÍ TiRAR MáS FOToS",year:"2025",tone:"Raíces y Puerto Rico"},{name:"OASIS",year:"2019",tone:"Colaboración"}];
  const hourNow=new Date().getHours(); const greeting=hourNow<12?"¡Buenos días!":hourNow<19?"¡Buenas tardes!":"¡Buenas noches!";
  const formattedToday=new Date().toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long"});


  const income = transactions
    .filter((item) => item.type === "Ingreso")
    .reduce((sum, item) => sum + item.amount, 0);


  const expenses = transactions
    .filter((item) => item.type === "Gasto")
    .reduce((sum, item) => sum + item.amount, 0);


  const balance = income - expenses;


  const monthlyTransactions = transactions.filter(
    (item) => item.date.slice(0, 7) === currentMonth
  );


  const monthlyIncome = monthlyTransactions
    .filter((item) => item.type === "Ingreso")
    .reduce((sum, item) => sum + item.amount, 0);


  const monthlyExpenses = monthlyTransactions
    .filter((item) => item.type === "Gasto")
    .reduce((sum, item) => sum + item.amount, 0);


  const pendingTasks = tasks.filter((task) => !task.completed);
  const upcomingEvents = calendarEvents.filter((event) => event.date >= today()).sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)).slice(0, 5);
  const totalWorkoutMinutes = workouts.reduce((sum, item) => sum + (Number(item.minutes) || 0), 0);
  const totalFlightHours = flightEntries.reduce((sum, item) => sum + (Number(item.hours) || 0), 0);

  // Alertas automáticas para controlar los presupuestos del mes
  const budgetAlerts = budgets
    .map((budget) => {
      const spent = monthlyTransactions
        .filter((item) => item.type === "Gasto" && item.category === budget.category)
        .reduce((sum, item) => sum + item.amount, 0);
      const percent = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
      return { ...budget, spent, percent, exceededBy: Math.max(0, spent - budget.limit) };
    })
    .filter((budget) => budget.percent >= 80)
    .sort((a, b) => b.percent - a.percent);


  const categoryExpenses = categories
    .map((name) => ({
      name,
      total: monthlyTransactions
        .filter((item) => item.type === "Gasto" && item.category === name)
        .reduce((sum, item) => sum + item.amount, 0),
    }))
    .filter((item) => item.total > 0)
    .sort((a, b) => b.total - a.total);


  const monthlyChart = useMemo(() => {
    const result = [];


    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setDate(1);
      d.setMonth(d.getMonth() - i);


      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;


      result.push({
        key,
        label: d.toLocaleDateString("es-CO", { month: "short" }),
        income: transactions
          .filter((item) => item.type === "Ingreso" && item.date.startsWith(key))
          .reduce((sum, item) => sum + item.amount, 0),
        expenses: transactions
          .filter((item) => item.type === "Gasto" && item.date.startsWith(key))
          .reduce((sum, item) => sum + item.amount, 0),
      });
    }


    return result;
  }, [transactions]);


  const maxChartValue = Math.max(
    1,
    ...monthlyChart.flatMap((item) => [item.income, item.expenses])
  );


  const filteredTransactions = transactions.filter((item) => {
    const categoryMatch =
      filterCategory === "Todas" || item.category === filterCategory;
    const typeMatch = filterType === "Todos" || item.type === filterType;
    return categoryMatch && typeMatch;
  });


  function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(amount);


    if (!description.trim() || !value || value <= 0) return;


    setTransactions((previous) => [
      {
        id: Date.now(),
        type,
        description: description.trim(),
        category,
        amount: value,
        date,
      },
      ...previous,
    ]);


    setDescription("");
    setAmount("");
  }


  function deleteTransaction(id: number) {
    setTransactions((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }


  function saveBudget(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(budgetAmount);
    if (!value || value <= 0) return;


    setBudgets((previous) => [
      ...previous.filter((item) => item.category !== budgetCategory),
      { category: budgetCategory, limit: value },
    ]);


    setBudgetAmount("");
  }


  function deleteBudget(categoryName: string) {
    setBudgets((previous) =>
      previous.filter((item) => item.category !== categoryName)
    );
  }


  function addGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = Number(goalTarget);


    if (!goalName.trim() || !target || target <= 0) return;


    setGoals((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: goalName.trim(),
        target,
        saved: 0,
      },
    ]);


    setGoalName("");
    setGoalTarget("");
  }


  function addContribution(goalId: number) {
    const value = Number(contributions[goalId]);
    if (!Number.isFinite(value) || value <= 0) return;


    setGoals((previous) =>
      previous.map((goal) =>
        goal.id === goalId
          ? { ...goal, saved: Number(goal.saved || 0) + value }
          : goal
      )
    );


    setContributions((previous) => ({ ...previous, [goalId]: "" }));
  }


  function goalProgress(goal: Goal) {
    const target = Number(goal.target);
    const saved = Number(goal.saved);
    if (!Number.isFinite(target) || target <= 0) return 0;
    if (!Number.isFinite(saved) || saved <= 0) return 0;
    return Math.min(100, (saved / target) * 100);
  }


  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!taskTitle.trim()) return;


    setTasks((previous) => [
      {
        id: Date.now(),
        title: taskTitle.trim(),
        notes: taskNotes.trim(),
        category: taskCategory,
        dueDate: taskDueDate,
        priority: taskPriority,
        completed: false,
      },
      ...previous,
    ]);
    setTaskTitle("");
    setTaskNotes("");
    setTaskCategory("Personal");
    setTaskDueDate(today());
    setTaskPriority("Media");
  }


  function toggleTask(taskId: number) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }


  function deleteTask(taskId: number) {
    setTasks((previous) => previous.filter((task) => task.id !== taskId));
  }

  function addCalendarEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!eventTitle.trim()) return;
    setCalendarEvents((previous) => [...previous, { id: Date.now(), title: eventTitle.trim(), date: eventDate, time: eventTime, category: eventCategory, notes: eventNotes.trim() }].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)));
    setEventTitle(""); setEventNotes("");
  }

  function addHabit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!habitName.trim()) return;
    setHabits((previous) => [...previous, { id: Date.now(), name: habitName.trim(), completedDates: [] }]);
    setHabitName("");
  }

  function toggleHabit(habitId: number) {
    setHabits((previous) => previous.map((habit) => habit.id === habitId ? { ...habit, completedDates: habit.completedDates.includes(today()) ? habit.completedDates.filter((day) => day !== today()) : [...habit.completedDates, today()] } : habit));
  }

  function addQuickNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!noteTitle.trim() && !noteContent.trim()) return;
    setQuickNotes((previous) => [{ id: Date.now(), title: noteTitle.trim() || "Nota rápida", content: noteContent.trim(), updatedAt: today() }, ...previous]);
    setNoteTitle(""); setNoteContent("");
  }

  function requestReminders() {
    if (!("Notification" in window)) { alert("Este navegador no admite notificaciones."); return; }
    Notification.requestPermission().then((permission) => {
      setRemindersEnabled(permission === "granted");
      if (permission === "granted") new Notification("Personal Hub", { body: "Recordatorios activados mientras la aplicación esté abierta." });
    });
  }

  const monthStart = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
  const monthEnd = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0);
  const calendarStart = new Date(monthStart);
  calendarStart.setDate(monthStart.getDate() - ((monthStart.getDay() + 6) % 7));
  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const day = new Date(calendarStart); day.setDate(calendarStart.getDate() + index); return day;
  });
  const dateKey = (day: Date) => `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
  const visibleCalendarDays = calendarView === "Mes" ? calendarDays : calendarDays.filter((day) => {
    const now = new Date(calendarDate); const monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    return day >= monday && day < new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 7);
  });
  const academicCalendarEvents = calendarEvents.filter((item) => ["Tarea y Entrega", "Examen y Evaluación"].includes(item.category));
  const selectedMonthEvents = academicCalendarEvents.filter((item) => item.date.startsWith(`${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, "0")}`));
  const todayEvents = academicCalendarEvents.filter((item) => item.date === today()).sort((a, b) => a.time.localeCompare(b.time));


  const selectedSubject = subjects.find((subject) => subject.id === selectedSubjectId) || null;
  const componentWeightTotal = selectedSubject?.components.reduce((sum, item) => sum + (Number(item.weight) || 0), 0) || 0;
  const subjectGrade = (subject: SchoolSubject) => {
    const graded = (Array.isArray(subject.components) ? subject.components : []).map((component) => {
      const grades = (Array.isArray(component.evaluations) ? component.evaluations : []).map((item) => Number(item.grade)).filter((grade) => Number.isFinite(grade) && grade >= 1 && grade <= 4);
      const average = grades.length ? grades.reduce((sum, grade) => sum + grade, 0) / grades.length : null;
      return { weight: Number(component.weight) || 0, average };
    }).filter((item) => item.average !== null && item.weight > 0);
    const totalWeight = graded.reduce((sum, item) => sum + item.weight, 0);
    return totalWeight ? graded.reduce((sum, item) => sum + (item.average as number) * item.weight, 0) / totalWeight : null;
  };
  const gradedSubjects = subjects.map((subject) => subjectGrade(subject)).filter((grade): grade is number => grade !== null);
  const overallAverage = gradedSubjects.length ? gradedSubjects.reduce((sum, grade) => sum + grade, 0) / gradedSubjects.length : null;
  const simulatedComponent = selectedSubject?.components.find((component) => component.id === simulatedComponentId) || selectedSubject?.components[0] || null;
  const simulatedFinal = selectedSubject && simulatedComponent && Number(simulatedGrade) >= 1 && Number(simulatedGrade) <= 4
    ? (() => {
        const weighted = selectedSubject.components.map((component) => {
          const grades = component.evaluations.map((item) => Number(item.grade)).filter((grade) => Number.isFinite(grade) && grade >= 1 && grade <= 4);
          const isTarget = component.id === simulatedComponent.id;
          const hypothetical = isTarget ? [...grades, Number(simulatedGrade)] : grades;
          const average = hypothetical.length ? hypothetical.reduce((sum, grade) => sum + grade, 0) / hypothetical.length : null;
          return { weight: Number(component.weight) || 0, average };
        }).filter((item) => item.average !== null && item.weight > 0);
        const weight = weighted.reduce((sum, item) => sum + item.weight, 0);
        return weight ? weighted.reduce((sum, item) => sum + (item.average as number) * item.weight, 0) / weight : null;
      })()
    : null;
  function addSubject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!subjectName.trim()) return;
    const subject: SchoolSubject = { id: Date.now(), name: subjectName.trim(), period: subjectPeriod, target: Math.min(4, Math.max(1, Number(subjectTarget) || 3)), components: [] };
    setSubjects((old) => [...old, subject]); setSelectedSubjectId(subject.id); setSubjectName("");
  }
  function addGradeComponent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selectedSubject || !componentName.trim()) return;
    const weight = Math.max(0, Math.min(100, Number(componentWeight) || 0));
    setSubjects((old) => old.map((subject) => subject.id === selectedSubject.id ? { ...subject, components: [...subject.components, { id: Date.now(), name: componentName.trim(), weight, evaluations: [] }] } : subject));
    setComponentName("");
  }
  function updateComponentWeight(subjectId: number, componentId: number, weight: number) {
    setSubjects((old) => old.map((subject) => subject.id === subjectId ? { ...subject, components: subject.components.map((component) => component.id === componentId ? { ...component, weight: Math.max(0, Math.min(100, weight || 0)) } : component) } : subject));
  }
  function addEvaluation(event: FormEvent<HTMLFormElement>, componentId: number) {
    event.preventDefault(); if (!selectedSubject || !evaluationTitle.trim()) return;
    const grade = Number(evaluationGrade); if (!Number.isFinite(grade) || grade < 1 || grade > 4) return;
    const evaluation: GradeEvaluation = { id: Date.now(), title: evaluationTitle.trim(), grade, date: evaluationDate, notes: evaluationNotes.trim() };
    setSubjects((old) => old.map((subject) => subject.id === selectedSubject.id ? { ...subject, components: subject.components.map((component) => component.id === componentId ? { ...component, evaluations: [...component.evaluations, evaluation] } : component) } : subject));
    setEvaluationTitle(""); setEvaluationNotes("");
  }
  function deleteEvaluation(subjectId: number, componentId: number, evaluationId: number) {
    setSubjects((old) => old.map((subject) => subject.id === subjectId ? { ...subject, components: subject.components.map((component) => component.id === componentId ? { ...component, evaluations: component.evaluations.filter((item) => item.id !== evaluationId) } : component) } : subject));
  }
  function deleteComponent(subjectId: number, componentId: number) {
    setSubjects((old) => old.map((subject) => subject.id === subjectId ? { ...subject, components: subject.components.filter((item) => item.id !== componentId) } : subject));
  }
  function deleteSubject(subjectId: number) {
    setSubjects((old) => old.filter((item) => item.id !== subjectId));
    if (selectedSubjectId === subjectId) setSelectedSubjectId(null);
  }

  function addAttendance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!attendanceSubject) return;
    setAttendance((old) => [...old, { id: Date.now(), subjectId: Number(attendanceSubject), date: today(), status: attendanceStatus, notes: "" }]);
  }
  function addStudyCard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!cardFront.trim() || !cardBack.trim()) return;
    setStudyCards((old) => [...old, { id: Date.now(), subject: cardSubject || "General", front: cardFront.trim(), back: cardBack.trim() }]); setCardFront(""); setCardBack("");
  }
  function addStudyProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!projectTitle.trim()) return;
    setStudyProjects((old) => [...old, { id: Date.now(), title: projectTitle.trim(), subject: projectSubject || "General", dueDate: projectDue, status: "En progreso", teammates: projectTeammates, notes: projectNotes }]);
    setProjectTitle(""); setProjectTeammates(""); setProjectNotes("");
  }
  function addCompetency(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selectedSubject || !competencyName.trim()) return;
    setCompetencies((old) => [...old, { id: Date.now(), subjectId: selectedSubject.id, name: competencyName.trim(), level: Number(competencyLevel), notes: "" }]); setCompetencyName("");
  }

  function deleteGoal(goalId: number) {
    setGoals((previous) => previous.filter((goal) => goal.id !== goalId));
  }


  const financeTabs = ["Resumen", "Movimientos", "Presupuestos", "Ahorros"];


  return (
    <main className="min-h-screen bg-[#101629] text-white md:flex">
      <aside className="w-full border-b border-slate-800 bg-[#141e35] p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-wide">
            Personal <span className="text-[#36D6CE]">Hub.</span>
          </h1>
          <p className="mt-2 text-xs text-slate-500">
            Your life. Your goals. Your control.
          </p>
        </div>


        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Menú principal
        </p>


        <nav className="flex flex-wrap gap-2 md:flex-col">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveSection(item.name)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition-all ${
                activeSection === item.name
                  ? "bg-[#236BCE] font-semibold text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>


        <div className="mt-10 hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:block">
          <p className="text-sm font-semibold">Personal Hub</p>
          <p className="mt-2 text-xs text-slate-500">
            Tu espacio personal para organizar y alcanzar tus objetivos.
          </p>
        </div>
      </aside>


      <section className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#36D6CE]">{greeting} · {formattedToday}</p>
            <h2 className="mt-1 text-3xl font-bold">{activeSection}</h2>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#17223b] px-4 py-3 text-sm text-slate-300">
            Mi espacio personal
          </div>
        </header>


        {activeSection === "Dashboard" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-[#36D6CE]/20 bg-gradient-to-br from-[#17223b] via-[#101629] to-[#241d43] p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.22em] text-[#36D6CE]">PERSONAL HUB · DAILY CHECK-IN</p><h3 className="mt-3 text-3xl font-bold">{greeting}</h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">Tu espacio está listo. Revisa tus prioridades, reconoce lo que has avanzado y elige cómo quieres vivir este día.</p>
              <div className="mt-5 flex flex-wrap items-center gap-3"><label htmlFor="daily-mood" className="text-xs font-semibold text-slate-300">¿Cómo te sientes hoy?</label><select id="daily-mood" value={dailyMood} onChange={e=>setDailyMood(e.target.value)} className="rounded-xl border border-[#36D6CE]/30 bg-[#101629] px-3 py-2 text-sm text-white">{["Con energía","Feliz","Motivado","En paz","Relajado","Agradecido","Ilusionado","Enamorado","Nostálgico","Melancólico","Triste","Ansioso","Estresado","Frustrado","Cansado","Desconectado","Confundido","Con miedo","Orgulloso","Esperanzado"].map(mood=><option key={mood}>{mood}</option>)}</select></div>
              <p className="mt-4 text-sm font-medium text-[#9B79F5]">{dailyMood==="Triste"||dailyMood==="Melancólico"?"No tienes que fingir estar bien. Date permiso de sentir y ve paso a paso.":dailyMood==="Ansioso"||dailyMood==="Estresado"?"Respira. No tienes que resolverlo todo ahora; empieza por una sola cosa.":dailyMood==="Cansado"?"Descansar también cuenta. Tu valor no depende de cuánto produzcas.":dailyMood==="Frustrado"?"Un día difícil no borra todo lo que has avanzado. Vuelve a intentarlo cuando estés listo.":dailyMood==="En paz"||dailyMood==="Relajado"?"Quédate un momento en esa calma. No todo tiene que ser una carrera.":dailyMood==="Feliz"||dailyMood==="Agradecido"?"Guarda este momento. También mereces disfrutar lo que está saliendo bien.":dailyMood==="Nostálgico"?"Puedes mirar atrás con cariño sin dejar de avanzar.":dailyMood==="Orgulloso"?"Reconoce lo que has conseguido. Te ha costado llegar hasta aquí.":dailyMood==="Confundido"?"No tener todas las respuestas también es parte del camino.":dailyMood==="Desconectado"?"Haz algo pequeño que te conecte contigo: música, aire fresco o una pausa.":dailyMood==="Con miedo"?"No necesitas sentirte listo para dar un paso pequeño.":dailyMood==="Enamorado"||dailyMood==="Ilusionado"?"Deja espacio para las cosas y personas que hacen bonito tu día.":dailyMood==="Motivado"||dailyMood==="Con energía"?"Aprovecha esa energía, pero recuerda que no tienes que hacerlo todo hoy.":"Hoy tienes otra oportunidad para acercarte a lo que quieres."}</p>
            </div>
            <div className="rounded-2xl border border-[#9B79F5]/25 bg-gradient-to-r from-[#211b3c] to-[#17223b] p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-widest text-[#9B79F5]">BAD BUNNY CORNER · DAILY FIVE</p><h3 className="mt-1 text-lg font-semibold">Tu soundtrack de hoy</h3><p className="mt-1 text-xs text-slate-400">Cinco canciones que se mantienen durante el día y cambian mañana.</p></div><button type="button" onClick={()=>setActiveSection("Bad Bunny Corner")} className="rounded-lg border border-[#9B79F5]/30 px-3 py-2 text-xs font-semibold text-[#9B79F5]">Abrir Bad Bunny Corner →</button></div><div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-5">{dailySongs.map((song,index)=><a key={song.title} href={`https://open.spotify.com/search/${encodeURIComponent("Bad Bunny "+song.title)}`} target="_blank" rel="noreferrer" className="rounded-xl border border-white/5 bg-[#101629]/70 p-3 hover:border-[#36D6CE]/40"><span className="text-[10px] font-bold text-[#36D6CE]">0{index+1}</span><p className="mt-1 text-sm font-semibold">{song.title}</p><p className="mt-1 text-[10px] text-slate-400">{song.album}</p></a>)}</div></div>

            <div className="rounded-2xl border border-[#236BCE]/30 bg-gradient-to-r from-[#101629] to-[#17223b] p-6">
              <p className="text-sm text-[#36D6CE]">PERSONAL HUB · CENTRO DE CONTROL</p>
              <h3 className="mt-2 text-2xl font-bold">Tu vida, tus objetivos, tu progreso.</h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">Un resumen de tus áreas personales, académicas y profesionales en un solo lugar.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Finanzas","Organización","Estudios","Fitness","Aviation Center","Mi espacio","Bad Bunny Corner","F1 Zone","Estadísticas"].map((name) => <button key={name} onClick={() => setActiveSection(name)} className="rounded-lg border border-slate-700 bg-[#141e35] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-[#36D6CE]">{name}</button>)}
              </div>
            </div>
            {personalGoals.some(goal=>goal.progress>=100)&&<div className="overflow-hidden rounded-2xl border border-[#9B79F5]/30 bg-gradient-to-r from-[#2b2050] via-[#20264b] to-[#153b4b] p-5"><div className="flex items-center gap-4"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9B79F5]/20 text-3xl">🏆</div><div><p className="text-xs font-bold tracking-widest text-[#9B79F5]">HALL OF WINS · LOGRO DESBLOQUEADO</p><h3 className="mt-1 text-xl font-bold">¡Lo conseguiste!</h3><p className="mt-1 text-sm text-slate-300">{personalGoals.filter(goal=>goal.progress>=100).map(goal=>goal.title).join(" · ")} · Tu esfuerzo merece celebrarse.</p></div><span className="ml-auto hidden rounded-full border border-[#9B79F5]/30 px-3 py-1 text-xs font-bold text-[#9B79F5] sm:inline">100% · BADGE</span></div></div>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[{title:"Balance financiero",value:money(balance),detail:`${transactions.length} movimientos`,icon:"💳"},{title:"Promedio académico",value:overallAverage===null?"Sin notas":`${overallAverage.toFixed(2)} / 4`,detail:`${subjects.length} materias registradas`,icon:"📚"},{title:"Tareas pendientes",value:String(pendingTasks.length),detail:"En Organización",icon:"✓"},{title:"Metas activas",value:String(personalGoals.filter(g=>g.progress<100).length),detail:`${personalGoals.length} metas creadas`,icon:"🎯"}].map(card=><div key={card.title} className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex justify-between"><p className="text-sm text-slate-400">{card.title}</p><span className="text-xl">{card.icon}</span></div><p className="mt-4 text-2xl font-bold">{card.value}</p><p className="mt-2 text-xs text-slate-500">{card.detail}</p></div>)}
            </div>
            <div className="grid gap-5 xl:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex items-center justify-between"><h3 className="font-semibold">Agenda próxima</h3><button onClick={()=>setActiveSection("Organización")} className="text-xs text-[#36D6CE]">Abrir organización →</button></div>{upcomingEvents.length?upcomingEvents.map(event=><div key={event.id} className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[#141e35] p-3"><div><p className="text-sm font-medium">{event.title}</p><p className="text-xs text-slate-400">{event.category} · {event.date} · {event.time}</p></div><span className="text-xs text-[#36D6CE]">{event.date===today()?"Hoy":"Próximo"}</span></div>):<p className="mt-4 text-sm text-slate-500">No tienes eventos próximos registrados.</p>}</div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex items-center justify-between"><h3 className="font-semibold">Progreso de metas</h3><span className="text-xs text-slate-500">Resumen personal</span></div>{personalGoals.length?personalGoals.slice(0,4).map(goal=><div key={goal.id} className="mt-4"><div className="mb-1 flex justify-between gap-2 text-sm"><span>{goal.title}</span><span className="text-[#36D6CE]">{goal.progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-[#236BCE]" style={{width:`${Math.min(100,Math.max(0,goal.progress))}%`}}/></div></div>):<p className="mt-4 text-sm text-slate-500">Crea tu primera meta para ver aquí tu progreso.</p>}</div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex items-center justify-between"><h3 className="font-semibold">Resumen financiero del mes</h3><button onClick={()=>setActiveSection("Finanzas")} className="text-xs text-[#36D6CE]">Ver finanzas →</button></div><p className="mt-4 text-sm text-slate-400">Ingresos <span className="float-right text-emerald-300">{money(monthlyIncome)}</span></p><p className="mt-2 text-sm text-slate-400">Gastos <span className="float-right text-red-300">{money(monthlyExpenses)}</span></p><p className="mt-4 border-t border-slate-800 pt-3 text-lg font-bold">Balance: {money(monthlyIncome-monthlyExpenses)}</p></div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex items-center justify-between"><h3 className="font-semibold">Aviation Center</h3><button onClick={()=>setActiveSection("Aviation Center")} className="text-xs text-[#36D6CE]">Abrir →</button></div><p className="mt-3 text-3xl font-bold">{totalFlightHours.toFixed(1)} <span className="text-sm font-normal text-slate-400">horas registradas</span></p><p className="mt-1 text-xs text-slate-500">Tu progreso hacia la formación aeronáutica.</p></div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Accesos rápidos</h3><div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{[{n:"Crear tarea",p:"Organización"},{n:"Registrar nota",p:"Estudios"},{n:"Bad Bunny Corner",p:"Bad Bunny Corner"},{n:"Registrar entrenamiento",p:"Fitness"}].map(x=><button key={x.n} onClick={()=>setActiveSection(x.p)} className="rounded-xl border border-slate-700 bg-[#141e35] p-3 text-left text-sm hover:border-[#36D6CE]"><span className="block font-semibold">{x.n}</span><span className="mt-1 block text-xs text-slate-500">{x.p}</span></button>)}</div></div>
          </div>
        )}

        {activeSection === "Bad Bunny Corner" && <div className="space-y-6">
          <div className="rounded-3xl border border-[#9B79F5]/25 bg-gradient-to-br from-[#261d46] via-[#151b35] to-[#101629] p-7 sm:p-9"><p className="text-xs font-bold tracking-[0.25em] text-[#9B79F5]">BAD BUNNY CORNER</p><h3 className="mt-3 text-3xl font-bold">El mood también hace parte del viaje.</h3><p className="mt-2 max-w-2xl text-sm text-slate-300">Un rincón para acompañar tus días con música, guardar tus favoritas y encontrar el soundtrack que va contigo.</p><div className="mt-5 flex flex-wrap gap-2">{["Para hoy","Favoritas","Álbumes","Historial"].map(tab=><button key={tab} type="button" onClick={()=>setBadBunnyTab(tab)} className={`rounded-xl px-4 py-2 text-sm font-semibold ${badBunnyTab===tab?"bg-[#9B79F5] text-white":"border border-white/10 bg-white/5 text-slate-300"}`}>{tab}</button>)}</div></div>
          {badBunnyTab==="Para hoy"&&<div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Tus cinco canciones de hoy</h4><p className="mt-1 text-xs text-slate-400">Selección según tu check-in: {dailyMood}. Cambia mañana.</p><div className="mt-4 space-y-3">{dailySongs.map((song,index)=><div key={song.title} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#101629] p-4"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9B79F5]/15 text-sm font-bold text-[#9B79F5]">{index+1}</span><div><p className="text-sm font-semibold">{song.title}</p><p className="text-xs text-slate-400">Bad Bunny · {song.album}</p></div></div><div className="flex items-center gap-2"><button type="button" onClick={()=>setFavoriteSongs(old=>old.includes(song.title)?old.filter(x=>x!==song.title):[...old,song.title])} className={`rounded-lg px-3 py-2 text-xs ${favoriteSongs.includes(song.title)?"bg-[#9B79F5]/20 text-[#9B79F5]":"border border-slate-700 text-slate-300"}`}>{favoriteSongs.includes(song.title)?"♥ Guardada":"♡ Favorita"}</button><a href={`https://open.spotify.com/search/${encodeURIComponent("Bad Bunny "+song.title)}`} target="_blank" rel="noreferrer" className="rounded-lg bg-[#236BCE] px-3 py-2 text-xs font-semibold text-white">Spotify ↗</a></div></div>)}</div></div>}
          {badBunnyTab==="Para hoy"&&<div className="rounded-2xl border border-[#36D6CE]/20 bg-[#17223b] p-5"><h4 className="font-semibold">También según tu mood: {dailyMood}</h4><p className="mt-1 text-xs text-slate-400">Estas sugerencias sí cambian si actualizas tu estado de ánimo.</p><div className="mt-3 flex flex-wrap gap-2">{moodRecommendations.map(song=><a key={song.title} href={`https://open.spotify.com/search/${encodeURIComponent("Bad Bunny "+song.title)}`} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-xs hover:border-[#36D6CE]/40">{song.title} ↗</a>)}</div></div>}
          {badBunnyTab==="Álbumes"&&<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{badBunnyAlbums.map((album,index)=><div key={album.name} className="overflow-hidden rounded-2xl border border-[#9B79F5]/20 bg-gradient-to-br from-[#211b3c] to-[#141e35] p-4"><div className="mb-4 flex h-24 items-end rounded-xl bg-gradient-to-br from-[#9B79F5]/40 via-[#236BCE]/30 to-[#101629] p-3"><span className="text-xs font-bold tracking-widest text-white/80">BAD BUNNY · 0{index+1}</span></div><h4 className="font-semibold">{album.name}</h4><p className="mt-1 text-xs text-slate-400">{album.year} · {album.tone}</p><a href={`https://open.spotify.com/search/${encodeURIComponent("Bad Bunny "+album.name)}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-[#36D6CE]">Escuchar en Spotify ↗</a></div>)}</div>}
          {badBunnyTab==="Historial"&&<div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Tu historial musical</h4><p className="mt-1 text-xs text-slate-400">Selecciones diarias guardadas en este navegador.</p>{badBunnyHistory.map(item=><div key={item.date} className="mt-3 rounded-xl bg-[#101629] p-3"><p className="text-xs font-semibold text-[#36D6CE]">{item.date}</p><p className="mt-2 text-sm text-slate-300">{item.songs.join(" · ")}</p></div>)}</div>}
          {badBunnyTab==="Favoritas"&&<div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Tus canciones guardadas</h4><p className="mt-1 text-xs text-slate-400">Se guardan en este navegador.</p><div className="mt-4 space-y-2">{favoriteSongs.map(song=><div key={song} className="flex items-center justify-between gap-3 rounded-xl bg-[#101629] p-3"><span className="text-sm font-medium">{song}</span><div className="flex gap-3"><a href={`https://open.spotify.com/search/${encodeURIComponent("Bad Bunny "+song)}`} target="_blank" rel="noreferrer" className="text-xs text-[#36D6CE]">Spotify ↗</a><button type="button" onClick={()=>setFavoriteSongs(old=>old.filter(x=>x!==song))} className="text-xs text-red-300">Quitar</button></div></div>)}{favoriteSongs.length===0&&<p className="text-sm text-slate-500">Todavía no guardas canciones. Usa el corazón en tus recomendaciones.</p>}</div></div>}
          <div className="rounded-2xl border border-[#9B79F5]/20 bg-[#17223b] p-5"><p className="text-xs font-bold tracking-widest text-[#9B79F5]">UN MENSAJE PARA HOY</p><p className="mt-2 text-lg font-semibold">Ponle intención a lo que haces y disfruta el camino.</p><p className="mt-2 text-xs text-slate-400">Inspiración original basada en la energía y estética musical, sin reproducir letras.</p></div>
        </div>}

        {activeSection === "Mi espacio" && <div className="space-y-5">
          <div className="rounded-3xl border border-[#36D6CE]/20 bg-gradient-to-br from-[#17223b] via-[#101629] to-[#241d43] p-7"><p className="text-xs font-bold tracking-[0.22em] text-[#36D6CE]">MY SPACE · PERSONAL CORNER</p><h3 className="mt-3 text-3xl font-bold">{spaceNickname.trim()?("Hola, "+spaceNickname):"Este espacio es tuyo."}</h3><p className="mt-2 max-w-2xl text-sm text-slate-300">Un lugar más personal para guardar ideas, escribir lo que tienes en mente y revisar cómo vas.</p><div className="mt-5 grid gap-3 sm:grid-cols-2"><input value={spaceNickname} onChange={e=>setSpaceNickname(e.target.value)} placeholder="¿Cómo quieres que te llame Personal Hub?" className="rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"/><div className="rounded-xl border border-[#9B79F5]/20 bg-[#9B79F5]/10 p-3"><p className="text-xs text-[#9B79F5]">Tu mood de hoy</p><p className="mt-1 font-semibold">{dailyMood}</p></div></div></div>
          <div className="rounded-2xl border border-[#9B79F5]/25 bg-gradient-to-r from-[#211b3c] to-[#17223b] p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-widest text-[#9B79F5]">PHOTO DIARY · PEQUEÑOS MOMENTOS</p><h4 className="mt-1 text-lg font-semibold">Un álbum de tu vida, no de tus pendientes</h4><p className="mt-1 text-xs text-slate-400">Guarda una foto del día, añade un recuerdo y vuelve a él cuando quieras.</p></div><span className="text-4xl">📸</span></div><form className="mt-4 flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const input=document.getElementById("memory-photo-input") as HTMLInputElement|null;const file=input?.files?.[0];if(!file)return;if(!file.type.startsWith("image/")){alert("Selecciona una imagen.");return;}if(file.size>8*1024*1024){alert("La foto debe pesar menos de 8 MB.");return;}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const canvas=document.createElement("canvas");const scale=Math.min(1,1200/Math.max(img.width,img.height));canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);const ctx=canvas.getContext("2d");if(!ctx)return;ctx.drawImage(img,0,0,canvas.width,canvas.height);const src=canvas.toDataURL("image/jpeg",0.72);const next=[{id:Date.now(),date:today(),caption:memoryCaption.trim(),src},...memoryPhotos];try{localStorage.setItem("personal-hub-memory-photos",JSON.stringify(next));setMemoryPhotos(next);setMemoryCaption("");if(input)input.value="";}catch{alert("Tu álbum del navegador está lleno. Elimina algunas fotos e inténtalo de nuevo.");}};img.src=String(reader.result);};reader.readAsDataURL(file);}}><input id="memory-photo-input" type="file" accept="image/*" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-xs"/><input value={memoryCaption} onChange={e=>setMemoryCaption(e.target.value)} placeholder="¿Qué quieres recordar?" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-xs"/><button className="rounded-lg bg-[#9B79F5] px-4 py-2 text-xs font-bold text-white">Guardar recuerdo</button></form><div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{memoryPhotos.map(photo=><div key={photo.id} className="overflow-hidden rounded-xl border border-white/10 bg-[#101629]"><img src={photo.src} alt={photo.caption||"Recuerdo personal"} className="h-36 w-full object-cover"/><div className="p-3"><p className="text-[10px] text-[#36D6CE]">{photo.date}</p><p className="mt-1 line-clamp-2 text-xs text-slate-200">{photo.caption||"Un momento para recordar"}</p><button onClick={()=>{const next=memoryPhotos.filter(x=>x.id!==photo.id);setMemoryPhotos(next);localStorage.setItem("personal-hub-memory-photos",JSON.stringify(next));}} className="mt-2 text-[10px] text-red-300">Eliminar</button></div></div>)}</div>{memoryPhotos.length===0&&<p className="mt-3 text-xs text-slate-500">Tu álbum está esperando su primera foto ✨</p>}</div><div className="grid gap-4 md:grid-cols-2"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Mi espacio de ideas</h4><p className="mt-1 text-xs text-slate-400">Notas personales e ideas que no quieres olvidar.</p><textarea value={spaceNote} onChange={e=>setSpaceNote(e.target.value)} rows={8} placeholder="Escribe aquí lo que quieras recordar..." className="mt-3 w-full rounded-xl border border-slate-700 bg-[#101629] p-3 text-sm"/></div><div className="space-y-4"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Tu actividad</h4><div className="mt-3 space-y-3 text-sm"><p className="flex justify-between text-slate-400">Tareas pendientes <strong className="text-white">{pendingTasks.length}</strong></p><p className="flex justify-between text-slate-400">Materias <strong className="text-white">{subjects.length}</strong></p><p className="flex justify-between text-slate-400">Entrenamientos <strong className="text-white">{workouts.length}</strong></p><p className="flex justify-between text-slate-400">Horas de aviación <strong className="text-white">{totalFlightHours.toFixed(1)} h</strong></p><p className="flex justify-between text-slate-400">Canciones favoritas <strong className="text-white">{favoriteSongs.length}</strong></p></div></div><div className="rounded-2xl border border-[#9B79F5]/20 bg-[#211b3c]/60 p-5"><p className="text-xs font-bold tracking-widest text-[#9B79F5]">UN RECORDATORIO</p><p className="mt-2 text-lg font-semibold">No tienes que tener toda tu vida resuelta hoy. Solo sigue construyéndola.</p></div></div></div>
        </div>}

        {activeSection === "F1 Zone" && <div className="space-y-5">
          <div className="relative overflow-hidden rounded-3xl border border-red-400/20 bg-gradient-to-br from-[#301b28] via-[#171b32] to-[#101629] p-7"><div className="absolute right-5 top-3 text-7xl opacity-20">🏎️</div><p className="text-xs font-bold tracking-[0.25em] text-red-300">PERSONAL HUB · F1 ZONE</p><h3 className="mt-3 text-3xl font-black italic">RACE. FOCUS. REPEAT.</h3><p className="mt-2 max-w-2xl text-sm text-slate-300">Tu centro de Fórmula 1: fines de semana de carrera, resultados, estadísticas y seguimiento a Max Verstappen.</p><div className="mt-5 flex flex-wrap gap-2">{["Race Weekend","Calendario","Resultados","Estadísticas","Noticias"].map(tab=><button key={tab} onClick={()=>setF1Tab(tab)} className={`rounded-xl px-4 py-2 text-xs font-bold ${f1Tab===tab?"bg-red-500 text-white":"border border-white/10 bg-white/5 text-slate-300"}`}>{tab}</button>)}</div></div>
          {f1Tab==="Race Weekend"&&<div className="grid gap-4 lg:grid-cols-2"><div className="rounded-2xl border border-red-400/20 bg-[#1b1c30] p-5"><p className="text-xs font-bold tracking-widest text-red-300">NEXT RACE · TU FIN DE SEMANA</p><h4 className="mt-2 text-xl font-bold">{f1RaceName||"Configura tu próximo Gran Premio"}</h4><p className="mt-1 text-sm text-slate-400">{f1RaceCircuit||"Circuito por definir"} · {f1RaceDate}</p><div className="mt-4 flex flex-wrap gap-2"><span className="rounded-lg bg-white/5 px-3 py-2 text-xs">Estado: {f1RaceStatus}</span><a href="https://www.formula1.com/en/racing/2026" target="_blank" rel="noreferrer" className="rounded-lg bg-red-500 px-3 py-2 text-xs font-bold text-white">Calendario oficial ↗</a></div><div className="mt-5 grid gap-2 sm:grid-cols-2"><input value={f1RaceName} onChange={e=>setF1RaceName(e.target.value)} placeholder="Nombre del GP" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input value={f1RaceCircuit} onChange={e=>setF1RaceCircuit(e.target.value)} placeholder="Circuito" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input type="date" value={f1RaceDate} onChange={e=>setF1RaceDate(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><select value={f1RaceStatus} onChange={e=>setF1RaceStatus(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option>Pendiente</option><option>Prácticas</option><option>Clasificación</option><option>Carrera</option><option>Finalizado</option></select></div></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-xs font-bold tracking-widest text-[#36D6CE]">YOUR DRIVER</p><div className="mt-3 flex items-center gap-4"><div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-red-500/15 text-4xl">🏁</div><div><h4 className="text-2xl font-black">MAX VERSTAPPEN</h4><p className="text-sm text-slate-400">Tu piloto favorito · Red Bull Racing</p></div></div><p className="mt-4 text-sm text-slate-300">Sigue sus resultados y registra aquí sus posiciones y puntos. Los datos no se inventan ni se actualizan automáticamente.</p><a href="https://www.formula1.com/en/drivers/max-verstappen" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-[#36D6CE]">Perfil oficial del piloto ↗</a></div></div>}
          {f1Tab==="Calendario"&&<div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex flex-wrap items-center justify-between gap-2"><div><h4 className="font-semibold">Calendario de Grandes Premios · 2026</h4><p className="mt-1 text-xs text-slate-400">Calendario integrado desde Jolpica F1. Se actualiza automáticamente al abrir la app.</p></div><button onClick={()=>{setF1LiveLoading(true);fetch("https://api.jolpi.ca/ergast/f1/current/races/?limit=100").then(r=>r.json()).then(d=>{setF1LiveCalendar(d?.MRData?.RaceTable?.Races||[]);setF1LastUpdated(new Date().toLocaleString("es-CO"));}).catch(()=>setF1LiveError("No se pudo actualizar el calendario.")).finally(()=>setF1LiveLoading(false));}} className="rounded-lg border border-red-400/30 px-3 py-2 text-xs text-red-300">↻ Actualizar</button></div>{f1LiveLoading&&<p className="mt-3 text-xs text-slate-400">Cargando calendario…</p>}{f1LiveError&&<p className="mt-3 text-xs text-amber-300">{f1LiveError}</p>}<div className="mt-4 space-y-2">{f1LiveCalendar.map((race:any)=><div key={race.round} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#101629] p-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/15 text-xs font-black text-red-300">{race.round}</span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{race.raceName}</p><p className="text-xs text-slate-400">{race.Circuit?.circuitName} · {race.Circuit?.Location?.country}</p></div><div className="text-right text-xs text-slate-300">{race.date}{race.time?` · ${race.time.slice(0,5)} UTC`:""}</div></div>)}</div><p className="mt-3 text-[10px] text-slate-500">Última consulta: {f1LastUpdated||"Pendiente"}. Fuente: Jolpica F1 API.</p></div>}
          {f1Tab==="Resultados"&&<div className="space-y-4"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-semibold">Campeonato de pilotos · 2026</h4><span className="text-[10px] text-slate-500">Datos automáticos · Jolpica F1</span></div>{f1DriverStandings.length?f1DriverStandings.map((item:any)=><div key={item.Driver?.driverId} className="mt-3 flex items-center gap-3 rounded-xl bg-[#101629] p-3"><span className={`w-8 text-center text-lg font-black ${item.position==="1"?"text-amber-300":"text-slate-400"}`}>{item.position}</span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.Driver?.givenName} {item.Driver?.familyName}</p><p className="text-[10px] text-slate-500">{item.Constructors?.[0]?.name}</p></div><strong className="text-sm text-[#36D6CE]">{item.points} pts</strong></div>):<p className="mt-3 text-xs text-slate-500">{f1LiveLoading?"Cargando tabla…":"Aún no hay posiciones disponibles."}</p>}</div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h4 className="font-semibold">Campeonato de constructores · 2026</h4><span className="text-[10px] text-slate-500">Datos automáticos</span></div>{f1ConstructorStandings.length?f1ConstructorStandings.map((item:any)=><div key={item.Constructor?.constructorId} className="mt-3 flex items-center gap-3 rounded-xl bg-[#101629] p-3"><span className={`w-8 text-center text-lg font-black ${item.position==="1"?"text-amber-300":"text-slate-400"}`}>{item.position}</span><p className="min-w-0 flex-1 text-sm font-semibold">{item.Constructor?.name}</p><strong className="text-sm text-[#36D6CE]">{item.points} pts</strong></div>):<p className="mt-3 text-xs text-slate-500">{f1LiveLoading?"Cargando tabla…":"Aún no hay posiciones disponibles."}</p>}</div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Resultados personales</h4><form onSubmit={e=>{e.preventDefault();if(!f1GrandPrix.trim())return;setF1Results(old=>[{id:Date.now(),grandPrix:f1GrandPrix.trim(),date:today(),driver:f1Driver,position:f1Position,points:Number(f1Points)||0},...old]);setF1GrandPrix("");}} className="mt-3 grid gap-2 sm:grid-cols-2"><input required value={f1GrandPrix} onChange={e=>setF1GrandPrix(e.target.value)} placeholder="Gran Premio" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><select value={f1Driver} onChange={e=>setF1Driver(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option>Max Verstappen</option><option>Otro piloto</option></select><input value={f1Position} onChange={e=>setF1Position(e.target.value)} placeholder="Posición" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input type="number" min="0" value={f1Points} onChange={e=>setF1Points(e.target.value)} placeholder="Puntos" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold sm:col-span-2">Guardar resultado</button></form><div className="mt-4 space-y-2">{f1Results.map(result=><div key={result.id} className="flex items-center justify-between rounded-xl bg-[#101629] p-3"><div><p className="text-sm font-semibold">{result.grandPrix}</p><p className="text-xs text-slate-400">{result.driver} · {result.date}</p></div><div className="text-right"><p className="font-bold text-[#36D6CE]">P{result.position}</p><p className="text-xs text-slate-400">{result.points} pts</p></div></div>)}{f1Results.length===0&&<p className="text-sm text-slate-500">Aún no has registrado resultados.</p>}</div></div>}
          {f1Tab==="Estadísticas"&&<div className="space-y-4"><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-xs text-slate-400">Grandes premios disputados</p><p className="mt-2 text-3xl font-black">{f1LiveCalendar.filter((r:any)=>new Date(r.date+"T23:59:00")<new Date()).length}</p></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-xs text-slate-400">Puntos de Max · campeonato</p><p className="mt-2 text-3xl font-black">{f1DriverStandings.find((x:any)=>x.Driver?.driverId==="max_verstappen")?.points||"—"}</p></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-xs text-slate-400">Victorias de Max · campeonato</p><p className="mt-2 text-3xl font-black">{f1DriverStandings.find((x:any)=>x.Driver?.driverId==="max_verstappen")?.wins||"—"}</p></div></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Tabla de rendimiento de pilotos</h4>{f1DriverStandings.slice(0,10).map((x:any)=><div key={x.Driver?.driverId} className="mt-3 flex items-center gap-3"><span className="w-6 text-xs text-slate-500">{x.position}</span><span className="flex-1 text-sm">{x.Driver?.familyName}</span><div className="h-2 w-1/3 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-red-500" style={{width:`${Math.max(2,Number(x.points)/(Number(f1DriverStandings[0]?.points)||1)*100)}%`}}/></div><strong className="w-16 text-right text-xs">{x.points} pts</strong></div>)}</div><p className="text-[10px] text-slate-500">Las posiciones y estadísticas se actualizan al consultar la API y cada 30 minutos mientras la app está abierta. Última consulta: {f1LastUpdated||"Pendiente"}.</p></div>}
          {f1Tab==="Noticias"&&<div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-xs font-bold tracking-widest text-red-300">F1 NEWSROOM</p><h4 className="mt-2 text-lg font-semibold">Noticias y actualidad</h4><p className="mt-2 text-sm text-slate-400">La API de resultados no incluye noticias editoriales. Para no mostrar titulares inventados o una lista desactualizada, esta sección conserva accesos a las salas de prensa oficiales.</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><a href="https://www.formula1.com/en/latest" target="_blank" rel="noreferrer" className="rounded-xl border border-red-400/20 bg-[#101629] p-4"><p className="text-xs font-bold text-red-300">FORMULA 1</p><p className="mt-2 font-semibold">Últimas noticias oficiales ↗</p></a><a href="https://www.redbullracing.com/int-en" target="_blank" rel="noreferrer" className="rounded-xl border border-red-400/20 bg-[#101629] p-4"><p className="text-xs font-bold text-red-300">ORACLE RED BULL RACING</p><p className="mt-2 font-semibold">Noticias del equipo ↗</p></a></div></div>}
        </div>}

        {activeSection === "Finanzas" && (
          <>
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                <p className="text-sm text-slate-400">Dinero disponible</p>
                <p className={`mt-3 break-words text-2xl font-bold ${balance < 0 ? "text-red-400" : "text-white"}`}>{money(balance)}</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                <p className="text-sm text-slate-400">Ingresos totales</p>
                <p className="mt-3 break-words text-2xl font-bold text-green-400">{money(income)}</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                <p className="text-sm text-slate-400">Gastos totales</p>
                <p className="mt-3 break-words text-2xl font-bold text-red-400">{money(expenses)}</p>
              </div>
            </div>


            <div className="mb-6 flex flex-wrap gap-2">
              {financeTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFinanceTab(tab)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    financeTab === tab
                      ? "bg-[#236BCE] text-white"
                      : "border border-slate-800 bg-[#17223b] text-slate-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>


            {financeTab === "Resumen" && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-6">
                  <h3 className="text-lg font-semibold">Ingresos vs. gastos</h3>
                  <p className="mb-6 mt-1 text-sm text-slate-500">Últimos seis meses · COP</p>
                  <div className="flex h-56 items-end justify-around gap-3 border-b border-slate-700 pb-2">
                    {monthlyChart.map((item) => (
                      <div key={item.key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                        <div className="flex h-full w-full items-end justify-center gap-1">
                          <div title={`Ingresos: ${money(item.income)}`} className="w-3 rounded-t-md bg-green-500 sm:w-5" style={{ height: `${item.income === 0 ? 0 : Math.max(3, (item.income / maxChartValue) * 100)}%` }} />
                          <div title={`Gastos: ${money(item.expenses)}`} className="w-3 rounded-t-md bg-red-500 sm:w-5" style={{ height: `${item.expenses === 0 ? 0 : Math.max(3, (item.expenses / maxChartValue) * 100)}%` }} />
                        </div>
                        <span className="text-xs capitalize text-slate-400">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-5 text-xs text-slate-400">
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500" />Ingresos</span>
                    <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-red-500" />Gastos</span>
                  </div>
                </div>


                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-6">
                    <h3 className="mb-2 text-lg font-semibold">Gastos por categoría</h3>
                    <p className="mb-5 text-sm text-slate-500">Este mes</p>
                    {categoryExpenses.length === 0 ? (
                      <p className="text-sm text-slate-500">Aún no hay gastos este mes.</p>
                    ) : (
                      categoryExpenses.map((item) => (
                        <div key={item.name} className="mb-4">
                          <div className="mb-2 flex justify-between gap-2 text-sm">
                            <span>{item.name}</span>
                            <span className="text-slate-400">{money(item.total)}</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-700">
                            <div className="h-2 rounded-full bg-[#236BCE]" style={{ width: `${(item.total / Math.max(...categoryExpenses.map((x) => x.total))) * 100}%` }} />
                          </div>
                        </div>
                      ))
                    )}
                  </div>


                  <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-6">
                    <h3 className="mb-4 text-lg font-semibold">Balance del mes</h3>
                    <p className="text-sm text-slate-400">Ingresos</p>
                    <p className="mt-1 text-2xl font-bold text-green-400">{money(monthlyIncome)}</p>
                    <p className="mt-4 text-sm text-slate-400">Gastos</p>
                    <p className="mt-1 text-2xl font-bold text-red-400">{money(monthlyExpenses)}</p>
                    <div className="mt-5 border-t border-slate-700 pt-4">
                      <p className="text-sm text-slate-400">Resultado mensual</p>
                      <p className={`mt-1 text-2xl font-bold ${monthlyIncome - monthlyExpenses < 0 ? "text-red-400" : "text-white"}`}>
                        {money(monthlyIncome - monthlyExpenses)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}


            {financeTab === "Movimientos" && (
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
                <form onSubmit={addTransaction} className="rounded-2xl border border-slate-800 bg-[#17223b] p-6 xl:col-span-2">
                  <h3 className="mb-5 text-lg font-semibold">Nuevo movimiento</h3>


                  <label className="mb-2 block text-sm text-slate-400">Tipo</label>
                  <div className="mb-5 grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => setType("Ingreso")} className={`rounded-xl px-3 py-3 text-sm font-semibold ${type === "Ingreso" ? "bg-green-600 text-white" : "bg-slate-800 text-slate-400"}`}>+ Ingreso</button>
                    <button type="button" onClick={() => setType("Gasto")} className={`rounded-xl px-3 py-3 text-sm font-semibold ${type === "Gasto" ? "bg-red-600 text-white" : "bg-slate-800 text-slate-400"}`}>− Gasto</button>
                  </div>


                  <label className="mb-2 block text-sm text-slate-400">Descripción</label>
                  <input required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ej. Pago de transporte" className="mb-4 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500" />


                  <label className="mb-2 block text-sm text-slate-400">Valor en pesos (COP)</label>
                  <input required type="number" min="1" step="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Ej. 15000" className="mb-4 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500" />


                  <label className="mb-2 block text-sm text-slate-400">Categoría</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="mb-4 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500">
                    {categories.map((item) => <option key={item}>{item}</option>)}
                  </select>


                  <label className="mb-2 block text-sm text-slate-400">Fecha</label>
                  <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mb-6 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500" />


                  <button type="submit" className="w-full rounded-xl bg-[#236BCE] px-5 py-3 text-sm font-semibold hover:bg-[#236BCE]">Registrar movimiento</button>
                </form>


                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-6 xl:col-span-3">
                  <h3 className="mb-5 text-lg font-semibold">Historial de movimientos</h3>
                  <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm">
                      <option>Todos</option>
                      <option>Ingreso</option>
                      <option>Gasto</option>
                    </select>
                    <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm">
                      <option>Todas</option>
                      {categories.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </div>


                  {filteredTransactions.length === 0 ? (
                    <p className="py-10 text-center text-sm text-slate-500">No hay movimientos para mostrar.</p>
                  ) : (
                    <div className="space-y-3">
                      {filteredTransactions.map((item) => (
                        <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#141e35] p-4">
                          <div>
                            <p className="font-medium">{item.description}</p>
                            <p className="mt-1 text-xs text-slate-500">{item.category} · {item.date}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-sm font-semibold ${item.type === "Ingreso" ? "text-green-400" : "text-red-400"}`}>
                              {item.type === "Ingreso" ? "+" : "-"}{money(item.amount)}
                            </span>
                            <button type="button" onClick={() => deleteTransaction(item.id)} className="rounded-lg px-2 py-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400" title="Eliminar">🗑</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}


            {financeTab === "Presupuestos" && (
              <>
                {budgetAlerts.length > 0 && (
                  <div className="mb-5 space-y-3">
                    {budgetAlerts.map((alert) => (
                      <div key={alert.category} className={`rounded-2xl border p-4 ${alert.exceededBy > 0 ? "border-red-500/40 bg-red-500/10" : "border-amber-500/30 bg-amber-500/10"}`}>
                        {alert.exceededBy > 0 ? (
                          <>
                            <p className="font-semibold text-red-300">⚠ Presupuesto excedido: {alert.category}</p>
                            <p className="mt-1 text-sm text-slate-200">Has gastado {money(alert.spent)}, es decir, {money(alert.exceededBy)} por encima de tu límite.</p>
                            <p className="mt-2 text-sm text-slate-400">Para evitar que vuelva a pasar: revisa qué compra elevó el gasto, evita nuevos gastos no esenciales de esta categoría y considera ajustar el presupuesto del próximo mes si el límite no era realista.</p>
                          </>
                        ) : (
                          <>
                            <p className="font-semibold text-amber-300">⚠ Vas cerca del límite: {alert.category}</p>
                            <p className="mt-1 text-sm text-slate-200">Ya utilizaste {Math.round(alert.percent)}% de tu presupuesto. Te quedan {money(alert.limit - alert.spent)}.</p>
                            <p className="mt-2 text-sm text-slate-400">Antes de comprar, revisa cuánto te queda y prioriza lo necesario.</p>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
                <form onSubmit={saveBudget} className="rounded-2xl border border-slate-800 bg-[#17223b] p-6 xl:col-span-2">
                  <h3 className="mb-5 text-lg font-semibold">Crear presupuesto</h3>
                  <label className="mb-2 block text-sm text-slate-400">Categoría</label>
                  <select value={budgetCategory} onChange={(e) => setBudgetCategory(e.target.value)} className="mb-4 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm">
                    {categories.filter((item) => item !== "Salario" && item !== "Ahorros").map((item) => <option key={item}>{item}</option>)}
                  </select>
                  <label className="mb-2 block text-sm text-slate-400">Límite mensual (COP)</label>
                  <input required type="number" min="1" value={budgetAmount} onChange={(e) => setBudgetAmount(e.target.value)} placeholder="Ej. 200000" className="mb-6 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500" />
                  <button type="submit" className="w-full rounded-xl bg-[#236BCE] px-5 py-3 text-sm font-semibold hover:bg-[#236BCE]">Guardar presupuesto</button>
                  <p className="mt-4 text-xs text-slate-500">Si ya existe un presupuesto para esa categoría, se actualizará.</p>
                </form>


                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-6 xl:col-span-3">
                  <h3 className="mb-5 text-lg font-semibold">Seguimiento de presupuestos</h3>
                  {budgets.length === 0 ? (
                    <p className="py-10 text-center text-sm text-slate-500">Todavía no has creado presupuestos.</p>
                  ) : (
                    budgets.map((budget) => {
                      const spent = monthlyTransactions
                        .filter((item) => item.type === "Gasto" && item.category === budget.category)
                        .reduce((sum, item) => sum + item.amount, 0);
                      const percent = (spent / budget.limit) * 100;
                      const exceeded = spent > budget.limit;


                      return (
                        <div key={budget.category} className="mb-6 rounded-xl border border-slate-800 bg-[#141e35] p-4">
                          <div className="flex flex-wrap justify-between gap-2">
                            <p className="font-semibold">{budget.category}</p>
                            <button onClick={() => deleteBudget(budget.category)} className="text-xs text-slate-500 hover:text-red-400">Eliminar</button>
                          </div>
                          <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
                            <span className={exceeded ? "text-red-400" : "text-slate-400"}>{money(spent)} gastados</span>
                            <span className="text-slate-400">Límite: {money(budget.limit)}</span>
                          </div>
                          <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-700">
                            <div className={`h-3 rounded-full ${exceeded ? "bg-red-500" : percent >= 80 ? "bg-amber-500" : "bg-[#236BCE]"}`} style={{ width: `${Math.min(100, percent)}%` }} />
                          </div>
                          <p className={`mt-2 text-xs ${exceeded ? "text-red-400" : percent >= 80 ? "text-amber-400" : "text-slate-500"}`}>
                            {exceeded ? `Superaste el límite por ${money(spent - budget.limit)}` : `Has utilizado ${Math.round(percent)}% del presupuesto`}
                          </p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
              </>
            )}


            {financeTab === "Ahorros" && (
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
                <form onSubmit={addGoal} className="rounded-2xl border border-slate-800 bg-[#17223b] p-6 xl:col-span-2">
                  <h3 className="mb-5 text-lg font-semibold">Nueva meta de ahorro</h3>
                  <label className="mb-2 block text-sm text-slate-400">Nombre de la meta</label>
                  <input required value={goalName} onChange={(e) => setGoalName(e.target.value)} placeholder="Ej. Comprar un computador" className="mb-4 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500" />
                  <label className="mb-2 block text-sm text-slate-400">Valor objetivo (COP)</label>
                  <input required type="number" min="1" value={goalTarget} onChange={(e) => setGoalTarget(e.target.value)} placeholder="Ej. 3000000" className="mb-6 w-full rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm outline-none focus:border-blue-500" />
                  <button type="submit" className="w-full rounded-xl bg-[#236BCE] px-5 py-3 text-sm font-semibold hover:bg-[#236BCE]">Crear meta</button>
                </form>


                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-6 xl:col-span-3">
                  <h3 className="mb-5 text-lg font-semibold">Mis metas de ahorro</h3>
                  {goals.length === 0 ? (
                    <p className="py-10 text-center text-sm text-slate-500">Todavía no tienes metas. ¡Crea la primera!</p>
                  ) : (
                    goals.map((goal) => {
                      const percent = goalProgress(goal);
                      return (
                        <div key={goal.id} className="mb-5 rounded-xl border border-slate-800 bg-[#141e35] p-4">
                          <div className="flex flex-wrap justify-between gap-2">
                            <p className="font-semibold">{goal.name}</p>
                            <button onClick={() => deleteGoal(goal.id)} className="text-xs text-slate-500 hover:text-red-400">Eliminar</button>
                          </div>
                          <div className="mt-3 flex justify-between gap-2 text-sm">
                            <span className="text-[#36D6CE]">{money(Number(goal.saved) || 0)}</span>
                            <span className="text-slate-400">Meta: {money(Number(goal.target) || 0)}</span>
                          </div>
                          <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-700">
                            <div className="h-3 rounded-full bg-[#236BCE]" style={{ width: `${percent}%` }} />
                          </div>
                          <p className="mt-2 text-xs text-slate-500">{Math.round(percent)}% completado</p>
                          {Number(goal.saved) >= Number(goal.target) ? (
                            <p className="mt-3 text-sm font-semibold text-green-400">¡Meta alcanzada! 🎉</p>
                          ) : (
                            <div className="mt-4 flex flex-wrap gap-2">
                              <input type="number" min="1" placeholder="Valor del aporte" value={contributions[goal.id] || ""} onChange={(e) => setContributions((previous) => ({ ...previous, [goal.id]: e.target.value }))} className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#101629] px-3 py-2 text-sm outline-none focus:border-blue-500" />
                              <button type="button" onClick={() => addContribution(goal.id)} className="rounded-xl bg-[#236BCE] px-4 py-2 text-sm font-semibold hover:bg-[#236BCE]">Añadir aporte</button>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </>
        )}


        {activeSection === "Organización" && (
          <div className="space-y-6">
            {/* Resumen diario: vista rápida al entrar a Organización */}
            <section className="rounded-2xl border border-[#236BCE]/30 bg-gradient-to-br from-[#142747] via-[#111c30] to-[#0d1525] p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#36D6CE]">Tu centro de productividad</p>
                  <h3 className="mt-1 text-2xl font-bold">Resumen de hoy</h3>
                  <p className="mt-1 text-sm capitalize text-slate-400">{new Date().toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
                <div className="rounded-xl border border-[#36D6CE]/20 bg-[#236BCE]/10 px-4 py-3 text-right">
                  <p className="text-xs text-[#36D6CE]">Tareas por completar hoy</p>
                  <p className="text-2xl font-bold text-white">{tasks.filter((task) => !task.completed && task.dueDate === today()).length}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-slate-700/70 bg-[#101629]/60 p-4">
                  <div className="mb-3 flex items-center justify-between"><h4 className="text-sm font-semibold">Pendientes de hoy</h4><span className="text-lg">📌</span></div>
                  {tasks.filter((task) => !task.completed && task.dueDate === today()).length ? (
                    <div className="space-y-2">
                      {tasks.filter((task) => !task.completed && task.dueDate === today()).slice(0, 3).map((task) => (
                        <div key={task.id} className="flex items-center gap-2 text-sm"><button type="button" onClick={() => toggleTask(task.id)} className="h-4 w-4 shrink-0 rounded border border-slate-500 hover:border-[#36D6CE]" aria-label={`Completar ${task.title}`} /><span className="min-w-0 flex-1 truncate text-slate-200">{task.title}</span></div>
                      ))}
                    </div>
                  ) : <p className="text-sm text-slate-500">No tienes tareas pendientes para hoy.</p>}
                </div>

                <div className="rounded-xl border border-slate-700/70 bg-[#101629]/60 p-4">
                  <div className="mb-3 flex items-center justify-between"><h4 className="text-sm font-semibold">Próximos eventos</h4><span className="text-lg">🗓️</span></div>
                  {academicCalendarEvents.filter((item) => item.date >= today()).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 3).length ? (
                    <div className="space-y-2">
                      {academicCalendarEvents.filter((item) => item.date >= today()).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 3).map((item) => (
                        <div key={item.id} className="border-b border-slate-800 pb-2 last:border-0"><p className="truncate text-sm text-slate-200">{item.title}</p><p className="text-xs text-[#36D6CE]">{item.date} · {item.time}</p></div>
                      ))}
                    </div>
                  ) : <p className="text-sm text-slate-500">Todavía no tienes eventos próximos.</p>}
                </div>

                <div className="rounded-xl border border-slate-700/70 bg-[#101629]/60 p-4">
                  <div className="mb-3 flex items-center justify-between"><h4 className="text-sm font-semibold">Actividades vencidas</h4><span className="text-lg">⚠️</span></div>
                  {tasks.filter((task) => !task.completed && task.dueDate < today()).length ? (
                    <div className="space-y-2">
                      {tasks.filter((task) => !task.completed && task.dueDate < today()).sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 3).map((task) => (
                        <div key={task.id}><p className="truncate text-sm text-slate-200">{task.title}</p><p className="text-xs text-red-300">Vencida · {task.dueDate}</p></div>
                      ))}
                    </div>
                  ) : <p className="text-sm text-slate-500">¡Excelente! No tienes actividades vencidas.</p>}
                </div>
              </div>

              <form onSubmit={addTask} className="mt-4 flex flex-col gap-2 rounded-xl border border-slate-700/70 bg-[#101629]/60 p-3 sm:flex-row">
                <input required value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Agregar una tarea rápidamente..." className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#17223b] px-3 py-3 text-sm outline-none focus:border-blue-500" />
                <input aria-label="Fecha límite de la tarea rápida" type="date" value={taskDueDate} onChange={(e) => setTaskDueDate(e.target.value)} className="rounded-lg border border-slate-700 bg-[#17223b] px-3 py-3 text-sm" />
                <button type="submit" className="rounded-lg bg-[#236BCE] px-5 py-3 text-sm font-semibold hover:bg-[#236BCE]">＋ Añadir tarea</button>
              </form>
            </section>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {[{ label: "Pendientes", value: tasks.filter((task) => !task.completed).length, color: "text-amber-300" }, { label: "Vencidas", value: tasks.filter((task) => !task.completed && task.dueDate < today()).length, color: "text-red-300" }, { label: "Eventos este mes", value: selectedMonthEvents.length, color: "text-[#36D6CE]" }, { label: "Hábitos de hoy", value: habits.filter((habit) => habit.completedDates.includes(today())).length + "/" + habits.length, color: "text-green-300" }].map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-800 bg-[#17223b] p-4"><p className="text-sm text-slate-400">{item.label}</p><p className={`mt-2 text-3xl font-bold ${item.color}`}>{item.value}</p></div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5 xl:col-span-2">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div><p className="text-xs font-semibold uppercase tracking-widest text-[#36D6CE]">Tu agenda</p><h3 className="mt-1 text-xl font-bold">Calendario</h3></div>
                  <div className="flex gap-2"><button onClick={() => setCalendarView("Mes")} className={`rounded-lg px-3 py-2 text-sm ${calendarView === "Mes" ? "bg-[#236BCE]" : "bg-slate-800 text-slate-300"}`}>Mes</button><button onClick={() => setCalendarView("Semana")} className={`rounded-lg px-3 py-2 text-sm ${calendarView === "Semana" ? "bg-[#236BCE]" : "bg-slate-800 text-slate-300"}`}>Semana</button></div>
                </div>
                <div className="mb-4 flex items-center justify-between"><button onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1))} className="rounded-lg bg-slate-800 px-3 py-2">←</button><h4 className="font-semibold capitalize">{calendarDate.toLocaleDateString("es-CO", { month: "long", year: "numeric" })}</h4><button onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1))} className="rounded-lg bg-slate-800 px-3 py-2">→</button></div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500">{["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => <div key={day} className="py-2">{day}</div>)}</div>
                <div className={`grid grid-cols-7 gap-1 ${calendarView === "Semana" ? "grid-rows-1" : ""}`}>
                  {visibleCalendarDays.map((day) => {
                    const key = dateKey(day); const dayTasks = tasks.filter((task) => task.dueDate === key && !task.completed); const dayEvents = academicCalendarEvents.filter((item) => item.date === key); const isToday = key === today(); const inMonth = day.getMonth() === calendarDate.getMonth();
                    return <div key={key} className={`min-h-20 rounded-lg border p-1 sm:min-h-24 ${isToday ? "border-blue-500 bg-[#236BCE]/10" : "border-slate-800 bg-[#141e35]"} ${!inMonth && calendarView === "Mes" ? "opacity-35" : ""}`}><p className={`mb-1 text-xs ${isToday ? "font-bold text-[#36D6CE]" : "text-slate-400"}`}>{day.getDate()}</p><div className="space-y-1">{dayEvents.slice(0, 2).map((item) => <div key={item.id} title={item.title} className="truncate rounded bg-[#9B79F5]/20 px-1 py-0.5 text-[9px] text-[#9B79F5]">{item.title}</div>)}{dayTasks.slice(0, 2).map((task) => <div key={task.id} title={task.title} className="truncate rounded bg-[#236BCE]/20 px-1 py-0.5 text-[9px] text-[#36D6CE]">{task.title}</div>)}{dayEvents.length + dayTasks.length > 4 && <p className="text-[9px] text-slate-500">+ más</p>}</div></div>;
                  })}
                </div>
                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400"><span>🟣 Eventos</span><span>🔵 Tareas pendientes</span><span>Contorno azul: hoy</span></div>
              </div>
              <div className="space-y-5">
                <form onSubmit={addCalendarEvent} className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                  <h3 className="mb-4 font-semibold">＋ Agregar evento</h3>
                  <input required value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} placeholder="Nombre del evento" className="mb-3 w-full rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm" />
                  <div className="grid grid-cols-2 gap-2"><input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="min-w-0 rounded-xl border border-slate-700 bg-[#101629] px-2 py-3 text-xs" /><input type="time" value={eventTime} onChange={(e) => setEventTime(e.target.value)} className="min-w-0 rounded-xl border border-slate-700 bg-[#101629] px-2 py-3 text-xs" /></div>
                  <select value={eventCategory} onChange={(e) => setEventCategory(e.target.value)} className="my-3 w-full rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm">{["Tarea y Entrega", "Examen y Evaluación"].map((item) => <option key={item}>{item}</option>)}</select>
                  <textarea value={eventNotes} onChange={(e) => setEventNotes(e.target.value)} placeholder="Detalles (opcional)" rows={2} className="mb-3 w-full rounded-xl border border-slate-700 bg-[#101629] px-3 py-2 text-sm" />
                  <button className="w-full rounded-xl bg-[#236BCE] px-4 py-3 text-sm font-semibold">Guardar en calendario</button>
                </form>
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Próximos eventos</h3><button onClick={requestReminders} className="text-xs text-[#36D6CE]">{remindersEnabled ? "Avisos activados ✓" : "Activar avisos"}</button></div>{academicCalendarEvents.filter((item) => item.date >= today()).sort((a,b) => (a.date+a.time).localeCompare(b.date+b.time)).slice(0,4).map((item) => <div key={item.id} className="mb-3 flex justify-between gap-2 border-b border-slate-800 pb-3"><div><p className="text-sm font-medium">{item.title}</p><p className="text-xs text-slate-500">{item.date} · {item.time} · {item.category}</p></div><button onClick={() => setCalendarEvents((old) => old.filter((event) => event.id !== item.id))} className="text-xs text-slate-500 hover:text-red-300">×</button></div>)}{academicCalendarEvents.filter((item) => item.date >= today()).length === 0 && <p className="text-sm text-slate-500">No tienes eventos próximos.</p>}<p className="mt-2 text-[11px] text-slate-500">Los avisos del navegador funcionan mientras Personal Hub esté abierto y hayas dado permiso.</p></div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="mb-4 text-lg font-semibold">Lista de pendientes priorizados</h3><div className="space-y-2">{tasks.filter((task) => !task.completed).sort((a,b) => ({Alta:0,Media:1,Baja:2}[a.priority] - {Alta:0,Media:1,Baja:2}[b.priority]) || a.dueDate.localeCompare(b.dueDate)).slice(0,6).map((task) => <div key={task.id} className="flex items-center justify-between gap-2 rounded-xl bg-[#141e35] p-3"><div className="min-w-0"><p className="truncate text-sm">{task.title}</p><p className="text-xs text-slate-500">{task.dueDate} · <span className={task.priority === "Alta" ? "text-red-300" : task.priority === "Media" ? "text-amber-300" : "text-green-300"}>{task.priority}</span></p></div><button onClick={() => toggleTask(task.id)} className="rounded-lg bg-slate-800 px-3 py-2 text-xs">Hecha</button></div>)}{tasks.filter((task) => !task.completed).length === 0 && <p className="text-sm text-slate-500">¡No tienes pendientes!</p>}</div></div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="mb-4 text-lg font-semibold">Hábitos y rutinas</h3><form onSubmit={addHabit} className="mb-4 flex gap-2"><input value={habitName} onChange={(e) => setHabitName(e.target.value)} placeholder="Ej. Leer 20 minutos" className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-xl bg-[#236BCE] px-4 text-sm">Añadir</button></form>{habits.map((habit) => <div key={habit.id} className="mb-2 flex items-center justify-between rounded-xl bg-[#141e35] p-3"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={habit.completedDates.includes(today())} onChange={() => toggleHabit(habit.id)} className="accent-blue-500"/>{habit.name}</label><button onClick={() => setHabits((old) => old.filter((item) => item.id !== habit.id))} className="text-xs text-slate-500">Eliminar</button></div>)}{habits.length === 0 && <p className="text-sm text-slate-500">Agrega hábitos que quieras mantener.</p>}</div>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="mb-3 text-lg font-semibold">Temporizador de concentración</h3><p className="mb-3 text-sm text-slate-400">Concéntrate durante {pomodoroMinutes} minutos y luego toma un descanso.</p><div className="py-3 text-center text-5xl font-bold tabular-nums text-[#36D6CE]">{String(Math.floor(pomodoroSeconds/60)).padStart(2,"0")}:{String(pomodoroSeconds%60).padStart(2,"0")}</div><div className="mt-4 flex flex-wrap justify-center gap-2"><button onClick={() => { if (pomodoroRunning) { setPomodoroSeconds(Math.max(0, Math.ceil(((pomodoroEndAt || Date.now()) - Date.now()) / 1000))); setPomodoroRunning(false); setPomodoroEndAt(null); } else { setPomodoroEndAt(Date.now() + pomodoroSeconds * 1000); setPomodoroRunning(true); } }} className="rounded-xl bg-[#236BCE] px-5 py-3 text-sm font-semibold">{pomodoroRunning ? "Pausar" : "Iniciar"}</button><button onClick={() => { setPomodoroRunning(false); setPomodoroEndAt(null); setPomodoroSeconds(pomodoroMinutes*60); }} className="rounded-xl bg-slate-700 px-5 py-3 text-sm">Reiniciar</button><select value={pomodoroMinutes} onChange={(e) => { const value = Number(e.target.value); setPomodoroMinutes(value); setPomodoroRunning(false); setPomodoroEndAt(null); setPomodoroSeconds(value*60); }} className="rounded-xl border border-slate-700 bg-[#101629] px-3 text-sm"><option value={15}>15 min</option><option value={25}>25 min</option><option value={45}>45 min</option><option value={50}>50 min</option></select></div></div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="mb-4 text-lg font-semibold">Notas rápidas</h3><form onSubmit={addQuickNote} className="space-y-2"><input value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="Título" className="w-full rounded-xl border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} placeholder="Escribe una idea, recordatorio o apunte..." rows={3} className="w-full rounded-xl border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-xl bg-[#236BCE] px-4 py-2 text-sm font-semibold">Guardar nota</button></form><div className="mt-4 space-y-2">{quickNotes.slice(0,5).map((note) => <div key={note.id} className="rounded-xl bg-[#141e35] p-3"><div className="flex justify-between gap-2"><p className="text-sm font-semibold">{note.title}</p><button onClick={() => setQuickNotes((old) => old.filter((item) => item.id !== note.id))} className="text-xs text-slate-500">Eliminar</button></div><p className="mt-1 whitespace-pre-wrap text-sm text-slate-400">{note.content}</p><p className="mt-2 text-[10px] text-slate-600">{note.updatedAt}</p></div>)}</div></div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="mb-4 text-lg font-semibold">Todas mis tareas</h3><form onSubmit={addTask} className="grid grid-cols-1 gap-3 md:grid-cols-2"><input required value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="Nombre de la tarea" className="rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"/><input required type="date" value={taskDueDate} onChange={(e) => setTaskDueDate(e.target.value)} className="rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"/><textarea value={taskNotes} onChange={(e) => setTaskNotes(e.target.value)} placeholder="Descripción o notas" className="rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"/><div className="flex gap-2"><select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value as PersonalTask["priority"])} className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"><option>Alta</option><option>Media</option><option>Baja</option></select><select value={taskCategory} onChange={(e) => setTaskCategory(e.target.value)} className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"><option>Personal</option><option>Estudios</option><option>Trabajo</option><option>Familia</option><option>Salud</option><option>Trámites</option><option>Otros</option></select></div><button className="rounded-xl bg-[#236BCE] px-4 py-3 text-sm font-semibold md:col-span-2">＋ Crear tarea</button></form><div className="mt-4 space-y-2">{tasks.map((task) => <div key={task.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#141e35] p-3"><label className="flex min-w-0 flex-1 items-center gap-2 text-sm"><input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} className="accent-blue-500"/><span className={task.completed ? "text-slate-500 line-through" : ""}>{task.title} <span className="text-xs text-slate-500">· {task.dueDate} · {task.priority}</span></span></label><button onClick={() => deleteTask(task.id)} className="text-xs text-red-300">Eliminar</button></div>)}</div></div>
          </div>
        )}

        {activeSection === "Estudios" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-[#142544] to-[#17223b] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#36D6CE]">Centro académico</p>
              <h2 className="mt-2 text-2xl font-bold">Estudios</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">Organiza tus materias, registra evaluaciones y calcula tus notas con ponderaciones personalizables. Preparado para el colegio y tu futura formación en aviación.</p>
              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                <div className="rounded-xl bg-[#101629]/70 p-4"><p className="text-xs text-slate-500">Materias</p><p className="mt-1 text-2xl font-bold">{subjects.length}</p></div>
                <div className="rounded-xl bg-[#101629]/70 p-4"><p className="text-xs text-slate-500">Promedio registrado</p><p className="mt-1 text-2xl font-bold">{overallAverage === null ? "—" : overallAverage.toFixed(2)}<span className="text-sm text-slate-500"> / 4</span></p></div>
                <div className="col-span-2 rounded-xl bg-[#101629]/70 p-4 md:col-span-1"><p className="text-xs text-slate-500">Escala del colegio</p><p className="mt-1 text-sm font-semibold">1 Limited · 2 Emerging · 3 Accelerating · 4 Advanced</p></div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[0.8fr_1.2fr]">
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                  <h3 className="mb-4 text-lg font-semibold">＋ Agregar materia</h3>
                  <form onSubmit={addSubject} className="space-y-3">
                    <input required value={subjectName} onChange={(e) => setSubjectName(e.target.value)} placeholder="Nombre de la materia" className="w-full rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm" />
                    <div className="grid grid-cols-2 gap-2"><select value={subjectPeriod} onChange={(e) => setSubjectPeriod(e.target.value)} className="min-w-0 rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"><option>Periodo 1</option><option>Periodo 2</option><option>Periodo 3</option><option>Periodo 4</option><option>Anual</option><option>Curso</option></select><select value={subjectTarget} onChange={(e) => setSubjectTarget(e.target.value)} className="min-w-0 rounded-xl border border-slate-700 bg-[#101629] px-3 py-3 text-sm"><option value="2">Meta: 2</option><option value="3">Meta: 3</option><option value="3.5">Meta: 3.5</option><option value="4">Meta: 4</option></select></div>
                    <button className="w-full rounded-xl bg-[#236BCE] px-4 py-3 text-sm font-semibold hover:bg-[#236BCE]">Crear materia</button>
                  </form>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                  <h3 className="mb-3 text-lg font-semibold">Mis materias</h3>
                  {subjects.length === 0 && <p className="text-sm text-slate-500">Todavía no tienes materias. Agrégalas cuando quieras; no necesitas esperar al horario de grado 11.</p>}
                  <div className="space-y-2">{subjects.map((subject) => { const grade = subjectGrade(subject); const selected = selectedSubjectId === subject.id; return <div key={subject.id} className={`rounded-xl border p-3 ${selected ? "border-blue-500 bg-[#236BCE]/10" : "border-slate-800 bg-[#141e35]"}`}><div className="flex items-center justify-between gap-2"><button onClick={() => setSelectedSubjectId(subject.id)} className="min-w-0 flex-1 text-left"><p className="truncate text-sm font-semibold">{subject.name}</p><p className="mt-1 text-xs text-slate-500">{subject.period} · Meta {subject.target.toFixed(1)}</p></button><div className="text-right"><p className="text-lg font-bold">{grade === null ? "—" : grade.toFixed(2)}</p><p className="text-[10px] text-slate-500">/ 4.00</p></div></div><div className="mt-2 flex justify-end"><button onClick={() => deleteSubject(subject.id)} className="text-xs text-red-300">Eliminar materia</button></div></div>; })}</div>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                {!selectedSubject ? <div className="flex min-h-64 flex-col items-center justify-center text-center"><span className="text-4xl">📘</span><h3 className="mt-3 text-lg font-semibold">Selecciona una materia</h3><p className="mt-2 max-w-sm text-sm text-slate-500">Aquí podrás configurar porcentajes, registrar notas y simular resultados.</p></div> : <>
                  <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-widest text-[#36D6CE]">Detalle de materia</p><h3 className="mt-1 text-xl font-bold">{selectedSubject.name}</h3><p className="text-xs text-slate-500">{selectedSubject.period} · Objetivo: {selectedSubject.target.toFixed(1)} / 4</p></div><div className="text-right"><p className="text-3xl font-bold">{subjectGrade(selectedSubject) === null ? "—" : subjectGrade(selectedSubject)!.toFixed(2)}</p><p className="text-xs text-slate-500">Nota actual / 4</p></div></div>
                  <div className="mt-5 rounded-xl bg-[#141e35] p-4"><div className="flex justify-between text-sm"><span className="text-slate-400">Porcentajes asignados</span><strong className={Math.abs(componentWeightTotal - 100) < 0.01 ? "text-emerald-300" : "text-amber-300"}>{Number(componentWeightTotal.toFixed(1))}% / 100%</strong></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-[#236BCE]" style={{ width: `${Math.min(100, Math.max(0, componentWeightTotal))}%` }} /></div><p className="mt-2 text-xs text-slate-500">La nota se calcula con los componentes que ya tienen evaluaciones. Los porcentajes deben sumar 100 % para completar la distribución.</p></div>
                  <div className="mt-5"><h4 className="mb-3 font-semibold">Componentes de evaluación</h4>
                    {selectedSubject.components.length === 0 && <p className="mb-3 text-sm text-slate-500">Ejemplo: Examen 60 %, talleres 25 %, participación 15 %. Tú decides cómo repartirlo.</p>}
                    <div className="space-y-3">{selectedSubject.components.map((component) => { const grades = component.evaluations; const average = grades.length ? grades.reduce((sum, item) => sum + item.grade, 0) / grades.length : null; return <div key={component.id} className="rounded-xl border border-slate-800 bg-[#141e35] p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold">{component.name}</p><p className="text-xs text-slate-500">Promedio: {average === null ? "Sin notas" : `${average.toFixed(2)} / 4`} · {grades.length} evaluación(es)</p></div><div className="flex items-center gap-2"><label className="text-xs text-slate-400">Peso %</label><input aria-label={`Porcentaje de ${component.name}`} type="number" min="0" max="100" value={component.weight} onChange={(e) => updateComponentWeight(selectedSubject.id, component.id, Number(e.target.value))} className="w-20 rounded-lg border border-slate-700 bg-[#101629] px-2 py-2 text-sm"/><button onClick={() => deleteComponent(selectedSubject.id, component.id)} className="text-xs text-red-300">Quitar</button></div></div>
                      <form onSubmit={(e) => addEvaluation(e, component.id)} className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"><input required value={evaluationTitle} onChange={(e) => setEvaluationTitle(e.target.value)} placeholder="Ej. Examen final" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><div className="flex gap-2"><input required type="number" min="1" max="4" step="0.1" value={evaluationGrade} onChange={(e) => setEvaluationGrade(e.target.value)} aria-label="Nota de 1 a 4" className="w-24 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input type="date" value={evaluationDate} onChange={(e) => setEvaluationDate(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#101629] px-2 py-2 text-xs"/></div><input value={evaluationNotes} onChange={(e) => setEvaluationNotes(e.target.value)} placeholder="Observaciones (opcional)" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm sm:col-span-2"/><button className="rounded-lg bg-[#236BCE] px-3 py-2 text-sm font-semibold sm:col-span-2">＋ Registrar evaluación</button></form>
                      {grades.length > 0 && <div className="mt-3 space-y-2">{grades.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#101629] px-3 py-2 text-sm"><div><p className="font-medium">{item.title} <span className="ml-2 text-[#36D6CE]">{item.grade.toFixed(1)}</span></p><p className="text-xs text-slate-500">{item.date}{item.notes ? ` · ${item.notes}` : ""}</p></div><button onClick={() => deleteEvaluation(selectedSubject.id, component.id, item.id)} className="text-xs text-red-300">Eliminar</button></div>)}</div>}
                    </div>; })}</div>
                    <form onSubmit={addGradeComponent} className="mt-4 rounded-xl border border-dashed border-slate-700 p-4"><h4 className="mb-3 text-sm font-semibold">＋ Nuevo componente / porcentaje</h4><div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_100px_auto]"><input required value={componentName} onChange={(e) => setComponentName(e.target.value)} placeholder="Ej. Examen, talleres, proyectos" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input required type="number" min="0" max="100" value={componentWeight} onChange={(e) => setComponentWeight(e.target.value)} placeholder="%" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Agregar</button></div></form>
                  </div>
                  <div className="mt-5 rounded-xl border border-slate-800 bg-[#141e35] p-4"><h4 className="font-semibold">🧮 Simulador de nota</h4><p className="mt-1 text-xs text-slate-400">Elige uno de tus componentes y prueba qué pasaría si obtienes una nota determinada en una próxima evaluación. No cambia tus calificaciones reales.</p>{selectedSubject.components.length === 0 ? <p className="mt-3 text-sm text-amber-300">Primero crea componentes como Exámenes, Talleres o Participación.</p> : <><div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"><label className="text-xs text-slate-400">¿En qué componente sería?<select value={simulatedComponentId || selectedSubject.components[0].id} onChange={(e) => setSimulatedComponentId(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm">{selectedSubject.components.map((component) => <option key={component.id} value={component.id}>{component.name} · {component.weight}%</option>)}</select></label><label className="text-xs text-slate-400">Nota hipotética (1 a 4)<input type="number" min="1" max="4" step="0.1" value={simulatedGrade} onChange={(e) => setSimulatedGrade(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/></label></div><div className="mt-3 rounded-lg bg-[#101629] p-3"><p className="text-xs text-slate-500">Promedio actual</p><p className="text-lg font-semibold">{subjectGrade(selectedSubject) === null ? "Sin notas" : `${subjectGrade(selectedSubject)!.toFixed(2)} / 4`}</p><p className="mt-2 text-xs text-slate-500">Promedio proyectado con esa nueva evaluación</p><p className="text-2xl font-bold text-[#36D6CE]">{simulatedFinal === null ? "—" : `${simulatedFinal.toFixed(2)} / 4`}</p><p className="mt-1 text-xs text-slate-500">La simulación agrega una nota hipotética al promedio del componente elegido, respetando su porcentaje.</p></div></>}</div>
                </>}
              </div>
            </div>
            <section className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                <div><p className="text-xs font-semibold uppercase tracking-widest text-[#36D6CE]">Tu trayectoria</p><h3 className="mt-1 text-lg font-bold">Espacio de aprendizaje</h3><p className="text-xs text-slate-400">Cambia entre tu etapa escolar y tu futura formación aeronáutica.</p></div>
                <select value={studyStage} onChange={(e) => setStudyStage(e.target.value)} className="rounded-xl border border-slate-700 bg-[#101629] px-4 py-3 text-sm"><option>Colegio</option><option>Universidad</option><option>Escuela de aviación</option><option>Formación profesional</option></select>
              </div>
              <div className="flex flex-wrap gap-2">{["Dashboard","Calendario","Horario","Rendimiento","Plan de estudio","Biblioteca","Hábitos","Calculadora","Asistencia","Proyectos","Temporizador","Flashcards","Competencias"].map((tab) => <button key={tab} onClick={() => setStudyTab(tab)} className={`rounded-xl px-3 py-2 text-xs font-semibold ${studyTab === tab ? "bg-[#236BCE] text-white" : "border border-slate-700 bg-[#17223b] text-slate-300 hover:bg-slate-800"}`}>{tab}</button>)}</div>
              {studyStage === "Escuela de aviación" && <div className="rounded-2xl border border-blue-900/70 bg-gradient-to-r from-[#102544] to-[#17223b] p-5"><p className="text-xs font-semibold uppercase tracking-widest text-sky-300">✈️ Modo formación aeronáutica</p><h4 className="mt-1 text-lg font-bold">Prepara tu etapa como estudiante de aviación</h4><p className="mt-1 text-xs text-slate-300">Puedes crear cursos y hacer seguimiento de materias aeronáuticas. Estas son áreas de estudio sugeridas, no un pensum oficial de una escuela.</p><div className="mt-3 flex flex-wrap gap-2">{["Aerodinámica","Meteorología","Navegación aérea","Reglamentación aeronáutica","Factores humanos","Comunicaciones aeronáuticas","Inglés aeronáutico","Rendimiento y planificación"].map((name) => <button key={name} onClick={() => { const exists = subjects.some((subject) => subject.name.toLowerCase() === name.toLowerCase()); if (!exists) { const created: SchoolSubject = { id: Date.now() + Math.floor(Math.random() * 1000), name, period: "Curso", target: 3, components: [] }; setSubjects((old) => [...old, created]); setSelectedSubjectId(created.id); } }} className="rounded-lg border border-sky-900 bg-[#101629]/70 px-3 py-2 text-xs text-sky-100 hover:bg-blue-900/50">+ {name}</button>)}</div></div>}
              {studyTab === "Dashboard" && <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-4"><p className="text-xs text-slate-400">Materias / cursos</p><p className="mt-1 text-2xl font-bold">{subjects.length}</p><p className="text-xs text-slate-500">En {studyStage.toLowerCase()}</p></div>
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-4"><p className="text-xs text-slate-400">Promedio general</p><p className="mt-1 text-2xl font-bold">{overallAverage === null ? "—" : `${overallAverage.toFixed(2)} / 4`}</p><p className="text-xs text-slate-500">Solo materias con notas</p></div>
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-4"><p className="text-xs text-slate-400">Próximas entregas</p><p className="mt-1 text-2xl font-bold">{academicCalendarEvents.filter((item) => item.date >= today()).length}</p><p className="text-xs text-slate-500">Eventos académicos pendientes</p></div>
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-4"><p className="text-xs text-slate-400">Tarjetas de memoria</p><p className="mt-1 text-2xl font-bold">{studyCards.length}</p><p className="text-xs text-slate-500">Listas para repasar</p></div>
                <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5 md:col-span-2 xl:col-span-4"><h4 className="font-semibold">Resumen de rendimiento por materia</h4><div className="mt-4 space-y-3">{subjects.map((subject) => { const grade = subjectGrade(subject); return <div key={subject.id}><div className="mb-1 flex justify-between text-xs"><span>{subject.name}</span><span>{grade === null ? "Sin notas" : `${grade.toFixed(2)} / 4`}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-[#236BCE]" style={{ width: `${grade === null ? 0 : Math.min(100, grade / 4 * 100)}%` }}/></div></div>; })}{subjects.length === 0 && <p className="text-sm text-slate-500">Agrega materias para ver aquí tu progreso.</p>}</div></div>
              </div>}
              {studyTab === "Calendario" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Calendario de exámenes y entregas</h4><p className="mt-1 text-xs text-slate-400">Usa el calendario de Organización para registrar fechas, horas y recordatorios. Los eventos próximos aparecen aquí.</p><div className="mt-3 space-y-2">{academicCalendarEvents.filter((item) => item.date >= today()).sort((a,b) => a.date.localeCompare(b.date)).map((item) => <div key={item.id} className="flex justify-between rounded-xl bg-[#141e35] p-3 text-sm"><div><p className="font-medium">{item.title}</p><p className="text-xs text-slate-500">{item.date} · {item.time} · {item.category}</p></div><span className="text-xs text-[#36D6CE]">Próximo</span></div>)}{academicCalendarEvents.filter((item) => item.date >= today()).length === 0 && <p className="text-sm text-slate-500">No hay exámenes ni entregas próximas. Puedes agregarlos desde Organización → Calendario.</p>}</div></div>}
              {studyTab === "Horario" && <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#17223b] p-5">
                <div><h4 className="text-lg font-semibold">Mi horario escolar</h4><p className="mt-1 text-sm text-slate-400">Registra tus clases o importa un archivo CSV con columnas: día, materia, inicio, fin, salón, profesor.</p></div>
                <div className="grid gap-2 sm:grid-cols-3"><label className="text-xs text-slate-400">Día<select value={scheduleDay} onChange={e=>setScheduleDay(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] p-2 text-sm">{["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"].map(d=><option key={d}>{d}</option>)}</select></label><label className="text-xs text-slate-400">Materia<input value={scheduleSubject} onChange={e=>setScheduleSubject(e.target.value)} placeholder="Matemáticas" className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] p-2 text-sm"/></label><label className="text-xs text-slate-400">Salón<input value={scheduleRoom} onChange={e=>setScheduleRoom(e.target.value)} placeholder="A-203" className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] p-2 text-sm"/></label><label className="text-xs text-slate-400">Hora de inicio<input type="time" value={scheduleStart} onChange={e=>setScheduleStart(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] p-2 text-sm"/></label><label className="text-xs text-slate-400">Hora de finalización<input type="time" value={scheduleEnd} onChange={e=>setScheduleEnd(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] p-2 text-sm"/></label><label className="text-xs text-slate-400">Profesor<input value={scheduleTeacher} onChange={e=>setScheduleTeacher(e.target.value)} placeholder="Nombre (opcional)" className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] p-2 text-sm"/></label></div>
                <button onClick={()=>{if(!scheduleSubject.trim()||scheduleEnd<=scheduleStart)return;setClassSchedule(old=>[...old,{id:Date.now(),day:scheduleDay,subject:scheduleSubject.trim(),start:scheduleStart,end:scheduleEnd,room:scheduleRoom,teacher:scheduleTeacher}]);setScheduleSubject("");setScheduleRoom("");setScheduleTeacher("");}} className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Añadir clase</button>
                <label className="block text-sm text-[#36D6CE]">Importar horario CSV <input type="file" accept=".csv,text/csv" className="mt-2 block w-full text-xs text-slate-400" onChange={async e=>{const file=e.target.files?.[0];if(!file)return;const raw=await file.text();const rows=raw.split(/\r?\n/).slice(1).filter(Boolean).map(line=>line.split(",").map(v=>v.trim()));const days=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];const parsed=rows.map((r,i)=>({id:Date.now()+i,day:days.find(d=>d.toLowerCase()===String(r[0]).toLowerCase())||r[0],subject:r[1]||"Clase",start:r[2]||"07:00",end:r[3]||"08:00",room:r[4]||"",teacher:r[5]||""})).filter(r=>r.day&&r.subject);setClassSchedule(old=>[...old,...parsed]);e.currentTarget.value="";}}/></label>
                {(()=>{const days=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];const todayName=days[scheduleNow.getDay()];const nowTime=scheduleNow.toTimeString().slice(0,5);const todaySlots=classSchedule.filter(c=>c.day===todayName).sort((a,b)=>a.start.localeCompare(b.start));const next=todaySlots.find(c=>c.end>nowTime);return <div className="rounded-xl border border-blue-500/30 bg-[#236BCE]/10 p-4"><p className="text-xs uppercase tracking-wide text-[#36D6CE]">Siguiente clase · {todayName}</p>{next?<><p className="mt-1 text-xl font-bold">{next.subject}</p><p className="text-sm text-slate-300">{next.start}–{next.end} · {next.room||"Salón sin asignar"}</p><p className="mt-1 text-xs text-slate-400">{next.start>nowTime?`Empieza a las ${next.start}`:"La clase está en curso"}</p></>:<p className="mt-1 text-sm text-slate-300">No tienes más clases registradas para hoy.</p>}</div>})()}
                <div className="space-y-2">{["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"].map(day=><div key={day} className="rounded-xl bg-[#141e35] p-3"><p className="mb-2 text-sm font-semibold">{day}</p>{classSchedule.filter(c=>c.day===day).sort((a,b)=>a.start.localeCompare(b.start)).map(c=><div key={c.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 py-2 text-sm"><span>{c.start}–{c.end} · <strong>{c.subject}</strong> <span className="text-slate-500">{c.room}</span></span><button onClick={()=>setClassSchedule(old=>old.filter(x=>x.id!==c.id))} className="text-xs text-red-300">Quitar</button></div>)}</div>)}</div>
              </div>}
              {studyTab === "Rendimiento" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Gráficas de rendimiento</h4><p className="mt-1 text-xs text-slate-400">Comparación visual de tus promedios actuales sobre 4 puntos.</p><div className="mt-4 space-y-4">{subjects.map((subject) => { const grade = subjectGrade(subject); return <div key={subject.id}><div className="mb-1 flex justify-between text-sm"><span>{subject.name}</span><strong>{grade === null ? "—" : grade.toFixed(2)}</strong></div><div className="h-4 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-400" style={{ width: `${grade === null ? 0 : grade / 4 * 100}%` }}/></div></div>; })}{subjects.length === 0 && <p className="text-sm text-slate-500">Registra notas para generar tus gráficas.</p>}</div></div>}
              {studyTab === "Plan de estudio" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Plan de estudio y horarios</h4><p className="mt-1 text-xs text-slate-400">Organiza bloques de estudio como eventos en el calendario para tener horarios y recordatorios en un solo lugar.</p><div className="mt-3 grid gap-2 sm:grid-cols-2"><div className="rounded-xl bg-[#141e35] p-3"><p className="text-sm font-medium">Bloques sugeridos</p><p className="mt-1 text-xs text-slate-400">25 min de concentración + 5 min de descanso. Repite 4 veces y toma una pausa larga.</p></div><div className="rounded-xl bg-[#141e35] p-3"><p className="text-sm font-medium">Próximas sesiones</p><p className="mt-1 text-xs text-slate-400">{calendarEvents.filter((item) => item.category.toLowerCase().includes("estudio") || item.category.toLowerCase().includes("clase")).length} bloques identificados en tu calendario.</p></div></div></div>}
              {studyTab === "Biblioteca" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Biblioteca de apuntes</h4><div className="mt-3 rounded-xl bg-[#141e35] p-3"><h5 className="font-semibold">Lecturas recomendadas</h5><p className="mt-1 text-xs text-slate-400">Sugerencias iniciales según tus intereses académicos; verifica la edición y disponibilidad.</p><div className="mt-2 grid gap-2 sm:grid-cols-2">{[{t:"Física universitaria",a:"Sears y Zemansky",d:"Física y fundamentos"},{t:"Matemáticas: cálculo",a:"James Stewart",d:"Cálculo y resolución de problemas"},{t:"The Student Pilot's Flight Manual",a:"William K. Kershner",d:"Introducción al entrenamiento de vuelo"},{t:"航空 / Pilot's Handbook of Aeronautical Knowledge",a:"FAA",d:"Conocimientos aeronáuticos básicos"}].map(book=><div key={book.t} className="rounded-lg border border-slate-800 p-3"><p className="text-sm font-semibold">{book.t}</p><p className="text-xs text-[#36D6CE]">{book.a}</p><p className="mt-1 text-xs text-slate-500">{book.d}</p></div>)}</div></div><form onSubmit={(e) => { e.preventDefault(); if (!noteTitle.trim() || !noteContent.trim()) return; setQuickNotes((old) => [...old, { id: Date.now(), title: noteTitle.trim(), content: noteContent.trim(), updatedAt: today() }]); setNoteTitle(""); setNoteContent(""); }} className="mt-3 grid gap-2"><input value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="Título del apunte" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} placeholder="Escribe tus apuntes, fórmulas o resúmenes..." className="min-h-24 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Guardar apunte</button></form><div className="mt-4 grid gap-2 md:grid-cols-2">{quickNotes.map((note) => <div key={note.id} className="rounded-xl bg-[#141e35] p-3"><div className="flex justify-between gap-2"><strong className="text-sm">{note.title}</strong><button onClick={() => setQuickNotes((old) => old.filter((item) => item.id !== note.id))} className="text-xs text-red-300">Eliminar</button></div><p className="mt-2 whitespace-pre-wrap text-xs text-slate-400">{note.content}</p></div>)}</div><p className="mt-2 text-xs text-slate-500">Puedes guardar apuntes y enlaces escritos; los archivos adjuntos requieren almacenamiento externo y aún no se suben a la nube.</p></div>}
              {studyTab === "Hábitos" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Rachas y hábitos de estudio</h4><form onSubmit={(e) => { e.preventDefault(); if (!habitName.trim()) return; setHabits((old) => [...old, { id: Date.now(), name: habitName.trim(), completedDates: [] }]); setHabitName(""); }} className="mt-3 flex gap-2"><input value={habitName} onChange={(e) => setHabitName(e.target.value)} placeholder="Ej. Repasar inglés 20 minutos" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-lg bg-[#236BCE] px-4 text-sm font-semibold">Crear hábito</button></form><div className="mt-3 space-y-2">{habits.map((habit) => { const done = habit.completedDates.includes(today()); return <div key={habit.id} className="flex items-center justify-between rounded-xl bg-[#141e35] p-3"><div><p className="text-sm font-medium">{habit.name}</p><p className="text-xs text-slate-500">{habit.completedDates.length} días completados</p></div><button onClick={() => setHabits((old) => old.map((item) => item.id === habit.id ? { ...item, completedDates: done ? item.completedDates.filter((date) => date !== today()) : [...item.completedDates, today()] } : item))} className={`rounded-lg px-3 py-2 text-xs ${done ? "bg-emerald-700" : "bg-[#236BCE]"}`}>{done ? "Completado hoy ✓" : "Marcar hoy"}</button></div>; })}</div></div>}
              {studyTab === "Calculadora" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Calculadora: ¿qué nota necesito?</h4><p className="mt-1 text-xs text-slate-400">Calcula la nota necesaria en la parte que falta para alcanzar tu objetivo.</p><div className="mt-3 grid gap-3 sm:grid-cols-3"><label className="text-xs text-slate-400">Promedio actual<input type="number" min="1" max="4" step="0.1" value={calculatorCurrent} onChange={(e) => setCalculatorCurrent(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/></label><label className="text-xs text-slate-400">Meta final<input type="number" min="1" max="4" step="0.1" value={calculatorTarget} onChange={(e) => setCalculatorTarget(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/></label><label className="text-xs text-slate-400">Peso pendiente (%)<input type="number" min="1" max="100" value={calculatorWeight} onChange={(e) => setCalculatorWeight(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/></label></div>{(() => { const current = Number(calculatorCurrent), target = Number(calculatorTarget), pending = Number(calculatorWeight); const needed = pending > 0 && pending <= 100 ? (target - current * (1 - pending / 100)) / (pending / 100) : NaN; return <div className="mt-4 rounded-xl bg-[#141e35] p-4"><p className="text-xs text-slate-400">Nota necesaria en lo que falta</p><p className="mt-1 text-2xl font-bold text-[#36D6CE]">{!Number.isFinite(needed) ? "Revisa los datos" : needed > 4 ? "Más de 4.0: no es posible" : needed < 1 ? "Ya alcanzaste la meta" : `${needed.toFixed(2)} / 4`}</p><p className="mt-1 text-xs text-slate-500">Supone que el promedio actual corresponde al porcentaje ya cursado.</p></div>; })()}</div>}
              {studyTab === "Asistencia" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Registro de asistencia</h4><form onSubmit={addAttendance} className="mt-3 flex flex-wrap gap-2"><select required value={attendanceSubject} onChange={(e) => setAttendanceSubject(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option value="">Selecciona materia</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select><select value={attendanceStatus} onChange={(e) => setAttendanceStatus(e.target.value as AttendanceRecord["status"])} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option>Presente</option><option>Ausente</option><option>Tarde</option></select><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Registrar hoy</button></form><div className="mt-3 space-y-2">{attendance.map((record) => <div key={record.id} className="flex justify-between rounded-lg bg-[#141e35] p-3 text-sm"><span>{subjects.find((subject) => subject.id === record.subjectId)?.name || "Materia eliminada"} · {record.date}</span><span className={record.status === "Presente" ? "text-emerald-300" : "text-amber-300"}>{record.status}</span></div>)}{attendance.length === 0 && <p className="text-sm text-slate-500">Todavía no hay registros.</p>}</div></div>}
              {studyTab === "Proyectos" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Proyectos y trabajos grupales</h4><form onSubmit={addStudyProject} className="mt-3 grid gap-2 sm:grid-cols-2"><input required value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} placeholder="Nombre del proyecto" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input value={projectSubject} onChange={(e) => setProjectSubject(e.target.value)} placeholder="Materia / curso" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input type="date" value={projectDue} onChange={(e) => setProjectDue(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input value={projectTeammates} onChange={(e) => setProjectTeammates(e.target.value)} placeholder="Integrantes del equipo" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><textarea value={projectNotes} onChange={(e) => setProjectNotes(e.target.value)} placeholder="Notas y responsabilidades" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm sm:col-span-2"/><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold sm:col-span-2">Crear proyecto</button></form><div className="mt-3 space-y-2">{studyProjects.map((project) => <div key={project.id} className="rounded-xl bg-[#141e35] p-3"><div className="flex flex-wrap justify-between gap-2"><strong className="text-sm">{project.title}</strong><button onClick={() => setStudyProjects((old) => old.filter((item) => item.id !== project.id))} className="text-xs text-red-300">Eliminar</button></div><p className="text-xs text-slate-400">{project.subject} · Entrega: {project.dueDate} · {project.teammates || "Sin equipo asignado"}</p><p className="mt-1 text-xs text-slate-500">{project.notes}</p><select value={project.status} onChange={(e) => setStudyProjects((old) => old.map((item) => item.id === project.id ? { ...item, status: e.target.value } : item))} className="mt-2 rounded-lg border border-slate-700 bg-[#101629] px-2 py-1 text-xs"><option>En progreso</option><option>Pendiente</option><option>Entregado</option></select></div>)}</div></div>}
              {studyTab === "Temporizador" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Temporizador y concentración</h4><p className="mt-1 text-xs text-slate-400">Tu temporizador Pomodoro está en Organización. Desde allí puedes iniciar, pausar y reiniciar sesiones de 15, 25, 45 o 50 minutos.</p><button onClick={() => { setActiveSection("Organización"); }} className="mt-3 rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Abrir temporizador</button><p className="mt-3 text-xs text-slate-500">Al terminar una sesión recibirás una notificación si el navegador tiene permiso.</p></div>}
              {studyTab === "Flashcards" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Flashcards y tarjetas de memoria</h4><div className="mt-3 rounded-xl border border-[#236BCE]/30 bg-[#236BCE]/5 p-3"><p className="text-sm font-semibold">Asistente para crear tarjetas</p><p className="mt-1 text-xs text-slate-400">Convierte tus apuntes guardados en preguntas de repaso. Esta versión usa extracción automática local; la IA generativa real se conecta con una API.</p><button type="button" onClick={()=>{const generated:StudyCard[]=[];quickNotes.forEach(note=>{const sentences=note.content.split(/[.!?\n]+/).map(x=>x.trim()).filter(x=>x.length>35);sentences.slice(0,8).forEach((sentence,i)=>generated.push({id:Date.now()+generated.length,subject:note.title,front:`¿Qué idea explica este apunte? (${i+1})`,back:sentence}));});if(generated.length)setStudyCards(old=>[...old,...generated]);}} className="mt-2 rounded-lg bg-[#236BCE] px-3 py-2 text-xs font-semibold">Generar desde mis apuntes</button></div><form onSubmit={addStudyCard} className="mt-3 grid gap-2"><input value={cardSubject} onChange={(e) => setCardSubject(e.target.value)} placeholder="Materia o tema" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input required value={cardFront} onChange={(e) => setCardFront(e.target.value)} placeholder="Pregunta / concepto" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><textarea required value={cardBack} onChange={(e) => setCardBack(e.target.value)} placeholder="Respuesta / explicación" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Crear tarjeta</button></form><div className="mt-4 grid gap-2 sm:grid-cols-2">{studyCards.map((card) => <div key={card.id} className="rounded-xl bg-[#141e35] p-3"><p className="text-[10px] uppercase text-[#36D6CE]">{card.subject}</p><button onClick={() => setActiveCardId(activeCardId === card.id ? null : card.id)} className="mt-2 min-h-16 w-full text-left text-sm font-semibold">{activeCardId === card.id ? card.back : card.front}</button><div className="mt-2 flex justify-end"><button onClick={() => setStudyCards((old) => old.filter((item) => item.id !== card.id))} className="text-xs text-red-300">Eliminar</button></div></div>)}</div><p className="mt-2 text-xs text-slate-500">Toca una tarjeta para revelar su respuesta.</p></div>}
              {studyTab === "Competencias" && <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h4 className="font-semibold">Seguimiento por competencias y criterios</h4><div className="mt-3 rounded-xl bg-[#141e35] p-3"><p className="text-sm font-semibold">Sugerencias de competencias</p><p className="mt-1 text-xs text-slate-400">Ideas para empezar; ajústalas a los criterios de tu profesor o escuela de aviación.</p><div className="mt-2 flex flex-wrap gap-2">{(studyStage==="Escuela de aviación"?["Conocimiento técnico","Toma de decisiones","Comunicación aeronáutica","Gestión de amenazas y errores"]:["Comprensión conceptual","Pensamiento crítico","Comunicación","Aplicación práctica"]).map(item=><button type="button" key={item} onClick={()=>setCompetencyName(item)} className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-[#36D6CE]">+ {item}</button>)}</div></div>{!selectedSubject ? <p className="mt-2 text-sm text-slate-400">Selecciona una materia en el panel superior para registrar competencias.</p> : <><form onSubmit={addCompetency} className="mt-3 flex flex-wrap gap-2"><input required value={competencyName} onChange={(e) => setCompetencyName(e.target.value)} placeholder="Competencia o criterio" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><select value={competencyLevel} onChange={(e) => setCompetencyLevel(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option value="1">1 · Limited</option><option value="2">2 · Emerging</option><option value="3">3 · Accelerating</option><option value="4">4 · Advanced</option></select><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold">Añadir</button></form><div className="mt-3 space-y-2">{competencies.filter((item) => item.subjectId === selectedSubject.id).map((item) => <div key={item.id} className="flex items-center justify-between rounded-lg bg-[#141e35] p-3"><span className="text-sm">{item.name}</span><span className="text-sm font-bold text-[#36D6CE]">{item.level} / 4</span></div>)}</div></>}</div>}
            </section>
            <div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Escala de calificación</h3><div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">{[{n:"1",label:"Limited Evidence",color:"text-red-300"},{n:"2",label:"Emerging",color:"text-orange-300"},{n:"3",label:"Accelerating",color:"text-[#36D6CE]"},{n:"4",label:"Advanced",color:"text-emerald-300"}].map((item) => <div key={item.n} className="rounded-xl bg-[#141e35] p-3"><p className={`text-xl font-bold ${item.color}`}>{item.n}</p><p className="text-xs text-slate-400">{item.label}</p></div>)}</div><p className="mt-3 text-xs text-slate-500">Los datos se guardan automáticamente en este navegador. Esta versión no sincroniza con otros dispositivos.</p></div>
          </div>
        )}

        {activeSection === "Fitness" && <div className="space-y-5"><div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-[#102b2b] to-[#17223b] p-5"><p className="text-xs font-bold tracking-widest text-emerald-300">TRAINING HUB · ENCUENTRA TU RITMO</p><h3 className="mt-2 text-xl font-bold">Tu progreso se construye repetición a repetición.</h3><p className="mt-1 text-xs text-slate-400">Explora disciplinas, registra tus sesiones y encuentra espacios para entrenar.</p><a href="https://www.google.com/maps/search/gimnasios+cerca+de+mi/" target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-lg border border-emerald-300/30 px-3 py-2 text-xs font-semibold text-emerald-200">📍 Buscar gimnasios cercanos ↗</a><div className="mt-4 grid gap-2 sm:grid-cols-4">{[{n:"Fuerza",i:"🏋️",d:"Pesas y resistencia"},{n:"Cardio",i:"🏃",d:"Running y bicicleta"},{n:"Movilidad",i:"🧘",d:"Flexibilidad y recuperación"},{n:"Deporte",i:"⚽",d:"Entrenamiento funcional"}].map(x=><div key={x.n} className="rounded-xl bg-black/20 p-3"><span className="text-2xl">{x.i}</span><p className="mt-2 text-sm font-semibold">{x.n}</p><p className="text-[10px] text-slate-400">{x.d}</p></div>)}</div></div><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-sm text-slate-400">Sesiones registradas</p><p className="mt-2 text-2xl font-bold">{workouts.length}</p></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-sm text-slate-400">Tiempo acumulado</p><p className="mt-2 text-2xl font-bold">{Math.floor(totalWorkoutMinutes/60)} h {totalWorkoutMinutes%60} min</p></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-sm text-slate-400">Minutos esta semana</p><p className="mt-2 text-2xl font-bold">{workouts.filter(w=>(Date.now()-new Date(w.date+"T00:00:00").getTime())/86400000<7).reduce((a,w)=>a+w.minutes,0)}</p></div></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Registrar entrenamiento</h3><form onSubmit={e=>{e.preventDefault();setWorkouts(old=>[{id:Date.now(),date:today(),activity:workoutActivity,minutes:Math.max(1,Number(workoutMinutes)||1),intensity:workoutIntensity,notes:""},...old]);}} className="mt-3 grid gap-3 sm:grid-cols-3"><input value={workoutActivity} onChange={e=>setWorkoutActivity(e.target.value)} placeholder="Actividad" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input type="number" min="1" value={workoutMinutes} onChange={e=>setWorkoutMinutes(e.target.value)} placeholder="Minutos" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><select value={workoutIntensity} onChange={e=>setWorkoutIntensity(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option>Baja</option><option>Media</option><option>Alta</option></select><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold sm:col-span-3">Guardar entrenamiento</button></form></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Historial de actividad</h3>{workouts.map(w=><div key={w.id} className="mt-3 flex items-center justify-between rounded-xl bg-[#141e35] p-3"><div><p className="text-sm font-medium">{w.activity}</p><p className="text-xs text-slate-400">{w.date} · {w.intensity}</p></div><div className="flex items-center gap-3"><strong className="text-[#36D6CE]">{w.minutes} min</strong><button onClick={()=>setWorkouts(old=>old.filter(x=>x.id!==w.id))} className="text-xs text-red-300">Eliminar</button></div></div>)}{workouts.length===0&&<p className="mt-3 text-sm text-slate-500">Registra tu primera sesión para comenzar tu historial.</p>}</div></div>}

        {activeSection === "Aviation Center" && <div className="space-y-5"><div className="rounded-2xl border border-[#236BCE]/30 bg-gradient-to-r from-[#101629] to-[#17223b] p-6"><p className="text-xs font-semibold tracking-widest text-[#36D6CE]">AVIATION CENTER</p><h3 className="mt-2 text-2xl font-bold">Tu camino hacia la cabina de mando</h3><p className="mt-2 text-sm text-slate-400">Un espacio para organizar tu preparación aeronáutica y llevar un registro personal de estudio y experiencia.</p></div><div className="overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#10243a] via-[#17223b] to-[#101629] p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-widest text-sky-300">FLIGHT DECK · AVIATION CENTER</p><h3 className="mt-2 text-2xl font-bold">El mundo visto desde la cabina.</h3><p className="mt-2 max-w-xl text-sm text-slate-300">Explora aeronaves, conoce sus características y construye tu cultura aeronáutica.</p></div><span className="text-6xl">🛫</span></div><div className="mt-5 grid gap-3 sm:grid-cols-3">{[{n:"Airbus A350",t:"Largo alcance",d:"Wide-body · bimotor"},{n:"Boeing 737",t:"Pasillo único",d:"Avión comercial"},{n:"Cessna 172",t:"Entrenamiento",d:"Monomotor · ala alta"}].map(a=><div key={a.n} className="rounded-xl border border-sky-300/15 bg-black/20 p-3"><p className="text-lg">✈️</p><p className="mt-2 text-sm font-bold">{a.n}</p><p className="text-xs text-sky-200">{a.t}</p><p className="text-[10px] text-slate-500">{a.d}</p></div>)}</div></div><div className="grid gap-4 sm:grid-cols-3"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-sm text-slate-400">Horas registradas</p><p className="mt-2 text-2xl font-bold">{totalFlightHours.toFixed(1)} h</p></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-sm text-slate-400">Registros</p><p className="mt-2 text-2xl font-bold">{flightEntries.length}</p></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-sm text-slate-400">Área de estudio</p><p className="mt-2 text-lg font-bold">{studyStage}</p></div></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Registrar actividad aeronáutica</h3><p className="mt-1 text-xs text-slate-500">Este registro es personal y no sustituye una bitácora oficial de vuelo.</p><form onSubmit={e=>{e.preventDefault();setFlightEntries(old=>[{id:Date.now(),date:today(),activity:flightActivity,hours:Math.max(0,Number(flightHours)||0),category:flightCategory,notes:flightNotes},...old]);setFlightNotes("");}} className="mt-3 grid gap-3 sm:grid-cols-2"><input value={flightActivity} onChange={e=>setFlightActivity(e.target.value)} placeholder="Actividad o tema" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><input type="number" min="0" step="0.1" value={flightHours} onChange={e=>setFlightHours(e.target.value)} placeholder="Horas dedicadas" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><select value={flightCategory} onChange={e=>setFlightCategory(e.target.value)} className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"><option>Teoría</option><option>Simulador</option><option>Vuelo</option><option>Inglés aeronáutico</option><option>Preparación</option></select><input value={flightNotes} onChange={e=>setFlightNotes(e.target.value)} placeholder="Notas" className="rounded-lg border border-slate-700 bg-[#101629] px-3 py-2 text-sm"/><button className="rounded-lg bg-[#236BCE] px-4 py-2 text-sm font-semibold sm:col-span-2">Guardar registro</button></form></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Áreas de formación</h3><div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{["Aerodinámica","Meteorología","Navegación aérea","Reglamentación","Factores humanos","Comunicaciones","Inglés aeronáutico","Sistemas de aeronaves","Planificación de vuelo"].map(topic=><button key={topic} onClick={()=>{setStudyStage("Escuela de aviación");setActiveSection("Estudios");setStudyTab("Dashboard");}} className="rounded-xl bg-[#141e35] p-3 text-left text-sm hover:bg-slate-800">{topic}<span className="mt-1 block text-xs text-slate-500">Abrir en Estudios →</span></button>)}</div></div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Historial aeronáutico</h3>{flightEntries.map(f=><div key={f.id} className="mt-3 flex justify-between gap-3 rounded-xl bg-[#141e35] p-3"><div><p className="text-sm font-medium">{f.activity}</p><p className="text-xs text-slate-400">{f.date} · {f.category}</p>{f.notes&&<p className="text-xs text-slate-500">{f.notes}</p>}</div><div className="flex items-center gap-3"><strong className="text-[#36D6CE]">{f.hours} h</strong><button onClick={()=>setFlightEntries(old=>old.filter(x=>x.id!==f.id))} className="text-xs text-red-300">Eliminar</button></div></div>)}{flightEntries.length===0&&<p className="mt-3 text-sm text-slate-500">Todavía no hay actividades registradas.</p>}</div></div>}

        {activeSection === "Estadísticas" && <div className="space-y-5"><div className="rounded-3xl border border-[#36D6CE]/20 bg-gradient-to-r from-[#102b38] to-[#17223b] p-6"><p className="text-xs font-bold tracking-widest text-[#36D6CE]">PERSONAL ANALYTICS</p><h3 className="mt-2 text-2xl font-bold">Tu progreso, en perspectiva.</h3><p className="mt-1 text-sm text-slate-400">No solo cuánto haces: también cómo avanzas en cada área.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[{label:"Ingresos acumulados",value:money(income)},{label:"Gastos acumulados",value:money(expenses)},{label:"Promedio académico",value:overallAverage===null?"—":`${overallAverage.toFixed(2)} / 4`},{label:"Minutos de entrenamiento",value:String(totalWorkoutMinutes)}].map(x=><div key={x.label} className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><p className="text-xs text-slate-400">{x.label}</p><p className="mt-2 text-xl font-bold">{x.value}</p></div>)}</div><div className="grid gap-5 xl:grid-cols-2"><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Rendimiento académico</h3>{subjects.map(subject=>{const grade=subjectGrade(subject);return <div key={subject.id} className="mt-4"><div className="flex justify-between text-sm"><span>{subject.name}</span><strong className="text-[#36D6CE]">{grade===null?"Sin notas":grade.toFixed(2)+" / 4"}</strong></div><div className="mt-2 h-2 rounded-full bg-slate-800"><div className="h-2 rounded-full bg-[#236BCE]" style={{width:`${grade===null?0:Math.max(0,Math.min(100,grade/4*100))}%`}}/></div></div>})}{subjects.length===0&&<p className="mt-3 text-sm text-slate-500">Añade materias en Estudios para ver el rendimiento.</p>}</div><div className="rounded-2xl border border-slate-800 bg-[#17223b] p-5"><h3 className="font-semibold">Actividad personal</h3><div className="mt-4 space-y-3 text-sm"><p className="flex justify-between text-slate-400">Tareas completadas <strong className="text-slate-100">{tasks.filter(t=>t.completed).length} / {tasks.length}</strong></p><p className="flex justify-between text-slate-400">Metas creadas <strong className="text-slate-100">{personalGoals.length}</strong></p><p className="flex justify-between text-slate-400">Entrenamientos <strong className="text-slate-100">{workouts.length}</strong></p><p className="flex justify-between text-slate-400">Horas de aviación <strong className="text-slate-100">{totalFlightHours.toFixed(1)} h</strong></p><p className="flex justify-between text-slate-400">Eventos próximos <strong className="text-slate-100">{upcomingEvents.length}</strong></p></div></div></div></div>}


        <footer className="mt-10 border-t border-slate-800 pt-5 text-center text-xs text-slate-600">
          Personal Hub · Your life. Your goals. Your control.
        </footer>
      </section>
    </main>
  );
}


