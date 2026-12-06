const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./LiveVideoLessonsModule-DjazItyg.js","./rolldown-runtime-CEgmsyvS.js","./PrintableReportCardModal-D_yt_9ka.js","./pdfGenerator-zha1IjYj.js","./index-CQxmBvlm.js","./index-Bh7_eIsE.css","./check-Cb0lU4sf.js","./download-D7dKJ3KD.js","./refresh-cw-D0IT0H8d.js","./JollyPhonicsReadingModule-Ce76x02k.js","./copy-CqDeXvJy.js","./layers-CDz4a2TL.js","./sparkles-CEcKi49E.js","./layout-grid-BXstnzyf.js","./square-Db-kJG1s.js"])))=>i.map(i=>d[i]);
import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { d as ShieldAlert, m as LockOpen, p as Maximize2, t as PrintableReportCardModal } from "./PrintableReportCardModal-D_yt_9ka.js";
import { o as ArrowLeft } from "./pdfGenerator-zha1IjYj.js";
import { a as Shuffle, c as Camera, i as TriangleAlert, l as CalendarClock, n as PassportPhotoUploader, o as Save, r as UserPlus, t as TimetableManagementModule } from "./TimetableManagementModule-PNkJUwLN.js";
import { t as Check } from "./check-Cb0lU4sf.js";
import { a as SyllabusFocusModule, b as ChevronRight, h as Flag, i as NoticeBoardModule, n as LearningMaterialsModule, r as SchoolCalendarModule, t as JollyPhonicsReadingModule, x as ChevronLeft, y as Clock } from "./JollyPhonicsReadingModule-Ce76x02k.js";
import { t as LayoutGrid } from "./layout-grid-BXstnzyf.js";
import { t as Sparkles } from "./sparkles-CEcKi49E.js";
import { B as useAuth, C as Eye, F as Bell, G as formatObjectiveAnswerDisplay, H as apiClient, J as resolveObjectiveOptionIndex, L as Award, M as CalendarCheck, O as CircleCheck, P as BookOpen, V as require_jsx_runtime, W as dbStore, _t as getReportColumnDisplayCell, a as User, g as Lock, j as Calendar, kt as require_react, l as ShieldCheck, m as Printer, n as X, p as RotateCcw, r as Video, s as Target, t as __vitePreload, u as Send, v as Laptop, vt as getReportColumnTotalIndex, w as EyeOff, x as FileText, yt as getReportTableColumnWidths } from "./index-CQxmBvlm.js";
//#region src/components/exam/StudentOnlineExamPortal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parseScheduleBoundary = (raw, boundary) => {
	if (!raw || !raw.trim()) return null;
	const trimmed = raw.trim();
	const normalized = /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? `${trimmed}${boundary === "start" ? "T00:00:00" : "T23:59:59"}` : trimmed;
	const ms = new Date(normalized).getTime();
	return Number.isNaN(ms) ? null : ms;
};
var formatScheduleBadge = (raw) => {
	if (!raw) return "";
	const normalized = /^\d{4}-\d{2}-\d{2}$/.test(raw.trim()) ? `${raw.trim()}T00:00` : raw.trim();
	const d = new Date(normalized);
	if (Number.isNaN(d.getTime())) return raw;
	return d.toLocaleString(void 0, {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
};
var getExamWindowState = (exam) => {
	const now = Date.now();
	const startMs = parseScheduleBoundary(exam.start_date, "start");
	const endMs = parseScheduleBoundary(exam.end_date, "end");
	if (startMs && now < startMs) return {
		state: "upcoming",
		label: `Opens ${formatScheduleBadge(exam.start_date)}`
	};
	if (endMs && now > endMs) return {
		state: "expired",
		label: `Closed ${formatScheduleBadge(exam.end_date)}`
	};
	if (endMs) return {
		state: "open",
		label: `Closes ${formatScheduleBadge(exam.end_date)}`
	};
	return {
		state: "open",
		label: ""
	};
};
var hashSeed = (input) => {
	let h = 2166136261;
	for (let i = 0; i < input.length; i++) {
		h ^= input.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
};
var seededShuffle = (items, seedInput) => {
	const copy = [...items];
	let seed = hashSeed(seedInput) || 1;
	const nextRand = () => {
		seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
		return seed / 4294967296;
	};
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(nextRand() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
};
var prepareCandidateExam = (exam, studentId, attemptNumber) => {
	const baseSeed = `${exam.exam_id}:${studentId}:${attemptNumber}`;
	let preparedQuestions = (exam.questions || []).map((q) => {
		const clonedOpts = q.options ? [...q.options] : void 0;
		let resolvedCorrect = q.correct_answer;
		if (q.question_type === "multiple_choice" && clonedOpts && clonedOpts.length > 0) {
			const idx = resolveObjectiveOptionIndex(clonedOpts, q.correct_answer);
			if (idx !== -1 && clonedOpts[idx]?.trim()) resolvedCorrect = clonedOpts[idx].trim();
			if (exam.shuffle_options) return {
				...q,
				options: seededShuffle(clonedOpts, `${baseSeed}:${q.question_id}`),
				correct_answer: resolvedCorrect
			};
		}
		return {
			...q,
			options: clonedOpts,
			correct_answer: resolvedCorrect
		};
	});
	if (exam.shuffle_questions) preparedQuestions = seededShuffle(preparedQuestions, baseSeed);
	return {
		...exam,
		questions: preparedQuestions
	};
};
var draftStorageKey = (examId, studentId) => `ryn_cbt_draft_${examId}_${studentId}`;
var readExamDraft = (examId, studentId) => {
	try {
		const raw = localStorage.getItem(draftStorageKey(examId, studentId));
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object" || typeof parsed.answers !== "object") return null;
		return parsed;
	} catch {
		return null;
	}
};
var writeExamDraft = (examId, studentId, payload) => {
	try {
		localStorage.setItem(draftStorageKey(examId, studentId), JSON.stringify(payload));
	} catch {}
};
var clearExamDraft = (examId, studentId) => {
	try {
		localStorage.removeItem(draftStorageKey(examId, studentId));
	} catch {}
};
var StudentOnlineExamPortal = ({ student }) => {
	const [exams, setExams] = (0, import_react.useState)(() => dbStore.getOnlineExams());
	const [submissions, setSubmissions] = (0, import_react.useState)(() => dbStore.getStudentExamSubmissions(student.student_id));
	const [activeExam, setActiveExam] = (0, import_react.useState)(null);
	const [currentQuestionIndex, setCurrentQuestionIndex] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [flaggedQuestions, setFlaggedQuestions] = (0, import_react.useState)({});
	const [timeRemainingSeconds, setTimeRemainingSeconds] = (0, import_react.useState)(0);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [showSubmitConfirmModal, setShowSubmitConfirmModal] = (0, import_react.useState)(false);
	const [showExitConfirmModal, setShowExitConfirmModal] = (0, import_react.useState)(false);
	const [showMobileNavigator, setShowMobileNavigator] = (0, import_react.useState)(false);
	const [draftSavedLabel, setDraftSavedLabel] = (0, import_react.useState)(null);
	const [reviewSubmission, setReviewSubmission] = (0, import_react.useState)(null);
	const [redoRequestExam, setRedoRequestExam] = (0, import_react.useState)(null);
	const [redoRequestReason, setRedoRequestReason] = (0, import_react.useState)("");
	const [portalNotice, setPortalNotice] = (0, import_react.useState)(null);
	const [cheatingIncidents, setCheatingIncidents] = (0, import_react.useState)([]);
	const [cheatingAlert, setCheatingAlert] = (0, import_react.useState)(null);
	const [isFullscreenActive, setIsFullscreenActive] = (0, import_react.useState)(false);
	const timerRef = (0, import_react.useRef)(null);
	const activeExamRef = (0, import_react.useRef)(activeExam);
	const answersRef = (0, import_react.useRef)(answers);
	const flaggedRef = (0, import_react.useRef)(flaggedQuestions);
	const timeRemainingRef = (0, import_react.useRef)(timeRemainingSeconds);
	const isSubmittingRef = (0, import_react.useRef)(isSubmitting);
	const cheatingIncidentsRef = (0, import_react.useRef)(cheatingIncidents);
	const currentQuestionIndexRef = (0, import_react.useRef)(currentQuestionIndex);
	const lastFocusViolationAtRef = (0, import_react.useRef)(0);
	const lastKeyViolationAtRef = (0, import_react.useRef)(0);
	const enteredFullscreenRef = (0, import_react.useRef)(false);
	activeExamRef.current = activeExam;
	answersRef.current = answers;
	flaggedRef.current = flaggedQuestions;
	timeRemainingRef.current = timeRemainingSeconds;
	isSubmittingRef.current = isSubmitting;
	cheatingIncidentsRef.current = cheatingIncidents;
	currentQuestionIndexRef.current = currentQuestionIndex;
	const lastActiveTermRef = (0, import_react.useRef)(dbStore.getCurrentTerm());
	const [selectedTermFilter, setSelectedTermFilter] = (0, import_react.useState)(() => dbStore.getCurrentTerm());
	const availableTerms = dbStore.getAvailableTerms();
	(0, import_react.useEffect)(() => {
		const unsub = dbStore.subscribe(() => {
			const nextActive = dbStore.getCurrentTerm();
			if (nextActive !== lastActiveTermRef.current) {
				setSelectedTermFilter((prev) => prev !== "all" && dbStore.normalizeTermKey(prev) === dbStore.normalizeTermKey(lastActiveTermRef.current) ? nextActive : prev);
				lastActiveTermRef.current = nextActive;
			}
			setExams(dbStore.getOnlineExams());
			setSubmissions(dbStore.getStudentExamSubmissions(student.student_id));
		});
		return () => unsub();
	}, [student.student_id]);
	(0, import_react.useEffect)(() => {
		if (!activeExam) {
			if (timerRef.current) clearInterval(timerRef.current);
			return;
		}
		timerRef.current = setInterval(() => {
			setTimeRemainingSeconds((prev) => {
				if (prev <= 1) {
					if (timerRef.current) clearInterval(timerRef.current);
					timeRemainingRef.current = 0;
					if (!isSubmittingRef.current && activeExamRef.current) performSubmission();
					return 0;
				}
				const next = prev - 1;
				timeRemainingRef.current = next;
				if (next % 10 === 0 && activeExamRef.current) {
					const nowLabel = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit"
					});
					writeExamDraft(activeExamRef.current.exam_id, student.student_id, {
						answers: answersRef.current,
						flaggedQuestions: flaggedRef.current,
						timeRemainingSeconds: next,
						cheatingIncidents: cheatingIncidentsRef.current,
						savedAt: nowLabel
					});
					setDraftSavedLabel(`Saved ${nowLabel}`);
				}
				return next;
			});
		}, 1e3);
		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
		};
	}, [activeExam, student.student_id]);
	(0, import_react.useEffect)(() => {
		if (!activeExam) return;
		const nowLabel = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
		writeExamDraft(activeExam.exam_id, student.student_id, {
			answers,
			flaggedQuestions,
			timeRemainingSeconds: timeRemainingRef.current,
			cheatingIncidents,
			savedAt: nowLabel
		});
		setDraftSavedLabel(`Saved ${nowLabel}`);
	}, [
		activeExam,
		answers,
		flaggedQuestions,
		cheatingIncidents,
		student.student_id
	]);
	(0, import_react.useEffect)(() => {
		if (!activeExam || activeExam.proctoring_enabled === false) return;
		const recordViolation = (type, details) => {
			const current = activeExamRef.current;
			if (!current || current.proctoring_enabled === false || isSubmittingRef.current) return;
			const now = Date.now();
			if (type === "tab_switch" || type === "window_blur") {
				if (now - lastFocusViolationAtRef.current < 1200) return;
				lastFocusViolationAtRef.current = now;
			} else if (type === "copy_paste_attempt" || type === "devtools_shortcut") {
				if (now - lastKeyViolationAtRef.current < 800) return;
				lastKeyViolationAtRef.current = now;
			}
			const incident = {
				incident_id: `inc_${now}_${Math.random().toString(36).slice(2, 6)}`,
				type,
				timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit",
					second: "2-digit"
				}),
				question_number: (currentQuestionIndexRef.current ?? 0) + 1,
				details
			};
			const nextIncidents = [...cheatingIncidentsRef.current, incident];
			cheatingIncidentsRef.current = nextIncidents;
			setCheatingIncidents(nextIncidents);
			const nowLabel = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			});
			writeExamDraft(current.exam_id, student.student_id, {
				answers: answersRef.current,
				flaggedQuestions: flaggedRef.current,
				timeRemainingSeconds: timeRemainingRef.current,
				cheatingIncidents: nextIncidents,
				savedAt: nowLabel
			});
			const maxWarnings = Math.max(1, Number(current.max_cheating_warnings) || 3);
			if (current.auto_submit_on_cheating !== false && nextIncidents.length > maxWarnings) {
				setCheatingAlert(null);
				setPortalNotice(`"${current.title}" was automatically submitted after ${nextIncidents.length} exam integrity violations exceeded the allowed ${maxWarnings} warning(s).`);
				performSubmission({ autoSubmittedForCheating: true });
				return;
			}
			setCheatingAlert({
				title: `Integrity Warning (${nextIncidents.length} of ${maxWarnings})`,
				message: details,
				violationCount: nextIncidents.length,
				maxWarnings
			});
		};
		const handleVisibilityChange = () => {
			if (document.hidden) recordViolation("tab_switch", "You switched browser tabs or minimized the exam window during an active assessment.");
		};
		const handleWindowBlur = () => {
			recordViolation("window_blur", "Exam focus was lost (clicked outside the test screen or opened another application).");
		};
		const handleFullscreenChange = () => {
			const fsActive = Boolean(document.fullscreenElement);
			setIsFullscreenActive(fsActive);
			if (fsActive) enteredFullscreenRef.current = true;
			else if (enteredFullscreenRef.current && activeExamRef.current && !isSubmittingRef.current) recordViolation("fullscreen_exit", "Fullscreen exam mode was exited before completing the assessment.");
		};
		const handleClipboard = (e) => {
			e.preventDefault();
			recordViolation("copy_paste_attempt", `Blocked ${e.type} attempt inside the proctored CBT examination window.`);
		};
		const handleContextMenu = (e) => {
			e.preventDefault();
			recordViolation("context_menu", "Right-click / context menu is disabled during proctored CBT exams.");
		};
		const handleKeyDown = (e) => {
			const key = (e.key || "").toUpperCase();
			const hasModifier = e.ctrlKey || e.metaKey;
			if (e.key === "F12" || hasModifier && e.shiftKey && [
				"I",
				"J",
				"C"
			].includes(key) || hasModifier && key === "U") {
				e.preventDefault();
				recordViolation("devtools_shortcut", `Blocked restricted browser inspection shortcut (${e.key === "F12" ? "F12" : `${e.ctrlKey ? "Ctrl" : "Cmd"}+${e.shiftKey ? "Shift+" : ""}${key}`}).`);
				return;
			}
			if (e.key === "PrintScreen") {
				e.preventDefault();
				recordViolation("devtools_shortcut", "Screen capture key (PrintScreen) detected during proctored CBT sitting.");
				return;
			}
			if (hasModifier && [
				"C",
				"V",
				"X"
			].includes(key)) {
				e.preventDefault();
				recordViolation("copy_paste_attempt", `Blocked clipboard keyboard shortcut (${e.ctrlKey ? "Ctrl" : "Cmd"}+${key}) during exam.`);
			}
		};
		document.addEventListener("visibilitychange", handleVisibilityChange);
		window.addEventListener("blur", handleWindowBlur);
		document.addEventListener("fullscreenchange", handleFullscreenChange);
		document.addEventListener("copy", handleClipboard);
		document.addEventListener("cut", handleClipboard);
		document.addEventListener("paste", handleClipboard);
		document.addEventListener("contextmenu", handleContextMenu);
		window.addEventListener("keydown", handleKeyDown, true);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			window.removeEventListener("blur", handleWindowBlur);
			document.removeEventListener("fullscreenchange", handleFullscreenChange);
			document.removeEventListener("copy", handleClipboard);
			document.removeEventListener("cut", handleClipboard);
			document.removeEventListener("paste", handleClipboard);
			document.removeEventListener("contextmenu", handleContextMenu);
			window.removeEventListener("keydown", handleKeyDown, true);
		};
	}, [activeExam, student.student_id]);
	const classExams = exams.filter((e) => {
		if (e.status === "draft") return false;
		if (student.class_id && e.class_id !== student.class_id) return false;
		if (selectedTermFilter !== "all") {
			const examTerm = e.term || dbStore.getCurrentTerm();
			if (dbStore.normalizeTermKey(examTerm) !== dbStore.normalizeTermKey(selectedTermFilter)) return false;
		}
		return true;
	});
	const getStudentSubmissionForExam = (examId) => {
		return submissions.find((s) => s.exam_id === examId);
	};
	const startExam = (exam, forceRetake = false) => {
		const windowInfo = getExamWindowState(exam);
		const existing = getStudentSubmissionForExam(exam.exam_id);
		if (existing) {
			if (!forceRetake) {
				setReviewSubmission(existing);
				return;
			}
			if (exam.status === "closed" || windowInfo.state !== "open") {
				setPortalNotice(windowInfo.state === "upcoming" ? `"${exam.title}" is not open yet (${windowInfo.label}).` : `The sitting window for "${exam.title}" is closed.`);
				return;
			}
			if (exam.allow_retake === false) {
				setPortalNotice("Self-retake is disabled for this exam. Ask your teacher to reset your answers if a rewrite is needed.");
				return;
			}
			if (exam.require_redo_approval !== false && existing.redo_request_status !== "approved") {
				setReviewSubmission(null);
				setRedoRequestReason("");
				setRedoRequestExam(exam);
				return;
			}
		} else if (exam.status === "closed" || windowInfo.state !== "open") {
			setPortalNotice(windowInfo.state === "upcoming" ? `"${exam.title}" has not opened yet (${windowInfo.label}).` : `The deadline for "${exam.title}" has passed.`);
			return;
		}
		if (!exam.questions || exam.questions.length === 0) {
			setPortalNotice(`"${exam.title}" currently has no questions configured. Contact your teacher.`);
			return;
		}
		const safeMinutes = Math.max(1, Number(exam.duration_minutes) || 30);
		const attemptNo = (existing?.attempt_number || 0) + 1;
		const preparedExam = prepareCandidateExam(exam, student.student_id, attemptNo);
		const savedDraft = readExamDraft(exam.exam_id, student.student_id);
		const initialAnswers = savedDraft?.answers || {};
		const initialFlagged = savedDraft?.flaggedQuestions || {};
		const initialIncidents = Array.isArray(savedDraft?.cheatingIncidents) ? savedDraft.cheatingIncidents : [];
		const initialSeconds = savedDraft ? Math.max(60, Math.min(safeMinutes * 60, Number(savedDraft.timeRemainingSeconds) || safeMinutes * 60)) : safeMinutes * 60;
		setReviewSubmission(null);
		setShowMobileNavigator(false);
		setCheatingAlert(null);
		lastFocusViolationAtRef.current = 0;
		lastKeyViolationAtRef.current = 0;
		enteredFullscreenRef.current = Boolean(document.fullscreenElement);
		setIsFullscreenActive(Boolean(document.fullscreenElement));
		setCheatingIncidents(initialIncidents);
		cheatingIncidentsRef.current = initialIncidents;
		setActiveExam(preparedExam);
		activeExamRef.current = preparedExam;
		setCurrentQuestionIndex(0);
		setAnswers(initialAnswers);
		answersRef.current = initialAnswers;
		setFlaggedQuestions(initialFlagged);
		flaggedRef.current = initialFlagged;
		setTimeRemainingSeconds(initialSeconds);
		timeRemainingRef.current = initialSeconds;
		if (savedDraft) setDraftSavedLabel(`Resumed (${savedDraft.savedAt})`);
		else setDraftSavedLabel(null);
	};
	const handleOpenRedoRequestModal = (exam) => {
		setReviewSubmission(null);
		setRedoRequestReason("");
		setRedoRequestExam(exam);
	};
	const handleSubmitRedoRequest = (e) => {
		e.preventDefault();
		if (!redoRequestExam) return;
		const updated = dbStore.requestOnlineExamRedo({
			examId: redoRequestExam.exam_id,
			studentId: student.student_id,
			reason: redoRequestReason
		});
		const examTitle = redoRequestExam.title;
		setRedoRequestExam(null);
		setRedoRequestReason("");
		if (updated) {
			setSubmissions(dbStore.getStudentExamSubmissions(student.student_id));
			setPortalNotice(`Redo request sent for "${examTitle}". You will be able to rewrite once your teacher approves it.`);
		}
	};
	const handleSelectAnswer = (questionId, answer) => {
		setAnswers((prev) => ({
			...prev,
			[questionId]: answer
		}));
	};
	const toggleFlagQuestion = (questionId) => {
		setFlaggedQuestions((prev) => ({
			...prev,
			[questionId]: !prev[questionId]
		}));
	};
	const performSubmission = (options) => {
		const currentExam = activeExamRef.current;
		if (!currentExam || isSubmittingRef.current) return;
		isSubmittingRef.current = true;
		setIsSubmitting(true);
		const totalSeconds = Math.max(1, Number(currentExam.duration_minutes) || 30) * 60;
		const timeSpent = Math.max(1, totalSeconds - timeRemainingRef.current);
		const submission = dbStore.submitOnlineExam({
			exam_id: currentExam.exam_id,
			student_id: student.student_id,
			student_name: `${student.first_name} ${student.last_name}`,
			admission_no: student.admission_no,
			class_id: student.class_id || 1,
			class_name: student.class_name || "Assigned Class",
			answers: { ...answersRef.current },
			time_spent_seconds: timeSpent,
			cheating_incidents: [...cheatingIncidentsRef.current],
			auto_submitted_for_cheating: Boolean(options?.autoSubmittedForCheating)
		});
		clearExamDraft(currentExam.exam_id, student.student_id);
		if (typeof document !== "undefined" && document.fullscreenElement) document.exitFullscreen().catch(() => {});
		enteredFullscreenRef.current = false;
		setIsFullscreenActive(false);
		isSubmittingRef.current = false;
		setIsSubmitting(false);
		setShowSubmitConfirmModal(false);
		setShowMobileNavigator(false);
		setCheatingAlert(null);
		setCheatingIncidents([]);
		cheatingIncidentsRef.current = [];
		setDraftSavedLabel(null);
		activeExamRef.current = null;
		setActiveExam(null);
		if (timerRef.current) clearInterval(timerRef.current);
		setReviewSubmission(submission);
	};
	const handleEnterExamFullscreen = async () => {
		try {
			if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
				await document.documentElement.requestFullscreen();
				enteredFullscreenRef.current = true;
				setIsFullscreenActive(true);
			}
		} catch {}
	};
	const formatTimer = (secs) => {
		const mins = Math.floor(secs / 60);
		const s = secs % 60;
		return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
	};
	if (activeExam) {
		const currentQ = activeExam.questions[currentQuestionIndex];
		const totalQ = activeExam.questions.length;
		const answeredCount = Object.keys(answers).filter((k) => (answers[k] || "").trim() !== "").length;
		const isUnder5Mins = timeRemainingSeconds < 300;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 bg-slate-900 text-white flex flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "bg-slate-950 border-b border-slate-800 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center space-x-2.5 sm:space-x-4 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowExitConfirmModal(true),
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0",
								title: "Exit Exam Screen",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "text-sm sm:text-lg font-bold text-white flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: activeExam.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs px-2 py-0.5 rounded bg-indigo-900/60 border border-indigo-700/50 text-indigo-300 font-mono shrink-0",
										children: activeExam.subject
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] sm:text-xs text-slate-400 truncate",
									children: [
										"Candidate: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-200 font-medium",
											children: [
												student.first_name,
												" ",
												student.last_name
											]
										}),
										" (",
										student.admission_no,
										") | Class: ",
										student.class_name || "Senior"
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 sm:gap-3 ml-auto",
						children: [
							activeExam.proctoring_enabled !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold ${cheatingIncidents.length === 0 ? "bg-emerald-950/70 border-emerald-700/50 text-emerald-300" : "bg-rose-950/80 border-rose-500/60 text-rose-300 animate-pulse"}`,
								title: "Anti-cheating proctoring monitors tab switches, window focus loss, copy/paste, and restricted shortcuts.",
								children: [cheatingIncidents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cheatingIncidents.length === 0 ? "Proctoring Active" : `${cheatingIncidents.length}/${Math.max(1, Number(activeExam.max_cheating_warnings) || 3)} Integrity Alert(s)` })]
							}), !isFullscreenActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleEnterExamFullscreen(),
								className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-semibold rounded-lg cursor-pointer",
								title: "Switch exam into fullscreen focus mode",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5 text-indigo-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fullscreen" })]
							})] }),
							draftSavedLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/70 border border-emerald-700/50 text-emerald-300 text-[11px] font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: draftSavedLabel })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowMobileNavigator(true),
								className: "lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold rounded-xl cursor-pointer",
								title: "Open Question Navigator",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-4 h-4 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									answeredCount,
									"/",
									totalQ
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl border font-mono text-sm sm:text-lg font-bold ${isUnder5Mins ? "bg-rose-950/80 border-rose-500/50 text-rose-300 animate-pulse" : "bg-slate-800/80 border-slate-700 text-amber-300"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 sm:w-5 sm:h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTimer(timeRemainingSeconds) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowSubmitConfirmModal(true),
								className: "px-3.5 sm:px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center space-x-2 text-xs sm:text-sm whitespace-nowrap cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Finish & Submit" })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 flex overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto flex flex-col justify-between bg-slate-900",
						children: [currentQ ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-4xl mx-auto w-full space-y-5 sm:space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center space-x-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-sm font-semibold text-indigo-400 uppercase tracking-wider",
												children: [
													"Question ",
													currentQuestionIndex + 1,
													" of ",
													totalQ
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300",
												children: currentQ.question_type === "multiple_choice" ? "Multiple Choice" : currentQ.question_type === "true_false" ? "True / False" : "Short Written Response"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-800/50 font-medium",
												children: [currentQ.points, " Points"]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => toggleFlagQuestion(currentQ.question_id),
										className: `flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${flaggedQuestions[currentQ.question_id] ? "bg-amber-500 text-slate-950 font-bold" : "bg-slate-800 hover:bg-slate-700 text-slate-400"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: flaggedQuestions[currentQ.question_id] ? "Flagged for Review" : "Flag Question" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 shadow-inner select-none",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg md:text-xl font-medium text-slate-100 whitespace-pre-line leading-relaxed",
										children: currentQ.question_text
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 pt-2",
									children: [
										currentQ.question_type === "multiple_choice" && currentQ.options && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 gap-3",
											children: currentQ.options.map((opt, oIdx) => {
												const optLetter = String.fromCharCode(65 + oIdx);
												const answerValue = opt.trim() ? opt : optLetter;
												const savedVal = answers[currentQ.question_id];
												const isSelected = savedVal === answerValue || savedVal === optLetter || !!savedVal && resolveObjectiveOptionIndex(currentQ.options, savedVal) === oIdx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => handleSelectAnswer(currentQ.question_id, answerValue),
													className: `w-full text-left p-4 rounded-xl border flex items-center space-x-4 transition-all ${isSelected ? "bg-indigo-600/20 border-indigo-500 text-white shadow-md shadow-indigo-900/20 ring-1 ring-indigo-500" : "bg-slate-800/40 border-slate-700/80 hover:bg-slate-800 text-slate-300"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${isSelected ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300"}`,
															children: optLetter
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "flex-1 text-base",
															children: opt
														}),
														isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-5 h-5 text-indigo-400" })
													]
												}, oIdx);
											})
										}),
										currentQ.question_type === "true_false" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 gap-4",
											children: ["True", "False"].map((choice) => {
												const isSelected = answers[currentQ.question_id] === choice;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => handleSelectAnswer(currentQ.question_id, choice),
													className: `py-6 px-4 rounded-2xl border text-center font-bold text-lg transition-all flex flex-col items-center justify-center space-y-2 ${isSelected ? choice === "True" ? "bg-emerald-600/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/50" : "bg-rose-600/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/50" : "bg-slate-800/40 border-slate-700 hover:bg-slate-800 text-slate-300"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xl",
														children: choice
													}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-normal opacity-80",
														children: "Selected Choice"
													})]
												}, choice);
											})
										}),
										currentQ.question_type === "short_answer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-xs text-slate-400 font-medium",
													children: "Type your written response below:"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													value: answers[currentQ.question_id] || "",
													onChange: (e) => handleSelectAnswer(currentQ.question_id, e.target.value),
													placeholder: "Type concise structured response here...",
													rows: 6,
													className: "w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-slate-500 text-right",
													children: ["Character count: ", (answers[currentQ.question_id] || "").length]
												})
											]
										})
									]
								})
							]
						}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-4xl mx-auto w-full pt-5 sm:pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									disabled: currentQuestionIndex === 0,
									onClick: () => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1)),
									className: "px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl text-slate-300 flex items-center space-x-2 text-sm font-medium transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Previous" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-400",
									children: [
										"Progress: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-200 font-semibold",
											children: answeredCount
										}),
										" of ",
										totalQ,
										" Answered"
									]
								}),
								currentQuestionIndex < totalQ - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setCurrentQuestionIndex((prev) => Math.min(totalQ - 1, prev + 1)),
									className: "px-5 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white flex items-center space-x-2 text-sm font-semibold transition-colors shadow-md shadow-indigo-900/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Next Question" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowSubmitConfirmModal(true),
									className: "px-5 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-white flex items-center space-x-2 text-sm font-semibold transition-colors shadow-md shadow-emerald-900/30",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Review & Finish" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" })]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "w-72 bg-slate-950 border-l border-slate-800 p-5 flex-col justify-between hidden lg:flex min-h-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-h-0 flex flex-col",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-slate-300 mb-1 shrink-0",
									children: "Question Navigator"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 mb-4 shrink-0",
									children: "Jump directly to any assessment item:"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 text-[11px] text-slate-400 mb-4 pb-4 border-b border-slate-800 shrink-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded bg-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Answered" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded bg-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Flagged" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded bg-slate-800 border border-slate-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unanswered" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded ring-2 ring-indigo-400 bg-indigo-600/30" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Current" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-2 overflow-y-auto pr-1 pb-2",
									children: activeExam.questions.map((q, idx) => {
										const isAnswered = (answers[q.question_id] || "").trim() !== "";
										const isFlagged = !!flaggedQuestions[q.question_id];
										const isCurrent = idx === currentQuestionIndex;
										let bgClass = "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700";
										if (isAnswered) bgClass = "bg-emerald-600/30 border-emerald-500/50 text-emerald-300 font-bold";
										if (isFlagged) bgClass = "bg-amber-500/30 border-amber-500/50 text-amber-300 font-bold";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setCurrentQuestionIndex(idx),
											className: `h-10 rounded-xl border flex items-center justify-center text-xs transition-all relative ${bgClass} ${isCurrent ? "ring-2 ring-indigo-400 shadow-md shadow-indigo-500/30" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: idx + 1 }), isFlagged && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1 right-1 w-1.5 h-1.5 bg-amber-400 rounded-full" })]
										}, q.question_id);
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-4 border-t border-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowSubmitConfirmModal(true),
								className: "w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center space-x-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Final Submission" })]
							})
						})]
					})]
				}),
				showSubmitConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white shadow-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-bold text-center mb-2",
								children: "Submit Assessment?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-300 text-center mb-6",
								children: "Are you sure you want to finish and submit your exam? You will not be able to change your answers after submission."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-slate-950 rounded-xl p-4 mb-6 space-y-2 text-sm border border-slate-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total Questions:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-white",
											children: totalQ
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Answered:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-emerald-400",
											children: answeredCount
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unanswered:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-rose-400",
											children: totalQ - answeredCount
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Flagged for Review:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-amber-400",
											children: Object.values(flaggedQuestions).filter(Boolean).length
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex space-x-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowSubmitConfirmModal(false),
									className: "flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl text-sm transition-colors",
									children: "Return to Exam"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									disabled: isSubmitting,
									onClick: () => performSubmission(),
									className: "flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm transition-colors shadow-lg shadow-emerald-900/30 flex items-center justify-center space-x-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmitting ? "Submitting..." : "Confirm Submit" })]
								})]
							})
						]
					})
				}),
				showMobileNavigator && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					onClick: (e) => {
						if (e.target === e.currentTarget) setShowMobileNavigator(false);
					},
					className: "lg:hidden fixed inset-0 z-60 bg-black/75 backdrop-blur-xs flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-80 max-w-full bg-slate-950 border-l border-slate-800 p-5 flex flex-col justify-between h-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-h-0 flex flex-col",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between mb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-white",
										children: "Question Navigator"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-400",
										children: [
											answeredCount,
											" of ",
											totalQ,
											" answered"
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowMobileNavigator(false),
										className: "p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 text-[11px] text-slate-400 mb-4 pb-3 border-b border-slate-800",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded bg-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Answered" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded bg-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Flagged" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded bg-slate-800 border border-slate-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unanswered" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center space-x-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded ring-2 ring-indigo-400 bg-indigo-600/30" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Current" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-5 gap-2 overflow-y-auto pr-1 pb-3",
									children: activeExam.questions.map((q, idx) => {
										const isAnswered = (answers[q.question_id] || "").trim() !== "";
										const isFlagged = !!flaggedQuestions[q.question_id];
										const isCurrent = idx === currentQuestionIndex;
										let bgClass = "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700";
										if (isAnswered) bgClass = "bg-emerald-600/30 border-emerald-500/50 text-emerald-300 font-bold";
										if (isFlagged) bgClass = "bg-amber-500/30 border-amber-500/50 text-amber-300 font-bold";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setCurrentQuestionIndex(idx);
												setShowMobileNavigator(false);
											},
											className: `h-10 rounded-xl border flex items-center justify-center text-xs transition-all relative cursor-pointer ${bgClass} ${isCurrent ? "ring-2 ring-indigo-400 shadow-md shadow-indigo-500/30" : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: idx + 1 }), isFlagged && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1 right-1 w-1.5 h-1.5 bg-amber-400 rounded-full" })]
										}, q.question_id);
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-4 border-t border-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setShowMobileNavigator(false);
									setShowSubmitConfirmModal(true);
								},
								className: "w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm flex items-center justify-center space-x-2 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Review & Submit" })]
							})
						})]
					})
				}),
				showExitConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-white shadow-2xl space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-bold text-center",
								children: "Pause or Exit Exam?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs sm:text-sm text-slate-300 text-center",
								children: [
									"Your progress (",
									answeredCount,
									" of ",
									totalQ,
									" answered) is saved locally on this device so you can resume where you left off."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowExitConfirmModal(false),
										className: "w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-xs sm:text-sm cursor-pointer",
										children: "Continue Exam"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											if (timerRef.current) clearInterval(timerRef.current);
											const nowLabel = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
												hour: "2-digit",
												minute: "2-digit"
											});
											writeExamDraft(activeExam.exam_id, student.student_id, {
												answers: answersRef.current,
												flaggedQuestions: flaggedRef.current,
												timeRemainingSeconds: timeRemainingRef.current,
												cheatingIncidents: cheatingIncidentsRef.current,
												savedAt: nowLabel
											});
											if (typeof document !== "undefined" && document.fullscreenElement) document.exitFullscreen().catch(() => {});
											enteredFullscreenRef.current = false;
											setIsFullscreenActive(false);
											setShowExitConfirmModal(false);
											setShowMobileNavigator(false);
											setActiveExam(null);
											setPortalNotice(`Draft saved for "${activeExam.title}". Click Resume Draft when ready.`);
										},
										className: "w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold rounded-xl text-xs sm:text-sm cursor-pointer",
										children: "Save Draft & Exit (Resume Later)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											if (timerRef.current) clearInterval(timerRef.current);
											clearExamDraft(activeExam.exam_id, student.student_id);
											if (typeof document !== "undefined" && document.fullscreenElement) document.exitFullscreen().catch(() => {});
											enteredFullscreenRef.current = false;
											setIsFullscreenActive(false);
											setCheatingIncidents([]);
											cheatingIncidentsRef.current = [];
											setShowExitConfirmModal(false);
											setShowMobileNavigator(false);
											setDraftSavedLabel(null);
											setActiveExam(null);
										},
										className: "w-full py-2 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 font-semibold rounded-xl text-xs cursor-pointer transition-colors",
										children: "Discard Unsaved Draft & Exit"
									})
								]
							})
						]
					})
				}),
				cheatingAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-70 bg-rose-950/85 backdrop-blur-sm flex items-center justify-center p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-slate-900 border-2 border-rose-500 rounded-2xl max-w-md w-full p-6 text-white shadow-2xl space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-400 flex items-center justify-center mx-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-bold uppercase tracking-wider",
										children: "Cheating Detection Alert"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-extrabold text-white",
										children: cheatingAlert.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
										children: cheatingAlert.message
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-amber-300 text-center leading-relaxed",
								children: [
									"This incident has been logged for your teacher.",
									" ",
									activeExam.auto_submit_on_cheating !== false ? `Exceeding ${cheatingAlert.maxWarnings} warning(s) will automatically submit your exam.` : "Keep focus on the assessment window until you finish."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCheatingAlert(null),
								className: "w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs sm:text-sm cursor-pointer transition-colors",
								children: "I Understand — Return to Exam"
							})
						]
					})
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Computer-Based Testing (CBT) Portal" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold",
							children: "Online Assessments & Examinations"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-indigo-200 text-sm max-w-xl",
							children: "Sit scheduled computer-based examinations, track live countdown timers, and review instant automated results and teacher grading."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-indigo-950/60 border border-indigo-700/50 rounded-xl p-4 flex items-center space-x-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-8 h-8 text-amber-400 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-indigo-300 font-medium",
						children: "Completed CBTs"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xl font-bold text-white",
						children: [submissions.length, " Assessments"]
					})] })]
				})]
			}),
			portalNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-semibold flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: portalNotice })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setPortalNotice(null),
					className: "text-emerald-700 hover:text-emerald-950 cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-lg font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Scheduled Online Examinations (",
							classExams.length,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-semibold text-slate-600",
							children: "Term:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedTermFilter,
							onChange: (e) => setSelectedTermFilter(e.target.value),
							className: "px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All Terms (History)"
							}), availableTerms.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: t,
								children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
							}, t))]
						})]
					})]
				}), classExams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-6 h-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-base font-bold text-slate-800 mb-1",
							children: "No Active Online Exams"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500 max-w-md mx-auto",
							children: [
								"There are currently no scheduled computer-based tests for your class (",
								student.class_name || "Assigned Class",
								"). Check back when faculty publishes your assessments."
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
					children: classExams.map((exam) => {
						const sub = getStudentSubmissionForExam(exam.exam_id);
						const isSubmitted = !!sub;
						const isClosed = exam.status === "closed";
						const windowInfo = getExamWindowState(exam);
						const hasDraft = !!readExamDraft(exam.exam_id, student.student_id);
						const sittingBlocked = isClosed || windowInfo.state !== "open";
						const scoreHidden = sub && exam.show_results_immediately === false && sub.status !== "marked";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wide",
												children: exam.subject
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600",
												children: exam.term || dbStore.getCurrentTerm()
											})]
										}), isSubmitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center space-x-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Submitted" })]
										}) : isClosed || windowInfo.state === "expired" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium",
											children: windowInfo.state === "expired" ? "Deadline Passed" : "Closed"
										}) : windowInfo.state === "upcoming" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold",
											children: "Upcoming"
										}) : hasDraft ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200 font-semibold",
											children: "Draft Saved"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold",
											children: "Ready to Take"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-bold text-slate-900 text-base leading-snug",
											children: exam.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500 mt-1 line-clamp-2",
											children: exam.instructions
										}),
										(windowInfo.label || exam.shuffle_questions || exam.shuffle_options || exam.proctoring_enabled !== false) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex flex-wrap items-center gap-1.5",
											children: [
												windowInfo.label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border ${windowInfo.state === "upcoming" ? "bg-amber-50 text-amber-800 border-amber-200" : windowInfo.state === "expired" ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-slate-50 text-slate-600 border-slate-200"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: windowInfo.label })]
												}),
												(exam.shuffle_questions || exam.shuffle_options) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shuffle, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Randomized" })]
												}),
												exam.proctoring_enabled !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Proctored" })]
												})
											]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2 py-2 border-y border-slate-100 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-slate-50 rounded-lg p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 font-medium",
													children: "Duration"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-bold text-slate-800 flex items-center justify-center gap-1 mt-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [exam.duration_minutes, "m"] })]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-slate-50 rounded-lg p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 font-medium",
													children: "Questions"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-bold text-slate-800 mt-0.5",
													children: [exam.questions.length, " Items"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-slate-50 rounded-lg p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 font-medium",
													children: "Pass Mark"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-bold text-indigo-600 mt-0.5",
													children: [exam.passing_percentage, "%"]
												})]
											})
										]
									}),
									sub && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											scoreHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "bg-amber-50/70 border border-amber-200 rounded-xl p-3 flex items-center justify-between gap-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] font-bold text-amber-900 flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Submitted · Awaiting Score Release" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-amber-800 mt-0.5",
													children: [
														"Attempt #",
														sub.attempt_number || 1,
														" recorded on ",
														sub.submitted_at
													]
												})] })
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-emerald-50/60 border border-emerald-100 rounded-xl p-3 flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] font-medium text-emerald-800",
													children: ["Your Score · Attempt #", sub.attempt_number || 1]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-base font-bold text-emerald-700 font-mono tabular-nums",
													children: [
														sub.total_score,
														" / ",
														exam.total_marks,
														" (",
														sub.percentage,
														"%)"
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-xs px-2 py-0.5 rounded font-bold ${sub.percentage >= exam.passing_percentage ? "bg-emerald-200 text-emerald-900" : "bg-rose-200 text-rose-900"}`,
														children: sub.percentage >= exam.passing_percentage ? "PASSED" : "RETAKE ADVISED"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[10px] text-slate-400 mt-1",
														children: sub.status === "marked" ? "Teacher Graded" : "Auto Graded"
													})]
												})]
											}),
											sub.redo_request_status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-bold flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Redo Request Pending Teacher Approval" })]
												}), sub.redo_request_reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-0.5 text-amber-800 line-clamp-2",
													children: ["Reason: ", sub.redo_request_reason]
												})]
											}),
											sub.redo_request_status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 bg-emerald-50 border border-emerald-300 rounded-xl text-[11px] text-emerald-900",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-bold flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Redo Approved by ", sub.redo_reviewed_by || "Teacher"] })]
												}), sub.redo_teacher_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-0.5 text-emerald-800",
													children: ["Note: ", sub.redo_teacher_note]
												})]
											}),
											sub.redo_request_status === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-[11px] text-rose-900",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-bold flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-rose-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Redo Request Declined by ", sub.redo_reviewed_by || "Teacher"] })]
												}), sub.redo_teacher_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-0.5 text-rose-800",
													children: ["Note: ", sub.redo_teacher_note]
												})]
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-4 bg-slate-50 border-t border-slate-100",
								children: isSubmitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row items-stretch gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setReviewSubmission(sub),
										className: "flex-1 py-2.5 px-3 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-slate-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scoreHidden ? "View Status" : "Review Result" })]
									}), !sittingBlocked && exam.allow_retake !== false && (() => {
										const requiresApproval = exam.require_redo_approval !== false;
										const redoStatus = sub.redo_request_status || "none";
										if (!requiresApproval) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => startExam(exam, true),
											className: "flex-1 py-2.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retake Test" })]
										});
										if (redoStatus === "approved") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => startExam(exam, true),
											className: "flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Approved Redo" })]
										});
										if (redoStatus === "pending") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: true,
											className: "flex-1 py-2.5 px-3 bg-amber-100 text-amber-800 border border-amber-300 font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-not-allowed whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pending Approval" })]
										});
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleOpenRedoRequestModal(exam),
											className: "flex-1 py-2.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: redoStatus === "rejected" ? "Request Redo Again" : "Request Redo Exam" })]
										});
									})()]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									disabled: sittingBlocked,
									onClick: () => startExam(exam),
									className: "w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-md shadow-indigo-600/20 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isClosed ? "Exam Closed" : windowInfo.state === "upcoming" ? windowInfo.label : windowInfo.state === "expired" ? "Exam Window Closed" : hasDraft ? "Resume Saved Draft" : "Start Online Exam Now" })]
								})
							})]
						}, exam.exam_id);
					})
				})]
			}),
			reviewSubmission && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: (e) => {
					if (e.target === e.currentTarget) setReviewSubmission(null);
				},
				className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 px-4 sm:px-6 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50 rounded-t-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center space-x-2.5 sm:space-x-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setReviewSubmission(null),
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back / Exit" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-bold text-slate-900 text-sm sm:text-base",
										children: "Exam Performance Scorecard"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500",
										children: [
											"Candidate: ",
											reviewSubmission.student_name,
											" (",
											reviewSubmission.admission_no,
											")"
										]
									})] })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setReviewSubmission(null),
								className: "p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-6 overflow-y-auto space-y-6",
							children: (() => {
								const examObj = exams.find((e) => e.exam_id === reviewSubmission.exam_id);
								if (examObj?.show_results_immediately === false && reviewSubmission.status !== "marked") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl p-6 border bg-amber-50 border-amber-200 text-amber-950 space-y-3 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-6 h-6" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-lg font-extrabold",
											children: "Submission Recorded — Score Withheld"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-amber-900 max-w-md mx-auto leading-relaxed",
											children: [
												"Your answers for ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: examObj?.title || "this assessment" }),
												" were submitted successfully on",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: reviewSubmission.submitted_at }),
												". Scores and answer keys are hidden until your teacher marks and releases results."
											]
										})
									]
								});
								const isPass = examObj ? reviewSubmission.percentage >= examObj.passing_percentage : true;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl p-6 border flex flex-col sm:flex-row items-center justify-between gap-6 ${isPass ? "bg-emerald-50 border-emerald-200 text-emerald-950" : "bg-rose-50 border-rose-200 text-rose-950"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1 text-center sm:text-left",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xs font-semibold uppercase tracking-wider opacity-75",
													children: examObj?.title || "Online Exam"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-3xl font-black",
													children: [
														reviewSubmission.total_score,
														" Points (",
														reviewSubmission.percentage,
														"%)"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs opacity-80",
													children: [
														"Auto Score: ",
														reviewSubmission.auto_score,
														" pts | Manual Score: ",
														reviewSubmission.manual_score,
														" pts"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-center sm:items-end space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-sm px-4 py-1.5 rounded-full font-bold shadow-sm ${isPass ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`,
												children: isPass ? "EXAM PASSED" : "NEEDS IMPROVEMENT"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-500",
												children: ["Status: ", reviewSubmission.status === "marked" ? "Verified by Faculty" : "Automated Evaluation"]
											})]
										})]
									}),
									(reviewSubmission.auto_submitted_for_cheating || (reviewSubmission.cheating_violations_count || 0) > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-5 h-5 text-rose-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-rose-900 space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold",
												children: reviewSubmission.auto_submitted_for_cheating ? "Auto-Submitted by Anti-Cheating Monitor" : `Proctoring Integrity Alerts Recorded (${reviewSubmission.cheating_violations_count})`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-rose-800",
												children: [reviewSubmission.cheating_violations_count || 0, " focus/tab or restricted-action violation(s) were logged during this sitting and attached to your submission report."]
											})]
										})]
									}),
									reviewSubmission.teacher_general_feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs font-bold text-amber-800 flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Teacher Feedback & General Remarks:" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-amber-900 whitespace-pre-line leading-relaxed",
												children: reviewSubmission.teacher_general_feedback
											}),
											reviewSubmission.marked_by && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-amber-700 pt-1 font-medium",
												children: ["Evaluated by: ", reviewSubmission.marked_by]
											})
										]
									}),
									examObj && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-bold text-slate-800",
											children: "Detailed Response Review"
										}), examObj.questions.map((q, idx) => {
											const studentAns = reviewSubmission.answers?.[q.question_id] || "(No Answer)";
											const grading = reviewSubmission.question_scores?.[q.question_id];
											const isCorrect = grading ? grading.score === q.points : false;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs font-bold text-slate-700",
															children: ["Question ", idx + 1]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `text-xs px-2.5 py-0.5 rounded-full font-bold ${isCorrect ? "bg-emerald-100 text-emerald-800" : grading && grading.score > 0 ? "bg-blue-100 text-blue-800" : "bg-rose-100 text-rose-800"}`,
															children: [
																"Score: ",
																grading?.score || 0,
																" / ",
																q.points,
																" pts"
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm text-slate-800 font-medium",
														children: q.question_text
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "bg-white rounded-lg p-2.5 border border-slate-200",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400 block text-[10px] font-semibold uppercase",
																children: "Your Answer"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-slate-800 mt-0.5 block",
																children: formatObjectiveAnswerDisplay(q, studentAns)
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "bg-white rounded-lg p-2.5 border border-slate-200",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400 block text-[10px] font-semibold uppercase",
																children: "Correct Answer / Model"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-emerald-700 mt-0.5 block",
																children: formatObjectiveAnswerDisplay(q, q.correct_answer)
															})]
														})]
													}),
													grading?.teacher_feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "bg-indigo-50 border border-indigo-100 rounded-lg p-2 text-xs text-indigo-900",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold",
															children: "Faculty Comment: "
														}), grading.teacher_feedback]
													})
												]
											}, q.question_id);
										})]
									})
								] });
							})()
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-between items-center gap-2 rounded-b-2xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [(() => {
									if (exams.find((e) => e.exam_id === reviewSubmission.exam_id)?.show_results_immediately === false && reviewSubmission.status !== "marked") return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => window.print(),
										className: "px-4 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print Scorecard" })]
									});
								})(), (() => {
									const examObj = exams.find((e) => e.exam_id === reviewSubmission.exam_id);
									if (!examObj || examObj.status === "closed" || getExamWindowState(examObj).state !== "open" || examObj.allow_retake === false) return null;
									const requiresApproval = examObj.require_redo_approval !== false;
									const redoStatus = reviewSubmission.redo_request_status || "none";
									if (!requiresApproval) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => startExam(examObj, true),
										className: "px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retake Exam" })]
									});
									if (redoStatus === "approved") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => startExam(examObj, true),
										className: "px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Approved Redo" })]
									});
									if (redoStatus === "pending") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-4 py-2 bg-amber-100 text-amber-800 border border-amber-300 rounded-xl text-xs font-bold inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Redo Pending Teacher Approval" })]
									});
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleOpenRedoRequestModal(examObj),
										className: "px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: redoStatus === "rejected" ? "Request Redo Again" : "Request Redo Exam" })]
									});
								})()]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setReviewSubmission(null),
								className: "inline-flex items-center gap-1.5 px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back / Exit Review" })]
							})]
						})
					]
				})
			}),
			redoRequestExam && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: (e) => {
					if (e.target === e.currentTarget) setRedoRequestExam(null);
				},
				className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmitRedoRequest,
					className: "bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-5 py-4 bg-slate-900 text-white flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4 text-indigo-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold",
									children: "Request Exam Redo"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRedoRequestExam(null),
								className: "text-slate-400 hover:text-white cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 space-y-4 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-950",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold",
									children: redoRequestExam.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-indigo-700 mt-0.5",
									children: [
										"Subject: ",
										redoRequestExam.subject,
										" · Approval from your teacher is required before you can rewrite this exam."
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1.5",
								children: "Reason for Requesting Redo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 3,
								value: redoRequestReason,
								onChange: (e) => setRedoRequestReason(e.target.value),
								placeholder: "e.g., Network connection dropped during the test, or requesting a second attempt to improve my score...",
								className: "w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRedoRequestExam(null),
								className: "px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Request to Teacher" })]
							})]
						})
					]
				})
			})
		]
	});
};
//#endregion
//#region src/components/student/StudentDashboard.tsx
var LiveVideoLessonsModule = (0, import_react.lazy)(() => __vitePreload(() => import("./LiveVideoLessonsModule-DjazItyg.js").then((m) => ({ default: m.LiveVideoLessonsModule })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]), import.meta.url));
var StudentDashboard = ({ initialTab }) => {
	const { studentProfile, currentUser, createParentForStudent } = useAuth();
	const canTakeExams = dbStore.isUserAuthorized(currentUser, "can_take_online_exams");
	const canViewGrades = dbStore.isUserAuthorized(currentUser, "can_view_grades");
	const canViewAttendance = dbStore.isUserAuthorized(currentUser, "can_view_attendance");
	const canViewTimetable = dbStore.isUserAuthorized(currentUser, "can_view_timetable");
	const canViewMaterials = dbStore.isUserAuthorized(currentUser, "can_view_materials");
	const canPrintReports = dbStore.isUserAuthorized(currentUser, "can_print_reports");
	const canViewSyllabus = dbStore.isUserAuthorized(currentUser, "can_view_syllabus") !== false;
	const canJoinLiveLessons = currentUser?.privileges?.can_join_live_lessons !== false;
	const getFirstValidTab = () => {
		if (initialTab === "notices") return "notices";
		if (initialTab === "calendar") return "calendar";
		if (initialTab === "phonics") return "phonics";
		if ((initialTab === "live_lessons" || initialTab === "whiteboard") && canJoinLiveLessons) return "live_lessons";
		if (initialTab === "syllabus_focus" && canViewSyllabus) return "syllabus_focus";
		if (initialTab === "cbt_exams" && canTakeExams) return "cbt_exams";
		if (initialTab === "grades" && canViewGrades) return "grades";
		if (initialTab === "attendance" && canViewAttendance) return "attendance";
		if (initialTab === "timetable" && canViewTimetable) return "timetable";
		if (initialTab === "materials" && canViewMaterials) return "materials";
		if (canViewSyllabus) return "syllabus_focus";
		if (canTakeExams) return "cbt_exams";
		if (canJoinLiveLessons) return "live_lessons";
		if (canViewGrades) return "grades";
		if (canViewAttendance) return "attendance";
		if (canViewTimetable) return "timetable";
		if (canViewMaterials) return "materials";
		return "notices";
	};
	const [activeTab, setActiveTab] = (0, import_react.useState)(getFirstValidTab);
	(0, import_react.useEffect)(() => {
		if (initialTab && [
			"syllabus_focus",
			"phonics",
			"cbt_exams",
			"live_lessons",
			"whiteboard",
			"grades",
			"attendance",
			"timetable",
			"calendar",
			"materials",
			"notices"
		].includes(initialTab)) setActiveTab(initialTab === "whiteboard" ? "live_lessons" : initialTab);
	}, [initialTab]);
	const availableTerms = dbStore.getAvailableTerms();
	const lastActiveTermRef = import_react.useRef(dbStore.getCurrentTerm());
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)(() => dbStore.getCurrentTerm());
	const [attendanceTermFilter, setAttendanceTermFilter] = (0, import_react.useState)("all");
	const [showPrintModal, setShowPrintModal] = (0, import_react.useState)(false);
	const [, setStoreTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		return dbStore.subscribe(() => {
			const nextActive = dbStore.getCurrentTerm();
			if (nextActive !== lastActiveTermRef.current) {
				setSelectedTerm((prev) => dbStore.normalizeTermKey(prev) === dbStore.normalizeTermKey(lastActiveTermRef.current) ? nextActive : prev);
				lastActiveTermRef.current = nextActive;
			}
			setStoreTick((t) => t + 1);
		});
	}, []);
	const [showCreateParentModal, setShowCreateParentModal] = (0, import_react.useState)(false);
	const [parentFullName, setParentFullName] = (0, import_react.useState)("");
	const [parentUsername, setParentUsername] = (0, import_react.useState)("");
	const [parentEmail, setParentEmail] = (0, import_react.useState)("");
	const [parentPassword, setParentPassword] = (0, import_react.useState)("");
	const [parentConfirmPassword, setParentConfirmPassword] = (0, import_react.useState)("");
	const [showParentPwd, setShowParentPwd] = (0, import_react.useState)(false);
	const [isCreatingParent, setIsCreatingParent] = (0, import_react.useState)(false);
	const [parentModalError, setParentModalError] = (0, import_react.useState)(null);
	const [parentBannerMessage, setParentBannerMessage] = (0, import_react.useState)(null);
	const [showPhotoModal, setShowPhotoModal] = (0, import_react.useState)(false);
	const [isSavingPhoto, setIsSavingPhoto] = (0, import_react.useState)(false);
	const allStudents = dbStore.getStudents();
	const student = (currentUser ? allStudents.find((s) => s.user_id === currentUser.id) : void 0) || studentProfile || allStudents[0];
	const resultLock = dbStore.getResultLock(selectedTerm);
	const studentLockInfo = student ? dbStore.isResultLockedForStudent(student.student_id, selectedTerm) : {
		locked: resultLock.locked_for_learners,
		reason: resultLock.locked_reason || "",
		scope: "term"
	};
	const isLockedForLearner = studentLockInfo.locked;
	const lockReasonText = studentLockInfo.reason || resultLock.locked_reason || `Results for ${selectedTerm} are withheld until officially authorized and released by the Headteacher or School Administrator.`;
	if (!student) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-xl border border-slate-200 p-12 text-center max-w-lg mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-6 h-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-bold text-slate-900",
				children: "No Student Profile Enrolled"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 mt-1.5 leading-relaxed",
				children: "There are currently no student records enrolled in the system. The administrator can register or bulk import students from the Admin Portal."
			})
		]
	});
	const report = dbStore.getOfficialScholasticReport(student.student_id, selectedTerm);
	const reportLayout = dbStore.getReportCardLayout();
	const attendanceData = dbStore.getStudentAttendanceHistory(student.student_id);
	const studentNotices = dbStore.getNotices({
		role: "student",
		classId: student.class_id || void 0
	});
	const linkedParentUser = student.parent_id ? dbStore.getUsers().find((u) => u.id === student.parent_id) : void 0;
	const activeLiveLessons = dbStore.getLiveLessons(student.class_id || void 0, { viewerRole: "student" }).filter((l) => l.status === "live");
	const handleOpenCreateParent = () => {
		setParentFullName(student.parent_name || "");
		setParentUsername("");
		setParentEmail("");
		setParentPassword("");
		setParentConfirmPassword("");
		setShowParentPwd(false);
		setParentModalError(null);
		setShowCreateParentModal(true);
	};
	const handleCreateParentSubmit = async (e) => {
		e.preventDefault();
		setParentModalError(null);
		if (!parentFullName.trim()) {
			setParentModalError("Please enter the parent or guardian's full name.");
			return;
		}
		if (!parentUsername.trim() || parentUsername.trim().length < 3) {
			setParentModalError("Username must be at least 3 characters.");
			return;
		}
		if (parentPassword.length < 6) {
			setParentModalError("Password must be at least 6 characters.");
			return;
		}
		if (parentPassword !== parentConfirmPassword) {
			setParentModalError("Passwords do not match.");
			return;
		}
		setIsCreatingParent(true);
		const res = await createParentForStudent({
			studentId: student.student_id,
			fullName: parentFullName.trim(),
			username: parentUsername.trim(),
			email: parentEmail.trim() || void 0,
			password: parentPassword
		});
		setIsCreatingParent(false);
		if (!res.success) {
			setParentModalError(res.message);
			return;
		}
		setShowCreateParentModal(false);
		setParentBannerMessage(`Parent account "@${res.createdUser?.username || parentUsername.trim()}" created and linked to your profile.`);
		setTimeout(() => setParentBannerMessage(null), 6e3);
	};
	const handleUpdateStudentPhoto = async (photoUrl) => {
		if (!student) return;
		setIsSavingPhoto(true);
		dbStore.updateStudentPassportPhoto(student.student_id, photoUrl, true);
		const res = await apiClient.pushStudentActivity({ passport_photo_url: photoUrl ?? null });
		setIsSavingPhoto(false);
		setShowPhotoModal(false);
		setParentBannerMessage(photoUrl ? res.success ? "Passport-size photo saved and synced to your profile." : "Passport-size photo updated locally." : "Passport photo removed from your profile.");
		setTimeout(() => setParentBannerMessage(null), 5e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5 sm:gap-4 min-w-0 w-full sm:w-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowPhotoModal(true),
						className: "relative group shrink-0 cursor-pointer",
						title: "Upload or change passport-size photo",
						children: [student.passport_photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: student.passport_photo_url,
							alt: `${student.first_name} ${student.last_name}`,
							className: "w-12 h-14 sm:w-14 sm:h-[72px] rounded-xl object-cover border border-indigo-200 bg-slate-50"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-12 h-14 sm:w-14 sm:h-[72px] rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-lg sm:text-xl uppercase",
							children: [student.first_name?.charAt(0), student.last_name?.charAt(0)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center border-2 border-white shadow-xs group-hover:bg-indigo-600 transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3 h-3" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-lg sm:text-xl font-bold text-slate-900 truncate",
								children: [
									student.first_name,
									" ",
									student.last_name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold rounded text-xs whitespace-nowrap",
								children: [
									student.class_name,
									" · ",
									student.section
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Adm No: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono text-slate-800",
									children: student.admission_no
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["DOB: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono text-slate-800",
									children: student.dob
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Blood Group: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-800",
									children: student.blood_group || "O+"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Guardian:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-800",
										children: student.parent_name || linkedParentUser?.privileges?.full_name || "Not Assigned"
									}),
									linkedParentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ml-1.5 font-mono text-[11px] text-emerald-700",
										children: [
											"(@",
											linkedParentUser.username,
											")"
										]
									})
								] })
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowPhotoModal(true),
							className: "flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 whitespace-nowrap shrink-0 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: student.passport_photo_url ? "Change Passport Photo" : "Add Passport Photo" })]
						}),
						currentUser?.role === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleOpenCreateParent,
							className: "flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 whitespace-nowrap shrink-0 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: linkedParentUser ? "Add / Link Parent Login" : "Create Parent User" })]
						}),
						canPrintReports && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								if (isLockedForLearner) {
									setParentBannerMessage(`Results withheld: ${lockReasonText}`);
									setTimeout(() => setParentBannerMessage(null), 5e3);
									return;
								}
								setShowPrintModal(true);
							},
							disabled: isLockedForLearner,
							className: `flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold shadow-2xs whitespace-nowrap shrink-0 transition-colors ${isLockedForLearner ? "bg-slate-300 text-slate-500 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLockedForLearner ? "Report Withheld by Admin" : "Print Official Report Card" })]
						})
					]
				})]
			}),
			parentBannerMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: parentBannerMessage })]
			}),
			canJoinLiveLessons && activeLiveLessons.length > 0 && activeTab !== "live_lessons" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-bold text-emerald-950",
						children: [
							activeLiveLessons.length,
							" Live Online Class",
							activeLiveLessons.length === 1 ? "" : "es",
							" in Progress"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-emerald-800 mt-0.5",
						children: [
							activeLiveLessons[0].title,
							" (",
							activeLiveLessons[0].subject,
							") · Code: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono font-bold",
								children: activeLiveLessons[0].room_code
							})
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveTab("live_lessons"),
					className: "inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Live Classrooms" })]
				})]
			}),
			isLockedForLearner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-bold flex items-center gap-2 text-amber-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: studentLockInfo.scope === "student" ? `Personal Result Hold Active for ${selectedTerm}` : `Results for ${selectedTerm} Pending Headteacher / Admin Authorization` })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-amber-700",
					children: lockReasonText
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex overflow-x-auto sm:flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl border border-slate-200/70 max-w-full",
				children: [
					canViewSyllabus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("syllabus_focus"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "syllabus_focus" ? "bg-white text-indigo-950 shadow-2xs font-bold ring-1 ring-indigo-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Syllabus Focus & Notes" })]
					}),
					(() => {
						const jpPlan = dbStore.getStudentJollyPhonicsPlan(student.student_id);
						const jpOpen = Boolean(jpPlan?.unlocked);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("phonics"),
							className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "phonics" ? "bg-white text-teal-950 shadow-2xs font-bold ring-1 ring-teal-200" : "text-slate-600 hover:text-slate-900"}`,
							children: [jpOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3.5 h-3.5 text-teal-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Jolly Phonics" })]
						});
					})(),
					canTakeExams && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("cbt_exams"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "cbt_exams" ? "bg-white text-indigo-950 shadow-2xs font-bold ring-1 ring-indigo-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Online Exams (CBT)" })]
					}),
					canJoinLiveLessons && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("live_lessons"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "live_lessons" || activeTab === "whiteboard" ? "bg-white text-indigo-950 shadow-2xs font-bold ring-1 ring-indigo-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Live Video Lessons & Whiteboard", activeLiveLessons.length > 0 ? ` (${activeLiveLessons.length} Live)` : ""] })]
					}),
					canViewGrades && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("grades"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "grades" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Grades & Performance" })]
					}),
					canViewAttendance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("attendance"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "attendance" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Attendance (",
							attendanceData.summary.rate,
							"%)"
						] })]
					}),
					canViewTimetable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("timetable"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "timetable" ? "bg-white text-slate-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Class Timetable" })]
					}),
					canViewMaterials && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("materials"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "materials" ? "bg-white text-indigo-900 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Homework & Study Notes" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("calendar"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "calendar" ? "bg-white text-blue-950 shadow-2xs font-bold ring-1 ring-blue-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Academic Calendar" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("notices"),
						className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${activeTab === "notices" ? "bg-white text-indigo-950 shadow-2xs font-bold ring-1 ring-indigo-200" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Notice Board (",
							studentNotices.length,
							")"
						] })]
					})
				]
			}),
			!canTakeExams && !canViewGrades && !canViewAttendance && !canViewTimetable && !canViewMaterials && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-8 text-center max-w-md mx-auto space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-8 h-8 text-amber-500 mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-bold text-slate-900 text-sm",
						children: "Access Restricted by Administration"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Your student portal access permissions have been restricted by the administrator. Please contact your school administrator or academic office."
					})
				]
			}),
			activeTab === "cbt_exams" && canTakeExams && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentOnlineExamPortal, { student }),
			(activeTab === "live_lessons" || activeTab === "whiteboard") && canJoinLiveLessons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-8 text-center text-xs text-slate-500",
					children: "Loading Live Video Lessons..."
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveVideoLessonsModule, {
					userRole: "student",
					defaultClassId: student.class_id || void 0,
					studentProfile: student,
					initialView: activeTab === "whiteboard" ? "whiteboard" : "lessons"
				})
			}),
			activeTab === "grades" && canViewGrades && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-6 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-bold text-slate-900 text-sm",
						children: "Transcript & Evaluation Marks"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Grading records retrieved from MySQL marks table"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-medium text-slate-700",
							children: "Academic Term:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: selectedTerm,
							onChange: (e) => setSelectedTerm(e.target.value),
							className: "px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
							children: availableTerms.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: t,
								children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
							}, t))
						})]
					})]
				}), isLockedForLearner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center py-12 text-slate-500 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-bold text-sm text-slate-700",
						children: [
							"Results Withheld by Administration (",
							selectedTerm,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs",
						children: [
							"Detailed subject scores for ",
							selectedTerm,
							" are currently locked for student view."
						]
					})]
				}) : report.isPrimary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-4 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500 block uppercase font-medium",
										children: "Performance"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold font-mono tabular-nums text-rose-600 mt-1",
										children: report.division === "Pending" ? "—" : `${report.primaryPerformancePct}%`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-500",
										children: report.marksCriteria?.total_basis === "all_subjects" ? "All enrolled subjects basis" : `Best ${report.marksCriteria?.best_subjects_count || 6} subjects basis`
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500 block uppercase font-medium",
										children: report.marksCriteria?.total_basis === "all_subjects" ? "Points (All Subjects)" : `Points (Best ${report.marksCriteria?.best_subjects_count || 6})`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold font-mono text-rose-700 mt-1",
										children: report.division === "Pending" ? "—" : `${report.primaryTotalPoints} / ${(report.marksCriteria?.total_basis === "all_subjects" ? Math.max(1, report.subjects.filter((s) => s.hasScore && !s.didNotSit).length) : report.marksCriteria?.best_subjects_count || 6) * 150}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-500",
										children: report.primarySectionTitle
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500 block uppercase font-medium",
										children: "Grading Scale"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-bold text-emerald-700 mt-1",
										children: report.primaryGradeBand
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-500",
										children: "ECZ Primary 900-pt Scale"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 block uppercase font-medium",
									children: "Headteacher Remark"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-semibold text-slate-800 mt-1.5 leading-snug",
									children: report.headComment
								})]
							})
						]
					}),
					(() => {
						const reportCols = report.reportColumns || dbStore.getReportCardColumns(selectedTerm);
						const assessmentColsForTerm = report.assessmentColumns || dbStore.getAssessmentColumns(selectedTerm);
						const { subjectWidthPct, colWidthPcts } = getReportTableColumnWidths(reportCols);
						const totalColIdx = getReportColumnTotalIndex(reportCols, assessmentColsForTerm);
						const reportColTargetIds = new Set(reportCols.filter((c) => c.kind === "assessment").map((c) => c.col_id || c.id));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto border border-[#4f81bd] rounded-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								"data-main-marks-table": "true",
								className: "text-left border-collapse",
								style: {
									tableLayout: "fixed",
									width: `${reportLayout.tableWidthPct}%`,
									margin: "0 auto",
									borderCollapse: "collapse"
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: `${subjectWidthPct}%` } }), colWidthPcts.map((w, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: `${w}%` } }, wIdx))] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-white border-b border-[#4f81bd] text-slate-900 font-bold italic uppercase",
										style: { fontSize: `${reportLayout.tableHeaderPx}px` },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "pt-1.5 pb-2.5 px-2.5 text-left border-r border-[#4f81bd]",
											children: "Subject"
										}), reportCols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "pt-1.5 pb-2.5 px-2 text-center",
											children: col.label
										}, col.id))]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [report.subjects.map((sub, idx) => {
										const visibleBreakdown = sub.breakdownRows.filter((br) => !reportColTargetIds.has(br.id));
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: idx % 2 === 0 ? "bg-[#d2edf9]" : "bg-white",
											style: { borderBottom: "1px solid #d1d5db" },
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "font-bold italic text-[#005a87] border-r border-[#4f81bd]",
												style: {
													padding: `${reportLayout.tableRowPadTopPx}px 12px ${reportLayout.tableRowPadBottomPx}px 10px`,
													borderBottom: "1px solid #d1d5db",
													fontSize: `${reportLayout.subjectFontPt}pt`,
													lineHeight: reportLayout.tableLineHeight,
													verticalAlign: "middle",
													whiteSpace: "normal",
													overflowWrap: "break-word"
												},
												children: sub.primaryDisplayName
											}), reportCols.map((col) => {
												const cell = getReportColumnDisplayCell(col, sub, report.isPrimary, assessmentColsForTerm);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: `text-center ${cell.isDns ? "font-bold text-rose-600" : col.kind === "ca_summary" ? "font-semibold text-[#3f4894]" : "font-bold text-[#4b2c85]"}`,
													style: {
														padding: `${reportLayout.tableRowPadTopPx}px 8px ${reportLayout.tableRowPadBottomPx}px 8px`,
														borderBottom: "1px solid #d1d5db",
														fontSize: `${reportLayout.scoreFontPt}pt`,
														lineHeight: reportLayout.tableLineHeight,
														verticalAlign: "middle"
													},
													children: cell.text
												}, col.id);
											})]
										}), report.marksCriteria?.show_assessment_rows_on_report && !sub.didNotSit && visibleBreakdown.map((br) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											style: {
												backgroundColor: idx % 2 === 0 ? "#eef7fc" : "#f8fafc",
												borderBottom: "1px solid #e2e8f0"
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "border-r border-[#4f81bd] text-slate-700 font-semibold",
												style: {
													padding: `${Math.max(2, reportLayout.tableRowPadTopPx - 2)}px 12px ${Math.max(2, reportLayout.tableRowPadBottomPx - 4)}px 22px`,
													borderBottom: "1px solid #e2e8f0",
													fontSize: `${Math.max(7.5, reportLayout.subjectFontPt - 2)}pt`,
													lineHeight: reportLayout.tableLineHeight,
													verticalAlign: "middle"
												},
												children: [
													"↳ ",
													br.label,
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-slate-500 font-normal",
														children: [
															"(Max ",
															br.maxMarks,
															")"
														]
													})
												]
											}), reportCols.map((col, cIdx) => {
												const belongsHere = col.kind === "ca_summary" && br.category === "ca" || col.kind === "eot_summary" && br.category === "end_of_term" || col.kind === "assessment" && (col.col_id || col.id) === br.id || cIdx === 0 && !reportCols.some((rc) => rc.kind === "ca_summary" && br.category === "ca" || rc.kind === "eot_summary" && br.category === "end_of_term");
												let text = "";
												if (belongsHere) {
													if (br.didNotSit) text = "DNS";
													else if (br.score !== null) text = report.isRawScale ? String(br.score) : br.category === "ca" ? `${br.score}/${br.maxMarks} (${br.pct}%)` : `${br.score}/${br.maxMarks}`;
													else text = "—";
												}
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: `text-center font-semibold ${belongsHere && br.didNotSit ? "text-rose-600 font-bold" : "text-slate-600"}`,
													style: {
														padding: `${Math.max(2, reportLayout.tableRowPadTopPx - 2)}px 8px ${Math.max(2, reportLayout.tableRowPadBottomPx - 4)}px 8px`,
														borderBottom: "1px solid #e2e8f0",
														fontSize: `${Math.max(7.5, reportLayout.scoreFontPt - 1.5)}pt`,
														lineHeight: reportLayout.tableLineHeight,
														verticalAlign: "middle"
													},
													children: text
												}, col.id);
											})]
										}, `${idx}-${br.id}`))] }, idx);
									}), report.showTotalRow !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: `border-t border-[#4f81bd] ${report.subjects.length % 2 === 0 ? "bg-[#d2edf9]" : "bg-white"}`,
										style: { borderBottom: "1px solid #d1d5db" },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "font-bold italic text-slate-900 border-r border-[#4f81bd]",
											style: {
												padding: `${reportLayout.tableRowPadTopPx}px 12px ${reportLayout.tableRowPadBottomPx}px 10px`,
												borderBottom: "1px solid #d1d5db",
												fontSize: `${reportLayout.subjectFontPt}pt`,
												lineHeight: reportLayout.tableLineHeight,
												verticalAlign: "middle"
											},
											children: "TOTAL"
										}), reportCols.map((col, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: cIdx === totalColIdx ? "text-center font-extrabold text-slate-900" : void 0,
											style: {
												padding: `${reportLayout.tableRowPadTopPx}px 8px ${reportLayout.tableRowPadBottomPx}px 8px`,
												borderBottom: "1px solid #d1d5db",
												...cIdx === totalColIdx ? {
													fontSize: `${reportLayout.scoreFontPt}pt`,
													lineHeight: reportLayout.tableLineHeight
												} : {},
												verticalAlign: "middle"
											},
											children: cIdx === totalColIdx ? report.division === "Pending" ? "—" : report.primaryTotalPoints : null
										}, col.id))]
									})] })
								]
							})
						});
					})(),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "italic text-emerald-700",
						style: { fontSize: `${reportLayout.noteFontPx}px` },
						children: report.reportTotalNote
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 block uppercase font-medium",
									children: "Cumulative Average"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-bold font-mono tabular-nums text-rose-700 mt-1",
									children: report.division === "Pending" ? "—" : `${report.average}%`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-slate-500",
									children: [
										"Across ",
										report.totalCount,
										" subjects"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 block uppercase font-medium",
									children: "Points (Best 6)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-bold font-mono text-indigo-900 mt-1",
									children: report.division === "Pending" ? "—" : `${report.totalPoints} Pts`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: report.division
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 block uppercase font-medium",
									children: "Subjects Passed"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-2xl font-bold font-mono tabular-nums text-emerald-700 mt-1",
									children: [
										report.passedCount,
										"/",
										report.totalCount
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500",
									children: "Passing score ≥ 40"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-xl bg-slate-50 border border-slate-200",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 block uppercase font-medium",
									children: "Standing"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-emerald-800 mt-2 truncate",
									children: report.status
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-slate-500 truncate block",
									children: report.headComment
								})
							]
						})
					]
				}), (() => {
					const secCols = dbStore.getSecondaryReportColumns(selectedTerm);
					const renderSecondaryCell = (colId, sub) => {
						switch (colId) {
							case "marks100": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-3 text-center font-mono tabular-nums font-bold text-slate-900",
								children: sub.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-rose-600 font-bold",
									children: "DNS"
								}) : sub.marks100
							}, colId);
							case "classAvg": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-3 text-center font-mono tabular-nums text-slate-500",
								children: sub.classAvg !== null && sub.classAvg !== void 0 ? `${sub.classAvg}%` : "—"
							}, colId);
							case "grade": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-3 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-slate-900 font-mono",
									children: sub.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-rose-600",
										children: "DNS"
									}) : sub.grade
								})
							}, colId);
							case "standard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-3 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] uppercase font-bold text-slate-700",
									children: sub.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-rose-700",
										children: "DID NOT SIT"
									}) : sub.standard
								})
							}, colId);
							case "teacherComment": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-3 px-3 text-slate-700 italic",
								children: sub.teacherComment
							}, colId);
						}
					};
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto border border-slate-200 rounded-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs border-collapse",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3",
									children: "Subject"
								}), secCols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: `py-2.5 px-3 ${col.id === "teacherComment" ? "" : "text-center"}`,
									children: col.label
								}, col.id))]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100",
								children: report.subjects.map((sub, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: sub.didNotSit ? "bg-rose-50/40" : "hover:bg-slate-50/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-3 px-3 font-semibold text-slate-900",
										children: [
											sub.subject,
											" ",
											sub.isElective && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-purple-600 font-normal",
												children: "(Elective)"
											})
										]
									}), secCols.map((col) => renderSecondaryCell(col.id, sub))]
								}, idx))
							})]
						})
					});
				})()] })]
			}),
			activeTab === "attendance" && canViewAttendance && (() => {
				const filteredAttendanceRecords = attendanceTermFilter === "all" ? attendanceData.records : attendanceData.records.filter((a) => dbStore.normalizeTermKey(a.term || dbStore.getCurrentTerm()) === dbStore.normalizeTermKey(attendanceTermFilter));
				const attTotal = filteredAttendanceRecords.length;
				const attPresent = filteredAttendanceRecords.filter((r) => r.status === "present").length;
				const attAbsent = filteredAttendanceRecords.filter((r) => r.status === "absent").length;
				const attLate = filteredAttendanceRecords.filter((r) => r.status === "late").length;
				const attRate = attTotal > 0 ? Math.round(attPresent / attTotal * 100) : 100;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-6 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-slate-900 text-sm",
								children: "Attendance History Log"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Official log of presence, absences, and late arrivals across terms"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium text-slate-700",
									children: "Term:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: attendanceTermFilter,
									onChange: (e) => setAttendanceTermFilter(e.target.value),
									className: "px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-slate-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Terms (History)"
									}), availableTerms.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: t,
										children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
									}, t))]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-emerald-50 border border-emerald-100 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-emerald-800 uppercase font-medium",
										children: "Days Present"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold font-mono tabular-nums text-emerald-900 mt-1",
										children: attPresent
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-rose-50 border border-rose-100 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-rose-800 uppercase font-medium",
										children: "Days Absent"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold font-mono tabular-nums text-rose-900 mt-1",
										children: attAbsent
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-amber-50 border border-amber-100 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-amber-800 uppercase font-medium",
										children: "Late Arrivals"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-2xl font-bold font-mono tabular-nums text-amber-900 mt-1",
										children: attLate
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-indigo-50 border border-indigo-100 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-indigo-800 uppercase font-medium",
										children: "Attendance Rate"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-2xl font-bold font-mono tabular-nums text-indigo-900 mt-1",
										children: [attRate, "%"]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto border border-slate-200 rounded-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs border-collapse",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase text-[11px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Term"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Notes / Excuse"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-slate-100",
									children: filteredAttendanceRecords.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono font-medium text-slate-800",
												children: a.date
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono text-[11px] text-slate-500",
												children: a.term || dbStore.getCurrentTerm()
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase ${a.status === "present" ? "bg-emerald-100 text-emerald-800" : a.status === "absent" ? "bg-rose-100 text-rose-800" : a.status === "late" ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800"}`,
													children: a.status
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-slate-600",
												children: a.remarks || "—"
											})
										]
									}, a.attendance_id))
								})]
							})
						})
					]
				});
			})(),
			activeTab === "timetable" && canViewTimetable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimetableManagementModule, {
				userRole: "student",
				defaultClassId: student.class_id || 1,
				lockClassSelection: true
			}),
			activeTab === "materials" && canViewMaterials && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningMaterialsModule, {
				forcedRole: "student",
				studentId: student.student_id,
				classId: student.class_id || void 0
			}),
			activeTab === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchoolCalendarModule, {}),
			activeTab === "notices" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticeBoardModule, {
				forcedClassId: student.class_id || null,
				viewerRole: "student",
				readOnly: true
			}),
			activeTab === "syllabus_focus" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyllabusFocusModule, {
				userRole: "student",
				studentId: student.student_id,
				classId: student.class_id || void 0,
				onOpenOnlineExam: () => setActiveTab("cbt_exams")
			}),
			activeTab === "phonics" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JollyPhonicsReadingModule, {
				userRole: "student",
				student
			}),
			showPrintModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableReportCardModal, {
				student,
				initialTerm: selectedTerm,
				onClose: () => setShowPrintModal(false)
			}),
			showCreateParentModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-5 py-4 bg-slate-900 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-5 h-5 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-sm",
								children: "Create Parent / Guardian Account"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-300",
								children: [
									"Automatically linked to ",
									student.first_name,
									" ",
									student.last_name,
									" (",
									student.admission_no,
									")"
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowCreateParentModal(false),
							className: "text-slate-400 hover:text-white cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCreateParentSubmit,
						className: "p-5 space-y-3.5 text-xs",
						children: [
							parentModalError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs",
								children: parentModalError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-bold mb-1",
								children: "Parent / Guardian Full Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: parentFullName,
								onChange: (e) => setParentFullName(e.target.value),
								placeholder: "e.g. Mary Banda",
								className: "w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-bold mb-1",
								children: "Parent Login Username *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: parentUsername,
								onChange: (e) => setParentUsername(e.target.value),
								placeholder: "e.g. parent_mary",
								className: "w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-bold mb-1",
								children: "Parent Email (Optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								value: parentEmail,
								onChange: (e) => setParentEmail(e.target.value),
								placeholder: "e.g. parent@example.com",
								className: "w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-bold mb-1",
								children: "Password (min 6 characters) *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showParentPwd ? "text" : "password",
									required: true,
									minLength: 6,
									value: parentPassword,
									onChange: (e) => setParentPassword(e.target.value),
									placeholder: "Enter password",
									className: "w-full px-3 py-2 pr-9 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowParentPwd((v) => !v),
									className: "absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer",
									tabIndex: -1,
									children: showParentPwd ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-bold mb-1",
								children: "Confirm Password *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: showParentPwd ? "text" : "password",
								required: true,
								minLength: 6,
								value: parentConfirmPassword,
								onChange: (e) => setParentConfirmPassword(e.target.value),
								placeholder: "Re-enter password",
								className: "w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-3 border-t border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowCreateParentModal(false),
									className: "px-4 py-2 border border-slate-200 rounded-xl text-slate-700 font-semibold cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isCreatingParent,
									className: "px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl cursor-pointer transition-colors",
									children: isCreatingParent ? "Creating..." : "Create Parent Account"
								})]
							})
						]
					})]
				})
			}),
			showPhotoModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: (e) => {
					if (e.target === e.currentTarget && !isSavingPhoto) setShowPhotoModal(false);
				},
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-5 py-4 bg-slate-900 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-5 h-5 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-sm",
								children: "Student Passport-Size Photo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-300",
								children: "Appears on your Student ID card and Official Report Card"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: isSavingPhoto,
							onClick: () => setShowPhotoModal(false),
							className: "text-slate-400 hover:text-white cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PassportPhotoUploader, {
							value: student.passport_photo_url,
							initials: `${student.first_name?.charAt(0) || ""}${student.last_name?.charAt(0) || ""}`,
							disabled: isSavingPhoto,
							onChange: handleUpdateStudentPhoto
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end pt-2 border-t border-slate-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isSavingPhoto,
								onClick: () => setShowPhotoModal(false),
								className: "px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer",
								children: isSavingPhoto ? "Saving..." : "Done"
							})
						})]
					})]
				})
			})
		]
	});
};
//#endregion
export { StudentDashboard };
