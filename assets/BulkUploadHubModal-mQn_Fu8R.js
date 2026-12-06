import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { t as Check } from "./check-Cb0lU4sf.js";
import { t as Copy } from "./copy-CqDeXvJy.js";
import { t as Download } from "./download-D7dKJ3KD.js";
import { t as Layers } from "./layers-CDz4a2TL.js";
import { n as Plus, t as RefreshCw } from "./refresh-cw-D0IT0H8d.js";
import { t as Sparkles } from "./sparkles-CEcKi49E.js";
import { B as useAuth, L as Award, O as CircleCheck, S as FileSpreadsheet, V as require_jsx_runtime, W as dbStore, bt as isEndOfTermColumn, d as Search, dt as computeSubjectMarksFromCriteria, i as Users, j as Calendar, k as CircleAlert, kt as require_react, n as X, o as Upload, xt as isEndOfTermDns } from "./index-CQxmBvlm.js";
//#region src/services/resultsSpreadsheetExport.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function safeFileSlug(value) {
	return String(value || "export").trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || "export";
}
function escapeCsvCell(value) {
	if (value === null || value === void 0) return "";
	if (typeof value === "number") return Number.isFinite(value) ? String(value) : "";
	if (typeof value === "boolean") return value ? "YES" : "NO";
	let text = String(value);
	if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
	if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, "\"\"")}"`;
	return text;
}
function buildCsvString(rows) {
	return rows.map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");
}
function triggerCsvDownload(filename, rows) {
	const csv = `\uFEFF${buildCsvString(rows)}`;
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}
function exportClassMasterSpreadsheetCsv(params) {
	const { classLabel, term, subjectNames, rows } = params;
	const header = [
		"#",
		"Admission No",
		"Student Full Name",
		"Class",
		"Term",
		...subjectNames,
		"Total Marks",
		"Average %",
		"Overall Grade",
		"Best 6 Points",
		"Division"
	];
	const dataRows = rows.map((row, idx) => {
		const subjectCells = subjectNames.map((subName) => {
			const cell = row.subjectScores[subName.toUpperCase()];
			if (!cell) return "";
			if (cell.did_not_sit) return "DNS";
			return cell.score !== null && cell.score !== void 0 ? cell.score : "";
		});
		const isPending = row.division === "Pending";
		return [
			idx + 1,
			row.admission_no,
			row.student_name,
			classLabel,
			term,
			...subjectCells,
			isPending ? "" : row.totalMarks,
			isPending ? "" : row.average,
			row.overallGrade === "—" ? "" : row.overallGrade,
			isPending ? "" : row.best6Points,
			row.division
		];
	});
	const filename = `Results_Class_Master_${safeFileSlug(classLabel)}_${safeFileSlug(term)}.csv`;
	triggerCsvDownload(filename, [header, ...dataRows]);
	return {
		filename,
		rowCount: dataRows.length
	};
}
function exportDetailedEnteredResultsCsv(params) {
	const { classId, term, classes, students, assessmentCols } = params;
	const targetStudents = classId === "all" ? students : students.filter((s) => s.class_id === classId);
	const allScores = classId === "all" ? dbStore.getSubjectScores(term) : dbStore.getSubjectScores(term, classId);
	const studentMap = /* @__PURE__ */ new Map();
	targetStudents.forEach((st) => studentMap.set(st.student_id, st));
	const classLabel = classId === "all" ? "All_Classes" : (() => {
		const cls = classes.find((c) => c.class_id === classId);
		return cls ? `${cls.class_name} ${cls.section}`.trim() : `Class_${classId}`;
	})();
	const header = [
		"#",
		"Admission No",
		"Student Full Name",
		"Class",
		"Term",
		"Subject",
		"Status",
		...assessmentCols.map((c) => `${c.label} (${c.max_marks})`),
		"Final Marks (100)",
		"Grade",
		"Standard",
		"Teacher Comment"
	];
	const hasEnteredData = (rec) => {
		if (rec.did_not_sit) return true;
		if (Object.values(rec.assessment_dns || {}).some(Boolean)) return true;
		if (assessmentCols.some((c) => !rec.assessment_dns?.[c.id] && rec.assessment_scores?.[c.id] !== null && rec.assessment_scores?.[c.id] !== void 0)) return true;
		return rec.final_score !== null && rec.final_score !== void 0;
	};
	const dataRows = allScores.filter((rec) => studentMap.has(rec.student_id) && hasEnteredData(rec)).sort((a, b) => {
		const stuA = studentMap.get(a.student_id);
		const stuB = studentMap.get(b.student_id);
		const clsCmp = `${stuA?.class_name || ""}`.localeCompare(`${stuB?.class_name || ""}`);
		if (clsCmp !== 0) return clsCmp;
		const admCmp = `${stuA?.admission_no || ""}`.localeCompare(`${stuB?.admission_no || ""}`);
		if (admCmp !== 0) return admCmp;
		return a.subject_name.localeCompare(b.subject_name);
	}).map((rec, idx) => {
		const stu = studentMap.get(rec.student_id);
		const clsObj = classes.find((c) => c.class_id === stu.class_id);
		const stuClass = clsObj ? `${clsObj.class_name} ${clsObj.section}`.trim() : `${stu.class_name || ""} ${stu.section || ""}`.trim();
		const assessmentDns = rec.assessment_dns || {};
		const eotDns = rec.did_not_sit || isEndOfTermDns(assessmentCols, assessmentDns);
		const colCells = assessmentCols.map((col) => {
			if (rec.did_not_sit || assessmentDns[col.id]) return "DNS";
			const val = rec.assessment_scores?.[col.id];
			return val !== null && val !== void 0 ? val : "";
		});
		const hasAnyColNumeric = !rec.did_not_sit && (assessmentCols.some((c) => !assessmentDns[c.id] && rec.assessment_scores?.[c.id] !== null && rec.assessment_scores?.[c.id] !== void 0) || !eotDns && rec.assessment_scores?.end_of_term_150 !== null && rec.assessment_scores?.end_of_term_150 !== void 0 || !Object.values(assessmentDns).some(Boolean) && rec.final_score !== void 0 && rec.final_score !== null);
		const finalScore = rec.did_not_sit ? "DNS" : hasAnyColNumeric && rec.final_score !== null && rec.final_score !== void 0 ? rec.final_score : "";
		const gradeInfo = rec.did_not_sit ? {
			grade: "DNS",
			standard: "DID NOT SIT"
		} : typeof finalScore === "number" ? dbStore.convertScoreToGrade(finalScore) : {
			grade: rec.grade || "",
			standard: rec.standard || "PENDING"
		};
		return [
			idx + 1,
			stu.admission_no,
			`${stu.first_name} ${stu.last_name}`.trim(),
			stuClass,
			term,
			rec.subject_name,
			rec.did_not_sit ? "DNS" : "Sat",
			...colCells,
			finalScore,
			gradeInfo.grade === "—" ? "" : gradeInfo.grade,
			gradeInfo.standard,
			rec.teacher_comment || ""
		];
	});
	const filename = `Results_Entered_Detailed_${safeFileSlug(classLabel)}_${safeFileSlug(term)}.csv`;
	if (dataRows.length === 0) return {
		filename,
		rowCount: 0
	};
	triggerCsvDownload(filename, [header, ...dataRows]);
	return {
		filename,
		rowCount: dataRows.length
	};
}
function exportSingleSubjectResultsCsv(params) {
	const { classLabel, subjectName, term, assessmentCols, rows } = params;
	const header = [
		"#",
		"Admission No",
		"Student Full Name",
		"Class",
		"Subject",
		"Term",
		"Status",
		...assessmentCols.map((c) => `${c.label} (${c.max_marks})`),
		"Final Marks (100)",
		"Grade",
		"Standard",
		"Teacher Comment"
	];
	const dataRows = rows.map((row, idx) => {
		const colCells = assessmentCols.map((col) => {
			if (row.did_not_sit || row.assessment_dns[col.id]) return "DNS";
			const val = row.assessment_scores[col.id];
			return val !== null && val !== void 0 ? val : "";
		});
		return [
			idx + 1,
			row.admission_no,
			row.student_name,
			classLabel,
			subjectName,
			term,
			row.did_not_sit ? "DNS" : "Sat",
			...colCells,
			row.did_not_sit ? "DNS" : row.final_score !== null && row.final_score !== void 0 ? row.final_score : "",
			row.grade === "—" ? "" : row.grade,
			row.standard,
			row.teacher_comment || ""
		];
	});
	const filename = `Results_${safeFileSlug(subjectName)}_${safeFileSlug(classLabel)}_${safeFileSlug(term)}.csv`;
	triggerCsvDownload(filename, [header, ...dataRows]);
	return {
		filename,
		rowCount: dataRows.length
	};
}
function exportMultiSubjectLearnerResultsCsv(params) {
	const { studentName, admissionNo, classLabel, term, assessmentCols, rows } = params;
	const header = [
		"#",
		"Admission No",
		"Student Full Name",
		"Class",
		"Term",
		"Subject",
		"Type",
		"Status",
		...assessmentCols.map((c) => `${c.label} (${c.max_marks})`),
		"Final Marks (100)",
		"Grade",
		"Standard",
		"Subject Remarks"
	];
	const dataRows = rows.map((row, idx) => {
		const colCells = assessmentCols.map((col) => {
			if (row.did_not_sit || row.assessment_dns[col.id]) return "DNS";
			const val = row.assessment_scores[col.id];
			return val !== null && val !== void 0 ? val : "";
		});
		return [
			idx + 1,
			admissionNo,
			studentName,
			classLabel,
			term,
			row.subject_name,
			row.is_elective ? "Elective" : "Core",
			row.did_not_sit ? "DNS" : "Sat",
			...colCells,
			row.did_not_sit ? "DNS" : row.final_score !== null && row.final_score !== void 0 ? row.final_score : "",
			row.grade === "—" ? "" : row.grade,
			row.standard,
			row.teacher_comment || ""
		];
	});
	const filename = `Results_Learner_${safeFileSlug(studentName)}_${safeFileSlug(term)}.csv`;
	triggerCsvDownload(filename, [header, ...dataRows]);
	return {
		filename,
		rowCount: dataRows.length
	};
}
function exportCbtExamResultsCsv(params) {
	const { exam, submissions } = params;
	const header = [
		"#",
		"Admission No",
		"Candidate Name",
		"Class",
		"Exam Title",
		"Subject",
		"Term",
		"Submitted At",
		"Score",
		"Total Marks",
		"Percentage %",
		"Result Status",
		"Marking Status",
		"Redo Status"
	];
	const dataRows = submissions.map((sub, idx) => {
		const passed = Number(sub.percentage) >= Number(exam.passing_percentage || 50);
		return [
			idx + 1,
			sub.admission_no,
			sub.student_name,
			sub.class_name || exam.class_name || "",
			exam.title,
			exam.subject,
			exam.term || "",
			sub.submitted_at,
			sub.total_score,
			exam.total_marks,
			sub.percentage,
			passed ? "PASS" : "NEEDS IMPROVEMENT",
			sub.status === "marked" ? "Marked" : "Awaiting Grading",
			sub.redo_request_status && sub.redo_request_status !== "none" ? sub.redo_request_status : ""
		];
	});
	const filename = `CBT_Results_${safeFileSlug(exam.title)}_${safeFileSlug(exam.class_name || "Class")}.csv`;
	triggerCsvDownload(filename, [header, ...dataRows]);
	return {
		filename,
		rowCount: dataRows.length
	};
}
//#endregion
//#region src/services/pupilsCsv.ts
var CANONICAL_PUPILS_CSV_HEADERS = [
	"Admission No",
	"First Name",
	"Last Name",
	"Gender",
	"Date of Birth",
	"Section",
	"Class",
	"Guardian Name",
	"Email",
	"Phone / Address"
];
function detectDelimiter(lines) {
	const sample = lines[0] || "";
	if (sample.includes("	")) return "	";
	if (sample.includes(";") && !sample.includes(",")) return ";";
	return ",";
}
/**
* Quote-aware RFC-4180 delimited row parser supporting comma, tab, or semicolon.
*/
function parseDelimitedLine(line, delimiter = ",") {
	const result = [];
	let current = "";
	let inQuotes = false;
	for (let i = 0; i < line.length; i++) {
		const ch = line[i];
		if (ch === "\"") {
			if (inQuotes && line[i + 1] === "\"") {
				current += "\"";
				i++;
			} else inQuotes = !inQuotes;
		} else if (ch === delimiter && !inQuotes) {
			result.push(current.trim());
			current = "";
		} else current += ch;
	}
	result.push(current.trim());
	return result.map((cell) => {
		const cleaned = cell.trim();
		if (/^'[=+\-@\t\r]/.test(cleaned)) return cleaned.slice(1);
		return cleaned;
	});
}
function normalizeCsvHeader(raw) {
	return String(raw || "").replace(/^\uFEFF/, "").toUpperCase().replace(/\(.*?\)/g, "").replace(/[^A-Z0-9]+/g, " ").trim();
}
function formatClassLabelForCsv(cls) {
	if (!cls) return "";
	return cls.section ? `${cls.class_name} (${cls.section})` : cls.class_name;
}
function normalizeClassToken(raw) {
	return String(raw || "").toUpperCase().replace(/[()\[\]·\-_]+/g, " ").replace(/\s+/g, " ").trim();
}
function doesRowClassMatchTarget(rawClassCell, targetClass) {
	if (!rawClassCell.trim() || !targetClass) return true;
	const normRow = normalizeClassToken(rawClassCell);
	const fullWithParen = normalizeClassToken(`${targetClass.class_name} (${targetClass.section || ""})`);
	const fullPlain = normalizeClassToken(`${targetClass.class_name} ${targetClass.section || ""}`);
	const nameOnly = normalizeClassToken(targetClass.class_name);
	return normRow === fullWithParen || normRow === fullPlain || normRow === nameOnly;
}
function buildCanonicalPupilsCsvRows(params) {
	const { students, classes, users = [] } = params;
	const classMap = /* @__PURE__ */ new Map();
	classes.forEach((c) => classMap.set(c.class_id, c));
	const userMap = /* @__PURE__ */ new Map();
	users.forEach((u) => userMap.set(u.id, u));
	const rows = [...students].sort((a, b) => {
		const clsA = a.class_id ? formatClassLabelForCsv(classMap.get(a.class_id)) : a.class_name || "";
		const clsB = b.class_id ? formatClassLabelForCsv(classMap.get(b.class_id)) : b.class_name || "";
		const cmp = clsA.localeCompare(clsB);
		if (cmp !== 0) return cmp;
		return `${a.last_name || ""} ${a.first_name || ""}`.localeCompare(`${b.last_name || ""} ${b.first_name || ""}`);
	}).map((s) => {
		const cls = s.class_id ? classMap.get(s.class_id) : void 0;
		const division = cls ? dbStore.getClassDivision(cls) : dbStore.getClassDivision(s.class_id);
		const classLabel = cls ? formatClassLabelForCsv(cls) : [s.class_name, s.section ? `(${s.section})` : ""].filter(Boolean).join(" ");
		const email = s.email || userMap.get(s.user_id)?.email || "";
		return [
			s.admission_no || "",
			s.first_name || "",
			s.last_name || "",
			s.gender || "Male",
			s.dob || "",
			division,
			classLabel,
			s.parent_name || "",
			email,
			s.address || ""
		];
	});
	return [[...CANONICAL_PUPILS_CSV_HEADERS], ...rows];
}
function exportPupilsCsv(params) {
	const rows = buildCanonicalPupilsCsvRows(params);
	const filename = `Pupils_Directory_${safeFileSlug(params.classLabel)}.csv`;
	triggerCsvDownload(filename, rows);
	return {
		filename,
		rowCount: Math.max(0, rows.length - 1)
	};
}
function generateCanonicalPupilsCsvTemplate(targetClass) {
	const sectionLabel = targetClass ? dbStore.getClassDivision(targetClass) : "SECONDARY";
	const classLabel = targetClass ? formatClassLabelForCsv(targetClass) : "FORM 2 (Green)";
	return buildCsvString([
		[...CANONICAL_PUPILS_CSV_HEADERS],
		[
			"STU-2026-0201",
			"Mutale",
			"Mwamba",
			"Male",
			"2010-03-12",
			sectionLabel,
			classLabel,
			"Joseph Mwamba",
			"mutale.mwamba@student.edu",
			"+260 97 1234567 / Downtown"
		],
		[
			"STU-2026-0202",
			"Thandiwe",
			"Tembo",
			"Female",
			"2010-07-24",
			sectionLabel,
			classLabel,
			"Tembo Grace",
			"thandiwe.tembo@student.edu",
			"+260 96 2345678 / North Wing"
		],
		[
			"STU-2026-0203",
			"Mulenga",
			"Phiri",
			"Male",
			"2009-11-05",
			sectionLabel,
			classLabel,
			"Phiri Kenneth",
			"mulenga.phiri@student.edu",
			"+260 95 3456789 / West Campus"
		]
	]);
}
function parsePupilsCsvImport(params) {
	const { rawText, targetClassId, classes, strictClassIsolation = true } = params;
	const lines = rawText.replace(/^\uFEFF/, "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
	if (lines.length === 0) return [];
	const delimiter = detectDelimiter(lines);
	const targetClassObj = classes.find((c) => c.class_id === targetClassId) || classes[0];
	const targetClassLabel = formatClassLabelForCsv(targetClassObj) || `Class #${targetClassId}`;
	const targetSectionLabel = targetClassObj ? dbStore.getClassDivision(targetClassObj) : "";
	const firstParts = parseDelimitedLine(lines[0], delimiter);
	const normHeaders = firstParts.map(normalizeCsvHeader);
	const hasHeader = normHeaders.some((h) => h.includes("FIRST NAME") || h.includes("ADMISSION") || h === "GENDER" || h.includes("STUDENT") || h.includes("PUPIL") || h === "CLASS" || h === "LAST NAME");
	const dataLines = hasHeader ? lines.slice(1) : lines;
	let admIdx = -1;
	let firstIdx = -1;
	let lastIdx = -1;
	let fullNameIdx = -1;
	let genderIdx = -1;
	let dobIdx = -1;
	let sectionIdx = -1;
	let classIdx = -1;
	let guardianIdx = -1;
	let emailIdx = -1;
	let addressIdx = -1;
	if (hasHeader) normHeaders.forEach((h, i) => {
		if (admIdx === -1 && (h.includes("ADMISSION") || h === "ADM NO" || h === "ADM")) admIdx = i;
		else if (firstIdx === -1 && (h === "FIRST NAME" || h === "FIRST")) firstIdx = i;
		else if (lastIdx === -1 && (h === "LAST NAME" || h === "SURNAME" || h === "LAST")) lastIdx = i;
		else if (fullNameIdx === -1 && (h === "STUDENT FULL NAME" || h === "PUPIL FULL NAME" || h === "STUDENT NAME" || h === "PUPIL NAME" || h === "FULL NAME" || h === "NAME")) fullNameIdx = i;
		else if (genderIdx === -1 && (h === "GENDER" || h === "SEX")) genderIdx = i;
		else if (dobIdx === -1 && (h.includes("BIRTH") || h === "DOB")) dobIdx = i;
		else if (sectionIdx === -1 && (h === "SECTION" || h === "DIVISION")) sectionIdx = i;
		else if (classIdx === -1 && (h === "CLASS" || h === "GRADE")) classIdx = i;
		else if (guardianIdx === -1 && (h.includes("GUARDIAN") || h.includes("PARENT"))) guardianIdx = i;
		else if (emailIdx === -1 && h.includes("EMAIL")) emailIdx = i;
		else if (addressIdx === -1 && (h.includes("ADDRESS") || h.includes("PHONE"))) addressIdx = i;
	});
	return dataLines.map((line, idx) => {
		const hasDelimiter = line.includes(",") || line.includes("	") || line.includes(";");
		const parts = hasDelimiter ? parseDelimitedLine(line, delimiter) : [line];
		let firstName = "";
		let lastName = "";
		let genderRaw = "";
		let admGiven = "";
		let dob = "";
		let rowSection = targetSectionLabel;
		let rowClassRaw = "";
		let guardian = "";
		let email = "";
		let address = "";
		if (hasHeader && (firstIdx !== -1 || fullNameIdx !== -1 || admIdx !== -1)) {
			admGiven = admIdx !== -1 ? parts[admIdx] || "" : "";
			firstName = firstIdx !== -1 ? parts[firstIdx] || "" : "";
			lastName = lastIdx !== -1 ? parts[lastIdx] || "" : "";
			if (!firstName && fullNameIdx !== -1 && parts[fullNameIdx]) {
				const split = parts[fullNameIdx].trim().split(/\s+/);
				firstName = split[0] || "";
				lastName = split.slice(1).join(" ");
			}
			genderRaw = genderIdx !== -1 ? parts[genderIdx] || "" : "";
			dob = dobIdx !== -1 ? parts[dobIdx] || "" : "";
			rowSection = sectionIdx !== -1 && parts[sectionIdx] ? parts[sectionIdx] : targetSectionLabel;
			rowClassRaw = classIdx !== -1 ? parts[classIdx] || "" : "";
			guardian = guardianIdx !== -1 ? parts[guardianIdx] || "" : "";
			email = emailIdx !== -1 ? parts[emailIdx] || "" : "";
			address = addressIdx !== -1 ? parts[addressIdx] || "" : "";
		} else if (!hasDelimiter) {
			const split = line.trim().split(/\s+/);
			firstName = split[0] || "";
			lastName = split.slice(1).join(" ") || "Pupil";
		} else if (normHeaders.length >= 10 || firstParts.length >= 10) {
			admGiven = parts[0] || "";
			firstName = parts[1] || "";
			lastName = parts[2] || "";
			genderRaw = parts[3] || "";
			dob = parts[4] || "";
			rowSection = parts[5] || targetSectionLabel;
			rowClassRaw = parts[6] || "";
			guardian = parts[7] || "";
			email = parts[8] || "";
			address = parts[9] || "";
		} else {
			firstName = parts[0] || "";
			lastName = parts[1] || "";
			genderRaw = parts[2] || "";
			admGiven = parts[3] || "";
			dob = parts[4] || "";
			guardian = parts[5] || "";
			address = parts[6] || "";
		}
		if (!lastName && firstName.includes(" ")) {
			const split = firstName.trim().split(/\s+/);
			firstName = split[0] || "";
			lastName = split.slice(1).join(" ");
		}
		if (!lastName) lastName = "Pupil";
		const gLower = genderRaw.trim().toLowerCase();
		const gender = gLower.startsWith("f") ? "Female" : gLower.startsWith("m") ? "Male" : idx % 2 === 0 ? "Male" : "Female";
		const generatedAdm = admGiven.trim() || dbStore.generateAdmissionNumber(void 0, idx, targetClassObj?.campus_id);
		const cleanDob = dob.trim() || "2010-06-15";
		const cleanEmail = email.trim() || `${firstName.toLowerCase().replace(/[^a-z0-9]/g, "") || "pupil"}.${lastName.toLowerCase().replace(/[^a-z0-9]/g, "") || "student"}@student.edu`;
		const classMatchesTarget = doesRowClassMatchTarget(rowClassRaw, targetClassObj);
		const normalizeSectionToken = (val) => {
			const upper = val.trim().toUpperCase();
			if (upper.includes("ECE") || upper.includes("EARLY") || upper.includes("PRE")) return "ECE";
			if (upper.includes("PRIM")) return "PRIMARY";
			if (upper.includes("SEC") || upper.includes("HIGH") || upper.includes("FORM")) return "SECONDARY";
			return upper;
		};
		const explicitSection = sectionIdx !== -1 ? (parts[sectionIdx] || "").trim() : "";
		const sectionMatchesTarget = !explicitSection || !targetSectionLabel || normalizeSectionToken(explicitSection) === normalizeSectionToken(targetSectionLabel);
		let isValid = Boolean(firstName.trim());
		let message = isValid ? "Ready to enroll" : "Missing pupil name";
		if (isValid && strictClassIsolation && explicitSection && !sectionMatchesTarget) {
			isValid = false;
			message = `Section mismatch ("${explicitSection}" vs ${targetSectionLabel}) — blocked to keep sections partitioned`;
		} else if (isValid && strictClassIsolation && rowClassRaw.trim() && !classMatchesTarget) {
			isValid = false;
			message = `Class mismatch ("${rowClassRaw}" vs ${targetClassLabel}) — blocked to avoid mixing classes`;
		}
		return {
			first_name: firstName.trim(),
			last_name: lastName.trim(),
			admission_no: generatedAdm,
			gender,
			dob: cleanDob,
			class_id: targetClassObj?.class_id || targetClassId,
			class_name: targetClassLabel,
			section_name: rowSection,
			parent_name: guardian.trim() || void 0,
			email: cleanEmail,
			address: address.trim() || void 0,
			isValid,
			message
		};
	});
}
//#endregion
//#region src/utils/markInputNavigation.ts
/**
* Moves focus to the next (or previous with Shift+Enter) mark entry box
* inside the active marks grid/table when the user presses Enter.
*/
function handleMarkInputEnter(e, kind = "score") {
	if (e.key !== "Enter") return;
	e.preventDefault();
	const current = e.currentTarget;
	const grid = current.closest("[data-marks-grid=\"true\"]") || current.closest("table") || current.closest("form");
	if (!grid) return;
	const inputs = Array.from(grid.querySelectorAll(`input[data-mark-entry="${kind}"]:not(:disabled):not([readonly])`)).filter((el) => el.offsetParent !== null);
	const idx = inputs.indexOf(current);
	if (idx === -1) return;
	const next = inputs[idx + (e.shiftKey ? -1 : 1)];
	if (next) {
		next.focus();
		next.select();
		next.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	}
}
//#endregion
//#region src/components/modals/BulkUploadHubModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var QUICK_TEST_PRESETS = [
	{
		label: "TEST 1",
		max_marks: 20,
		category: "ca"
	},
	{
		label: "TEST 2",
		max_marks: 20,
		category: "ca"
	},
	{
		label: "MIDTERM",
		max_marks: 30,
		category: "ca"
	},
	{
		label: "END OF TERM",
		max_marks: 100,
		category: "end_of_term"
	}
];
var normalizeHeaderToken = normalizeCsvHeader;
var isDnsToken = (raw) => {
	const clean = String(raw || "").trim().toUpperCase();
	return clean === "DNS" || clean === "ABSENT" || clean === "DID NOT SIT" || clean === "ABS";
};
var BulkUploadHubModal = ({ initialTab = "marks", defaultClassId, defaultSubject, defaultExamId, defaultTerm, defaultAssessmentColId, onClose, onSuccess }) => {
	const { currentRole, teacherProfile } = useAuth();
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab);
	const [classes] = (0, import_react.useState)(() => {
		if (currentRole === "teacher") return teacherProfile ? dbStore.getTeacherClasses(teacherProfile.teacher_id) : [];
		return dbStore.getClasses();
	});
	const [subjects] = (0, import_react.useState)(() => dbStore.getSubjects());
	const [allStudents, setAllStudents] = (0, import_react.useState)(() => {
		if (currentRole === "teacher") return teacherProfile ? dbStore.getTeacherStudents(teacherProfile.teacher_id) : [];
		return dbStore.getStudents();
	});
	const [allExams] = (0, import_react.useState)(() => dbStore.getExams());
	const [assessmentColsRevision, setAssessmentColsRevision] = (0, import_react.useState)(0);
	const classesGroupedBySection = (0, import_react.useMemo)(() => {
		const groups = {
			ECE: [],
			PRIMARY: [],
			SECONDARY: []
		};
		classes.forEach((cls) => {
			const div = dbStore.getClassDivision(cls);
			groups[div].push(cls);
		});
		return [
			"ECE",
			"PRIMARY",
			"SECONDARY"
		].map((division) => ({
			division,
			items: groups[division]
		})).filter((g) => g.items.length > 0);
	}, [classes]);
	const availableTerms = (0, import_react.useMemo)(() => {
		const terms = dbStore.getAvailableTerms();
		if (defaultTerm && !terms.includes(defaultTerm)) return [defaultTerm, ...terms];
		return terms;
	}, [defaultTerm]);
	const initialTermValue = defaultTerm || dbStore.getCurrentTerm();
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)(() => {
		if (defaultClassId && classes.some((c) => c.class_id === defaultClassId)) return defaultClassId;
		return classes[0]?.class_id || 0;
	});
	const [selectedSubject, setSelectedSubject] = (0, import_react.useState)(defaultSubject || subjects[0]?.name || "MATHEMATICS");
	const selectedClassDivision = (0, import_react.useMemo)(() => {
		const cls = classes.find((c) => c.class_id === selectedClassId);
		return cls ? dbStore.getClassDivision(cls) : "ALL";
	}, [classes, selectedClassId]);
	const divisionSubjects = (0, import_react.useMemo)(() => {
		if (selectedClassDivision === "ALL") return subjects;
		const filtered = dbStore.getSubjectsForDivision(selectedClassDivision);
		return filtered.length > 0 ? filtered : subjects;
	}, [selectedClassDivision, subjects]);
	(0, import_react.useEffect)(() => {
		if (divisionSubjects.length > 0 && !divisionSubjects.some((s) => s.name.toUpperCase() === selectedSubject.toUpperCase())) setSelectedSubject(divisionSubjects[0].name);
	}, [divisionSubjects, selectedSubject]);
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)(initialTermValue);
	const [linkedExamId, setLinkedExamId] = (0, import_react.useState)(defaultExamId || "none");
	const assessmentCols = (0, import_react.useMemo)(() => dbStore.getAssessmentColumns(selectedTerm), [selectedTerm, assessmentColsRevision]);
	const [selectedAssessmentId, setSelectedAssessmentId] = (0, import_react.useState)(() => {
		if (defaultAssessmentColId) return defaultAssessmentColId;
		return dbStore.getAssessmentColumns(initialTermValue)[0]?.id || "__all_tests__";
	});
	const [showCustomTestForm, setShowCustomTestForm] = (0, import_react.useState)(false);
	const [customTestLabel, setCustomTestLabel] = (0, import_react.useState)("");
	const [customTestMaxMarks, setCustomTestMaxMarks] = (0, import_react.useState)("30");
	const [customTestCategory, setCustomTestCategory] = (0, import_react.useState)("ca");
	(0, import_react.useEffect)(() => {
		if (selectedAssessmentId === "__all_tests__") return;
		if (assessmentCols.length === 0) {
			setSelectedAssessmentId("__all_tests__");
			return;
		}
		if (!assessmentCols.some((c) => c.id === selectedAssessmentId)) setSelectedAssessmentId(assessmentCols[0].id);
	}, [assessmentCols, selectedAssessmentId]);
	const targetAssessmentCol = (0, import_react.useMemo)(() => selectedAssessmentId === "__all_tests__" ? null : assessmentCols.find((c) => c.id === selectedAssessmentId) || null, [assessmentCols, selectedAssessmentId]);
	const isAllTestsMatrix = selectedAssessmentId === "__all_tests__" || !targetAssessmentCol;
	const [rosterEntries, setRosterEntries] = (0, import_react.useState)([]);
	const [bulkMarksPasteText, setBulkMarksPasteText] = (0, import_react.useState)("");
	const [showPasteBox, setShowPasteBox] = (0, import_react.useState)(true);
	const [marksFilterSearch, setMarksFilterSearch] = (0, import_react.useState)("");
	const [multiClassId, setMultiClassId] = (0, import_react.useState)(() => {
		if (defaultClassId && classes.some((c) => c.class_id === defaultClassId)) return defaultClassId;
		return classes[0]?.class_id || 0;
	});
	const [multiTerm, setMultiTerm] = (0, import_react.useState)(initialTermValue);
	const multiAssessmentCols = (0, import_react.useMemo)(() => dbStore.getAssessmentColumns(multiTerm), [multiTerm, assessmentColsRevision]);
	const [multiAssessmentId, setMultiAssessmentId] = (0, import_react.useState)(() => {
		if (defaultAssessmentColId && defaultAssessmentColId !== "__all_tests__") return defaultAssessmentColId;
		return "__overall__";
	});
	(0, import_react.useEffect)(() => {
		if (multiAssessmentId === "__overall__") return;
		if (!multiAssessmentCols.some((c) => c.id === multiAssessmentId)) setMultiAssessmentId("__overall__");
	}, [multiAssessmentCols, multiAssessmentId]);
	const multiTargetCol = (0, import_react.useMemo)(() => multiAssessmentId === "__overall__" ? null : multiAssessmentCols.find((c) => c.id === multiAssessmentId) || null, [multiAssessmentCols, multiAssessmentId]);
	const multiMaxMarks = multiTargetCol ? multiTargetCol.max_marks : 100;
	const [multiRawText, setMultiRawText] = (0, import_react.useState)("");
	const [multiDetectedSubjects, setMultiDetectedSubjects] = (0, import_react.useState)([]);
	const [multiParsedRows, setMultiParsedRows] = (0, import_react.useState)([]);
	const [pupilsTargetClassId, setPupilsTargetClassId] = (0, import_react.useState)(defaultClassId || classes[0]?.class_id || 1);
	const [pupilsRawText, setPupilsRawText] = (0, import_react.useState)("");
	const [parsedPupils, setParsedPupils] = (0, import_react.useState)([]);
	const [selectedScheduleExamId, setSelectedScheduleExamId] = (0, import_react.useState)(defaultExamId || allExams[0]?.exam_id || 1);
	const [examMarksRawText, setExamMarksRawText] = (0, import_react.useState)("");
	const [examImportResult, setExamImportResult] = (0, import_react.useState)(null);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	const pupilsFileInputRef = (0, import_react.useRef)(null);
	const marksFileInputRef = (0, import_react.useRef)(null);
	const multiFileInputRef = (0, import_react.useRef)(null);
	const recomputeRosterEntry = (entry, cols) => {
		const criteria = dbStore.getMarksCalculationCriteria(selectedClassId);
		const isPrimary = dbStore.isPrimaryStudent(entry.student_id);
		const numericMap = {};
		cols.forEach((col) => {
			if (entry.assessment_dns[col.id]) numericMap[col.id] = null;
			else {
				const raw = entry.assessment_scores[col.id];
				const parsed = raw !== void 0 && raw.trim() !== "" ? parseFloat(raw) : NaN;
				numericMap[col.id] = Number.isFinite(parsed) ? parsed : null;
			}
		});
		const computed = computeSubjectMarksFromCriteria(numericMap, cols, criteria, {
			isPrimary,
			assessmentDns: entry.assessment_dns
		});
		const finalScore = computed.finalScore;
		const gradeInfo = finalScore !== null ? dbStore.convertScoreToGrade(finalScore) : {
			grade: "-",
			standard: "-",
			points: 0
		};
		return {
			...entry,
			ca_pct: computed.caPct,
			computed_final: finalScore,
			grade: gradeInfo.grade,
			standard: gradeInfo.standard,
			points: gradeInfo.points
		};
	};
	(0, import_react.useEffect)(() => {
		const studentsInClass = allStudents.filter((s) => s.class_id === selectedClassId);
		const existingScores = dbStore.getSubjectScores(selectedTerm, selectedClassId, selectedSubject);
		const existingMarks = dbStore.getMarks();
		dbStore.getMarksCalculationCriteria(selectedClassId);
		const entries = studentsInClass.map((student) => {
			const scoreRecord = existingScores.find((s) => s.student_id === student.student_id);
			const generalMark = existingMarks.find((m) => m.student_id === student.student_id && m.subject.toUpperCase() === selectedSubject.toUpperCase() && m.term === selectedTerm);
			const wholeDidNotSit = scoreRecord ? scoreRecord.did_not_sit : false;
			const scoresByCol = {};
			const dnsByCol = {};
			const isPrimary = dbStore.isPrimaryStudent(student.student_id);
			assessmentCols.forEach((col) => {
				const colDns = wholeDidNotSit || Boolean(scoreRecord?.assessment_dns?.[col.id]);
				dnsByCol[col.id] = colDns;
				if (colDns) {
					scoresByCol[col.id] = "";
					return;
				}
				const stored = scoreRecord?.assessment_scores?.[col.id];
				if (stored !== void 0 && stored !== null && Number.isFinite(Number(stored))) {
					scoresByCol[col.id] = String(stored);
					return;
				}
				if (isEndOfTermColumn(col) && scoreRecord?.assessment_scores) {
					if (col.max_marks === 150 && isPrimary && scoreRecord.assessment_scores.end_of_term_150 !== void 0 && scoreRecord.assessment_scores.end_of_term_150 !== null) {
						scoresByCol[col.id] = String(scoreRecord.assessment_scores.end_of_term_150);
						return;
					}
					if (scoreRecord.assessment_scores.end_of_term !== void 0 && scoreRecord.assessment_scores.end_of_term !== null) {
						const pctVal = Number(scoreRecord.assessment_scores.end_of_term);
						const scaled = col.max_marks === 100 ? pctVal : Math.round(pctVal / 100 * col.max_marks * 10) / 10;
						scoresByCol[col.id] = String(scaled);
						return;
					}
				}
				if (isEndOfTermColumn(col) && !scoreRecord && generalMark) {
					const scaled = col.max_marks === 100 ? generalMark.score : Math.round(generalMark.score / 100 * col.max_marks * 10) / 10;
					scoresByCol[col.id] = String(scaled);
					return;
				}
				scoresByCol[col.id] = "";
			});
			const baseEntry = {
				student_id: student.student_id,
				admission_no: student.admission_no,
				full_name: `${student.first_name} ${student.last_name}`,
				assessment_scores: scoresByCol,
				assessment_dns: dnsByCol,
				ca_pct: null,
				computed_final: null,
				remarks: scoreRecord?.teacher_comment || generalMark?.teacher_comment || "",
				grade: "-",
				standard: "-",
				points: 0
			};
			const recomputed = recomputeRosterEntry(baseEntry, assessmentCols);
			if (wholeDidNotSit) return {
				...recomputed,
				computed_final: 0,
				grade: "DNS",
				standard: "DID NOT SIT",
				points: 9
			};
			if (recomputed.computed_final === null && scoreRecord && !wholeDidNotSit) {
				const g = dbStore.convertScoreToGrade(scoreRecord.final_score);
				return {
					...recomputed,
					computed_final: scoreRecord.final_score,
					grade: g.grade,
					standard: g.standard,
					points: g.points
				};
			}
			return recomputed;
		});
		setRosterEntries(entries);
	}, [
		selectedClassId,
		selectedSubject,
		selectedTerm,
		allStudents,
		assessmentCols
	]);
	const handleQuickAddTestColumn = (label, maxMarks, category, targetScope) => {
		const scopeTerm = targetScope === "single" ? selectedTerm : multiTerm;
		const existing = dbStore.getAssessmentColumns(scopeTerm).find((c) => c.label.trim().toUpperCase() === label.trim().toUpperCase());
		const col = existing || dbStore.addAssessmentColumn({
			label: label.trim().toUpperCase(),
			max_marks: maxMarks,
			category,
			weight_pct: maxMarks
		}, scopeTerm);
		setAssessmentColsRevision((v) => v + 1);
		if (targetScope === "single") setSelectedAssessmentId(col.id);
		else {
			setMultiAssessmentId(col.id);
			if (multiRawText) parseMultiSubjectText(multiRawText, multiClassId, col.max_marks);
		}
		setStatusMessage({
			type: "success",
			text: existing ? `Switched to ${col.label} (Max ${col.max_marks}) for ${scopeTerm}.` : `Added test column "${col.label}" (Max ${col.max_marks}) to ${scopeTerm} and selected it for bulk upload.`
		});
	};
	const handleCreateCustomTest = (e) => {
		e.preventDefault();
		const cleanLabel = customTestLabel.trim().toUpperCase();
		const maxVal = Math.max(1, Number(customTestMaxMarks) || 20);
		if (!cleanLabel) return;
		handleQuickAddTestColumn(cleanLabel, maxVal, customTestCategory, "single");
		setCustomTestLabel("");
		setShowCustomTestForm(false);
	};
	const handleColScoreChange = (studentId, colId, value) => {
		const col = assessmentCols.find((c) => c.id === colId);
		const maxMarks = col ? col.max_marks : 100;
		setRosterEntries((prev) => prev.map((item) => {
			if (item.student_id !== studentId) return item;
			const trimmed = value.trim();
			let nextVal = value;
			const nextDns = { ...item.assessment_dns };
			if (trimmed === "") nextVal = "";
			else {
				const num = parseFloat(trimmed);
				if (!isNaN(num)) {
					const clamped = Math.max(0, Math.min(maxMarks, Math.round(num * 10) / 10));
					nextVal = String(clamped);
					delete nextDns[colId];
				}
			}
			return recomputeRosterEntry({
				...item,
				assessment_scores: {
					...item.assessment_scores,
					[colId]: nextVal
				},
				assessment_dns: nextDns
			}, assessmentCols);
		}));
	};
	const handleToggleColDns = (studentId, colId) => {
		setRosterEntries((prev) => prev.map((item) => {
			if (item.student_id !== studentId) return item;
			const nextColDns = !item.assessment_dns[colId];
			const nextDns = {
				...item.assessment_dns,
				[colId]: nextColDns
			};
			const nextScores = { ...item.assessment_scores };
			if (nextColDns) nextScores[colId] = "";
			return recomputeRosterEntry({
				...item,
				assessment_scores: nextScores,
				assessment_dns: nextDns
			}, assessmentCols);
		}));
	};
	const handleRemarkChange = (studentId, remark) => {
		setRosterEntries((prev) => prev.map((item) => item.student_id === studentId ? {
			...item,
			remarks: remark
		} : item));
	};
	const handleApplyPastedMarks = () => {
		if (!bulkMarksPasteText.trim()) return;
		const lines = bulkMarksPasteText.replace(/^\uFEFF/, "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
		if (lines.length === 0) return;
		const targetClassObj = classes.find((c) => c.class_id === selectedClassId);
		const delimiter = detectDelimiter(lines);
		const firstParts = parseDelimitedLine(lines[0], delimiter);
		const normHeaders = firstParts.map(normalizeHeaderToken);
		const isMetadataHeader = (normH) => normH === "" || normH === "NO" || normH.includes("ADMISSION") || normH === "ADM NO" || normH === "ADM" || normH === "STUDENT FULL NAME" || normH === "PUPIL FULL NAME" || normH === "STUDENT NAME" || normH === "PUPIL NAME" || normH === "FULL NAME" || normH === "NAME" || normH === "CLASS" || normH === "SECTION" || normH === "SUBJECT" || normH === "TERM" || normH === "STATUS" || normH === "FINAL MARKS" || normH === "FINAL SCORE" || normH === "GRADE" || normH === "STANDARD" || normH === "POINTS";
		const hasCanonicalOrMarksHeader = normHeaders.some((normH) => normH.includes("ADMISSION") || normH === "ADM NO" || normH.includes("STUDENT") || normH.includes("PUPIL") || normH === "CLASS" || normH === "STATUS" || normH.includes("REMARK") || normH.includes("COMMENT") || normH.includes("MARK") || normH.includes("SCORE") || assessmentCols.some((c) => {
			const normC = normalizeHeaderToken(c.label);
			return normH === normC || normH.includes(normC) || normC.includes(normH);
		}));
		const resolveCommonColumns = () => {
			let admIdx = -1;
			let nameIdx = -1;
			let classIdx = -1;
			let statusIdx = -1;
			let remarksIdx = -1;
			if (hasCanonicalOrMarksHeader) normHeaders.forEach((normH, idx) => {
				if (admIdx === -1 && (normH.includes("ADMISSION") || normH === "ADM NO" || normH === "ADM")) admIdx = idx;
				else if (nameIdx === -1 && (normH === "STUDENT FULL NAME" || normH === "PUPIL FULL NAME" || normH === "STUDENT NAME" || normH === "PUPIL NAME" || normH === "FULL NAME" || normH === "NAME")) nameIdx = idx;
				else if (classIdx === -1 && (normH === "CLASS" || normH === "GRADE")) classIdx = idx;
				else if (statusIdx === -1 && normH === "STATUS") statusIdx = idx;
				else if (remarksIdx === -1 && (normH.includes("REMARK") || normH.includes("COMMENT") || normH.includes("FEEDBACK"))) remarksIdx = idx;
			});
			if (admIdx === -1) admIdx = firstParts[0] === "#" || normHeaders[0] === "NO" ? 1 : 0;
			return {
				admIdx,
				nameIdx,
				classIdx,
				statusIdx,
				remarksIdx
			};
		};
		if (isAllTestsMatrix) {
			if (assessmentCols.length === 0) {
				setStatusMessage({
					type: "error",
					text: "No test columns configured for this term yet. Add a test (e.g. TEST 1) first."
				});
				return;
			}
			const { admIdx, nameIdx, classIdx, statusIdx, remarksIdx } = resolveCommonColumns();
			const colMapping = [];
			if (hasCanonicalOrMarksHeader) firstParts.forEach((headerCell, cIdx) => {
				if (cIdx === admIdx || cIdx === nameIdx || cIdx === classIdx || cIdx === statusIdx) return;
				const normH = normalizeHeaderToken(headerCell);
				if (!normH && cIdx !== remarksIdx) return;
				if (cIdx === remarksIdx || normH.includes("REMARK") || normH.includes("COMMENT") || normH.includes("FEEDBACK")) {
					colMapping.push({
						idx: cIdx,
						kind: "remarks"
					});
					return;
				}
				if (isMetadataHeader(normH)) return;
				const matchedCol = assessmentCols.find((c) => normalizeHeaderToken(c.label) === normH) || assessmentCols.find((c) => {
					const normC = normalizeHeaderToken(c.label);
					return normH.includes(normC) || normC.includes(normH);
				});
				if (matchedCol) colMapping.push({
					idx: cIdx,
					kind: "col",
					col: matchedCol
				});
			});
			if (colMapping.length === 0) {
				const startIdx = admIdx + 1;
				assessmentCols.forEach((col, i) => {
					colMapping.push({
						idx: startIdx + i,
						kind: "col",
						col
					});
				});
			}
			const dataLines = hasCanonicalOrMarksHeader ? lines.slice(1) : lines;
			let matchedRowsCount = 0;
			let cellsApplied = 0;
			let blockedCrossClass = 0;
			const updatedRoster = [...rosterEntries];
			dataLines.forEach((line) => {
				const parts = parseDelimitedLine(line, line.includes("	") ? "	" : line.includes(";") && !line.includes(",") ? ";" : delimiter);
				if (parts.length === 0) return;
				if (classIdx !== -1 && parts[classIdx]?.trim() && !doesRowClassMatchTarget(parts[classIdx], targetClassObj)) {
					blockedCrossClass++;
					return;
				}
				const admIdent = (parts[admIdx] || "").trim().toLowerCase();
				const nameIdent = nameIdx !== -1 ? (parts[nameIdx] || "").trim().toLowerCase() : "";
				if (!admIdent && !nameIdent) return;
				const matchIndex = updatedRoster.findIndex((entry) => admIdent && (entry.admission_no.toLowerCase() === admIdent || entry.student_id.toString() === admIdent) || !admIdent && nameIdent && entry.full_name.toLowerCase().includes(nameIdent) || admIdent && entry.full_name.toLowerCase() === admIdent);
				if (matchIndex === -1) return;
				const nextScores = { ...updatedRoster[matchIndex].assessment_scores };
				const nextDns = { ...updatedRoster[matchIndex].assessment_dns };
				let nextRemark = updatedRoster[matchIndex].remarks;
				let rowTouched = false;
				const rowWholeDns = statusIdx !== -1 && isDnsToken(parts[statusIdx] || "");
				colMapping.forEach((m) => {
					const cellRaw = parts[m.idx];
					if (m.kind === "remarks") {
						if (cellRaw !== void 0 && cellRaw !== "") {
							nextRemark = cellRaw;
							rowTouched = true;
						}
						return;
					}
					if (m.col) {
						if (cellRaw === void 0 || cellRaw === "") {
							if (rowWholeDns) {
								nextDns[m.col.id] = true;
								nextScores[m.col.id] = "";
								rowTouched = true;
								cellsApplied++;
							}
							return;
						}
						if (isDnsToken(cellRaw)) {
							nextDns[m.col.id] = true;
							nextScores[m.col.id] = "";
							rowTouched = true;
							cellsApplied++;
						} else {
							const num = parseFloat(cellRaw);
							if (!isNaN(num)) {
								const clamped = Math.max(0, Math.min(m.col.max_marks, Math.round(num * 10) / 10));
								nextScores[m.col.id] = String(clamped);
								delete nextDns[m.col.id];
								rowTouched = true;
								cellsApplied++;
							}
						}
					}
				});
				if (rowTouched) {
					updatedRoster[matchIndex] = recomputeRosterEntry({
						...updatedRoster[matchIndex],
						assessment_scores: nextScores,
						assessment_dns: nextDns,
						remarks: nextRemark
					}, assessmentCols);
					matchedRowsCount++;
				}
			});
			setRosterEntries(updatedRoster);
			if (matchedRowsCount > 0) setStatusMessage({
				type: "success",
				text: `Applied ${cellsApplied} test scores/DNS flags across ${matchedRowsCount} pupils in ${targetClassObj?.class_name || "selected class"}!${blockedCrossClass > 0 ? ` (${blockedCrossClass} cross-class rows blocked)` : ""}`
			});
			else setStatusMessage({
				type: "error",
				text: blockedCrossClass > 0 ? `Blocked ${blockedCrossClass} rows belonging to a different class. Switch Target Class Cohort or check your CSV Class column.` : "Could not match pupils or test columns. Use the downloaded template/export CSV format."
			});
			return;
		}
		const targetCol = targetAssessmentCol;
		const maxMarks = targetCol.max_marks;
		if (lines.every((line) => {
			if (line.includes(",") || line.includes("	") || line.includes(";")) return false;
			if (isDnsToken(line)) return true;
			const parsed = parseFloat(line);
			return !isNaN(parsed) && parsed >= 0 && parsed <= maxMarks;
		})) {
			setRosterEntries((prev) => prev.map((entry, idx) => {
				if (idx >= lines.length) return entry;
				const rawLine = lines[idx];
				const nextScores = { ...entry.assessment_scores };
				const nextDns = { ...entry.assessment_dns };
				if (isDnsToken(rawLine)) {
					nextDns[targetCol.id] = true;
					nextScores[targetCol.id] = "";
				} else {
					const scoreVal = Math.max(0, Math.min(maxMarks, Math.round(parseFloat(rawLine) * 10) / 10));
					nextScores[targetCol.id] = String(scoreVal);
					delete nextDns[targetCol.id];
				}
				return recomputeRosterEntry({
					...entry,
					assessment_scores: nextScores,
					assessment_dns: nextDns
				}, assessmentCols);
			}));
			setStatusMessage({
				type: "success",
				text: `Mapped ${Math.min(lines.length, rosterEntries.length)} ${targetCol.label} (0–${maxMarks}) entries sequentially down the roster!`
			});
			return;
		}
		const { admIdx, nameIdx, classIdx, statusIdx, remarksIdx } = resolveCommonColumns();
		let scoreColIdx = admIdx + 1;
		let effectiveRemarksIdx = remarksIdx;
		if (hasCanonicalOrMarksHeader) {
			const targetNorm = normalizeHeaderToken(targetCol.label);
			const exactColIdx = normHeaders.findIndex((norm, idx) => idx !== admIdx && idx !== nameIdx && idx !== classIdx && idx !== statusIdx && idx !== remarksIdx && !isMetadataHeader(norm) && (norm === targetNorm || norm.includes(targetNorm) || targetNorm.includes(norm)));
			const genericScoreIdx = normHeaders.findIndex((norm, idx) => idx !== admIdx && idx !== nameIdx && idx !== classIdx && idx !== statusIdx && idx !== remarksIdx && !isMetadataHeader(norm) && (norm.includes("MARK") || norm.includes("SCORE") || norm.includes("TEST") || norm.includes("MID") || norm.includes("END")));
			if (exactColIdx !== -1) scoreColIdx = exactColIdx;
			else if (genericScoreIdx !== -1) scoreColIdx = genericScoreIdx;
			else if (nameIdx !== -1 && scoreColIdx === nameIdx) scoreColIdx = nameIdx + 1;
			if (effectiveRemarksIdx === -1) effectiveRemarksIdx = scoreColIdx + 1;
		} else if (firstParts.length >= 3 && !/^-?\d+(\.\d+)?$/.test(firstParts[1]) && !isDnsToken(firstParts[1])) {
			scoreColIdx = 2;
			effectiveRemarksIdx = 3;
		} else effectiveRemarksIdx = scoreColIdx + 1;
		let matchedCount = 0;
		let blockedCrossClass = 0;
		const errors = [];
		const updatedRoster = [...rosterEntries];
		(hasCanonicalOrMarksHeader ? lines.slice(1) : lines).forEach((line, idx) => {
			const parts = parseDelimitedLine(line, line.includes("	") ? "	" : line.includes(";") && !line.includes(",") ? ";" : delimiter);
			if (parts.length === 0) return;
			if (classIdx !== -1 && parts[classIdx]?.trim() && !doesRowClassMatchTarget(parts[classIdx], targetClassObj)) {
				blockedCrossClass++;
				errors.push(`Row ${idx + 1}: Class mismatch ("${parts[classIdx]}")`);
				return;
			}
			const admIdent = (parts[admIdx] || "").trim().toLowerCase();
			const nameIdent = nameIdx !== -1 ? (parts[nameIdx] || "").trim().toLowerCase() : "";
			if (!admIdent && !nameIdent) return;
			const rawScoreCell = parts[scoreColIdx];
			const rowWholeDns = statusIdx !== -1 && isDnsToken(parts[statusIdx] || "");
			const effectiveScoreRaw = rawScoreCell !== void 0 && rawScoreCell !== "" ? rawScoreCell : rowWholeDns ? "DNS" : parts[1] !== void 0 ? parts[1] : "";
			if (effectiveScoreRaw === "") return;
			const remarks = effectiveRemarksIdx !== -1 ? parts[effectiveRemarksIdx] || "" : "";
			const isCellDns = isDnsToken(effectiveScoreRaw);
			const scoreNum = isCellDns ? 0 : parseFloat(effectiveScoreRaw);
			if (!isCellDns && isNaN(scoreNum)) {
				errors.push(`Row ${idx + 1}: Could not read ${targetCol.label} mark "${effectiveScoreRaw}"`);
				return;
			}
			const matchIndex = updatedRoster.findIndex((entry) => admIdent && (entry.admission_no.toLowerCase() === admIdent || entry.student_id.toString() === admIdent) || !admIdent && nameIdent && entry.full_name.toLowerCase().includes(nameIdent) || admIdent && entry.full_name.toLowerCase() === admIdent);
			if (matchIndex !== -1) {
				const nextScores = { ...updatedRoster[matchIndex].assessment_scores };
				const nextDns = { ...updatedRoster[matchIndex].assessment_dns };
				if (isCellDns) {
					nextDns[targetCol.id] = true;
					nextScores[targetCol.id] = "";
				} else {
					const clamped = Math.max(0, Math.min(maxMarks, Math.round(scoreNum * 10) / 10));
					nextScores[targetCol.id] = String(clamped);
					delete nextDns[targetCol.id];
				}
				updatedRoster[matchIndex] = recomputeRosterEntry({
					...updatedRoster[matchIndex],
					assessment_scores: nextScores,
					assessment_dns: nextDns,
					remarks: remarks || updatedRoster[matchIndex].remarks
				}, assessmentCols);
				matchedCount++;
			} else errors.push(`Row ${idx + 1}: Pupil "${parts[admIdx] || parts[0]}" not found in this class.`);
		});
		setRosterEntries(updatedRoster);
		if (matchedCount > 0) setStatusMessage({
			type: "success",
			text: `Matched and applied ${matchedCount} ${targetCol.label} entries (Max ${maxMarks})!${blockedCrossClass > 0 ? ` (${blockedCrossClass} cross-class rows blocked)` : errors.length > 0 ? ` (${errors.length} skipped)` : ""}`
		});
		else setStatusMessage({
			type: "error",
			text: blockedCrossClass > 0 ? `Blocked ${blockedCrossClass} rows from another class to preserve strict class isolation.` : "No matching pupils found in this class cohort. Check Admission Numbers or class selection."
		});
	};
	const handleAutofillIntelligentComments = () => {
		setRosterEntries((prev) => prev.map((entry) => {
			if (entry.computed_final === null) return entry;
			const autoComm = dbStore.generateIntelligentComment(entry.computed_final, false, selectedSubject);
			return {
				...entry,
				remarks: autoComm
			};
		}));
		setStatusMessage({
			type: "success",
			text: "Intelligent pedagogy comments automatically applied based on entered marks."
		});
	};
	const handleMarksFileUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (evt) => {
			const content = evt.target?.result;
			if (content) {
				setBulkMarksPasteText(content);
				setShowPasteBox(true);
			}
		};
		reader.readAsText(file);
	};
	const handleDownloadMarksTemplate = () => {
		const classLabel = formatClassLabelForCsv(classes.find((c) => c.class_id === selectedClassId)) || `Class_${selectedClassId}`;
		if (isAllTestsMatrix) {
			exportSingleSubjectResultsCsv({
				classLabel,
				subjectName: selectedSubject,
				term: selectedTerm,
				assessmentCols,
				rows: rosterEntries.map((entry) => {
					const numericMap = {};
					assessmentCols.forEach((col) => {
						if (entry.assessment_dns[col.id]) numericMap[col.id] = null;
						else {
							const raw = entry.assessment_scores[col.id];
							const num = raw !== void 0 && raw.trim() !== "" ? parseFloat(raw) : NaN;
							numericMap[col.id] = Number.isFinite(num) ? num : null;
						}
					});
					return {
						student_id: entry.student_id,
						student_name: entry.full_name,
						admission_no: entry.admission_no,
						did_not_sit: Object.values(entry.assessment_dns).length > 0 && assessmentCols.every((c) => entry.assessment_dns[c.id]),
						assessment_dns: entry.assessment_dns,
						assessment_scores: numericMap,
						final_score: entry.computed_final,
						grade: entry.grade === "-" ? "" : entry.grade,
						standard: entry.standard === "-" ? "PENDING" : entry.standard,
						teacher_comment: entry.remarks || ""
					};
				})
			});
			return;
		}
		const col = targetAssessmentCol;
		const headers = [
			"#",
			"Admission No",
			"Student Full Name",
			"Class",
			"Subject",
			"Term",
			"Status",
			`${col.label} (${col.max_marks})`,
			"Final Marks (100)",
			"Grade",
			"Standard",
			"Teacher Comment"
		];
		const rows = rosterEntries.map((entry, idx) => {
			const colDns = Boolean(entry.assessment_dns[col.id]);
			const rawVal = colDns ? "DNS" : entry.assessment_scores[col.id] || "";
			return [
				idx + 1,
				entry.admission_no,
				entry.full_name,
				classLabel,
				selectedSubject,
				selectedTerm,
				colDns ? "DNS" : "Sat",
				rawVal,
				entry.computed_final !== null ? entry.computed_final : "",
				entry.grade === "-" ? "" : entry.grade,
				entry.standard === "-" ? "PENDING" : entry.standard,
				entry.remarks || ""
			];
		});
		triggerCsvDownload(`Results_${safeFileSlug(selectedSubject)}_${safeFileSlug(col.label)}_${safeFileSlug(classLabel)}_${safeFileSlug(selectedTerm)}.csv`, [headers, ...rows]);
	};
	const handleSaveAllRosterMarks = () => {
		const records = [];
		if (!isAllTestsMatrix && targetAssessmentCol) {
			const colId = targetAssessmentCol.id;
			rosterEntries.forEach((entry) => {
				const raw = entry.assessment_scores[colId] ?? "";
				const isDns = Boolean(entry.assessment_dns[colId]);
				if (raw.trim() === "" && !isDns) return;
				const parsed = parseFloat(raw);
				if (!isDns && isNaN(parsed)) return;
				records.push({
					student_identifier: entry.admission_no,
					score: isDns ? null : parsed,
					did_not_sit: isDns,
					remarks: entry.remarks || void 0,
					assessment_scores: { [colId]: isDns ? null : parsed },
					assessment_dns: { [colId]: isDns }
				});
			});
		} else rosterEntries.forEach((entry) => {
			const scoresMap = {};
			const dnsMap = {};
			let hasAny = false;
			assessmentCols.forEach((col) => {
				const isDns = Boolean(entry.assessment_dns[col.id]);
				const raw = entry.assessment_scores[col.id] ?? "";
				if (isDns) {
					dnsMap[col.id] = true;
					scoresMap[col.id] = null;
					hasAny = true;
				} else if (raw.trim() !== "" && !isNaN(parseFloat(raw))) {
					dnsMap[col.id] = false;
					scoresMap[col.id] = parseFloat(raw);
					hasAny = true;
				}
			});
			if (hasAny) records.push({
				student_identifier: entry.admission_no,
				score: entry.computed_final,
				did_not_sit: false,
				remarks: entry.remarks || void 0,
				assessment_scores: scoresMap,
				assessment_dns: dnsMap
			});
		});
		if (records.length === 0) {
			setStatusMessage({
				type: "error",
				text: "Please input, paste, or mark DNS for at least one pupil before saving."
			});
			return;
		}
		setIsSubmitting(true);
		try {
			const res = dbStore.bulkImportSubjectMarks({
				class_id: selectedClassId,
				subject_name: selectedSubject,
				term: selectedTerm,
				exam_id: linkedExamId !== "none" ? linkedExamId : null,
				assessment_col_id: !isAllTestsMatrix && targetAssessmentCol ? targetAssessmentCol.id : null,
				records
			});
			if (res.success) {
				const scopeLabel = !isAllTestsMatrix && targetAssessmentCol ? targetAssessmentCol.label : "All Tests";
				const msg = `Successfully saved ${res.importedCount} ${scopeLabel} records for ${selectedSubject} (${selectedTerm})! All report cards, criteria totals, and student portals updated.`;
				setStatusMessage({
					type: "success",
					text: msg
				});
				if (onSuccess) onSuccess(msg);
				setTimeout(() => {
					onClose();
				}, 1500);
			} else setStatusMessage({
				type: "error",
				text: `Save issue: ${res.errors.join(", ")}`
			});
		} catch (err) {
			setStatusMessage({
				type: "error",
				text: `Error saving marks: ${err.message || "Unknown error"}`
			});
		} finally {
			setIsSubmitting(false);
		}
	};
	const marksStats = (0, import_react.useMemo)(() => {
		const totalStudents = rosterEntries.length;
		if (!isAllTestsMatrix && targetAssessmentCol) {
			const colId = targetAssessmentCol.id;
			const maxM = Math.max(1, targetAssessmentCol.max_marks);
			const scoredRaw = rosterEntries.filter((r) => !r.assessment_dns[colId] && r.assessment_scores[colId]?.trim() !== "" && !isNaN(parseFloat(r.assessment_scores[colId]))).map((r) => parseFloat(r.assessment_scores[colId]));
			const dnsCount = rosterEntries.filter((r) => Boolean(r.assessment_dns[colId])).length;
			const enteredCount = scoredRaw.length;
			if (enteredCount === 0) return {
				totalStudents,
				enteredCount: 0,
				dnsCount,
				saveableCount: dnsCount,
				average: 0,
				averagePct: 0,
				highest: 0,
				lowest: 0,
				passRate: 0,
				passedCount: 0,
				maxMarks: maxM
			};
			const sum = scoredRaw.reduce((a, b) => a + b, 0);
			const average = Math.round(sum / enteredCount * 10) / 10;
			const averagePct = Math.round(average / maxM * 1e3) / 10;
			const highest = Math.max(...scoredRaw);
			const lowest = Math.min(...scoredRaw);
			const passThreshold = maxM * .4;
			const passedCount = scoredRaw.filter((s) => s >= passThreshold).length;
			const passRate = Math.round(passedCount / enteredCount * 100);
			return {
				totalStudents,
				enteredCount,
				dnsCount,
				saveableCount: enteredCount + dnsCount,
				average,
				averagePct,
				highest,
				lowest,
				passRate,
				passedCount,
				maxMarks: maxM
			};
		}
		const scoredFinals = rosterEntries.filter((r) => r.computed_final !== null).map((r) => r.computed_final);
		const dnsCount = rosterEntries.filter((r) => Object.values(r.assessment_dns).some(Boolean)).length;
		const enteredCount = scoredFinals.length;
		const saveableCount = rosterEntries.filter((r) => assessmentCols.some((c) => r.assessment_dns[c.id] || (r.assessment_scores[c.id] || "").trim() !== "")).length;
		if (enteredCount === 0) return {
			totalStudents,
			enteredCount: 0,
			dnsCount,
			saveableCount,
			average: 0,
			averagePct: 0,
			highest: 0,
			lowest: 0,
			passRate: 0,
			passedCount: 0,
			maxMarks: 100
		};
		const sum = scoredFinals.reduce((a, b) => a + b, 0);
		const average = Math.round(sum / enteredCount * 10) / 10;
		const highest = Math.max(...scoredFinals);
		const lowest = Math.min(...scoredFinals);
		const passedCount = scoredFinals.filter((s) => s >= 40).length;
		return {
			totalStudents,
			enteredCount,
			dnsCount,
			saveableCount,
			average,
			averagePct: average,
			highest,
			lowest,
			passRate: Math.round(passedCount / enteredCount * 100),
			passedCount,
			maxMarks: 100
		};
	}, [
		rosterEntries,
		isAllTestsMatrix,
		targetAssessmentCol,
		assessmentCols
	]);
	const filteredRoster = (0, import_react.useMemo)(() => {
		if (!marksFilterSearch.trim()) return rosterEntries;
		const q = marksFilterSearch.toLowerCase();
		return rosterEntries.filter((r) => r.full_name.toLowerCase().includes(q) || r.admission_no.toLowerCase().includes(q) || r.grade.toLowerCase().includes(q));
	}, [rosterEntries, marksFilterSearch]);
	const parseMultiSubjectText = (text, classId, maxMarksOverride) => {
		const activeMax = Math.max(1, maxMarksOverride ?? multiMaxMarks);
		const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
		if (lines.length < 2) {
			setMultiParsedRows([]);
			setMultiDetectedSubjects([]);
			return;
		}
		const classStudents = allStudents.filter((s) => s.class_id === classId);
		const targetClassObj = classes.find((c) => c.class_id === classId);
		const headerDelimiter = detectDelimiter(lines);
		const headerCols = parseDelimitedLine(lines[0], headerDelimiter);
		const normHeaders = headerCols.map(normalizeHeaderToken);
		let admIdx = normHeaders.findIndex((h) => h.includes("ADMISSION") || h === "ADM NO" || h === "ADM");
		if (admIdx === -1) admIdx = headerCols[0] === "#" || normHeaders[0] === "NO" ? 1 : 0;
		const nameIdx = normHeaders.findIndex((h) => h === "STUDENT FULL NAME" || h === "PUPIL FULL NAME" || h === "STUDENT NAME" || h === "PUPIL NAME" || h === "FULL NAME" || h === "NAME");
		const classIdx = normHeaders.findIndex((h) => h === "CLASS" || h === "GRADE");
		const ignoredMultiHeaders = /* @__PURE__ */ new Set([
			"",
			"NO",
			"ADMISSION NO",
			"ADM NO",
			"ADM",
			"STUDENT FULL NAME",
			"PUPIL FULL NAME",
			"STUDENT NAME",
			"PUPIL NAME",
			"FULL NAME",
			"NAME",
			"CLASS",
			"SECTION",
			"TERM",
			"STATUS",
			"TOTAL MARKS",
			"AVERAGE",
			"OVERALL GRADE",
			"BEST 6 POINTS",
			"DIVISION"
		]);
		const subjectCols = [];
		headerCols.forEach((rawCol, idx) => {
			if (idx === admIdx || idx === nameIdx || idx === classIdx) return;
			const cleanName = rawCol.trim();
			const norm = normHeaders[idx];
			if (!cleanName || ignoredMultiHeaders.has(norm)) return;
			subjectCols.push({
				idx,
				name: cleanName
			});
		});
		const detectedSubjects = subjectCols.map((c) => c.name);
		setMultiDetectedSubjects(detectedSubjects);
		const rows = lines.slice(1).map((line) => {
			const parts = parseDelimitedLine(line, line.includes("	") ? "	" : line.includes(";") && !line.includes(",") ? ";" : headerDelimiter);
			const identifier = (parts[admIdx] || "").trim();
			const nameFallback = nameIdx !== -1 ? (parts[nameIdx] || "").trim() : "";
			const classMismatch = classIdx !== -1 && parts[classIdx]?.trim() && !doesRowClassMatchTarget(parts[classIdx], targetClassObj);
			const matchedStudent = !classMismatch ? classStudents.find((s) => identifier && (s.admission_no.toLowerCase() === identifier.toLowerCase() || s.student_id.toString() === identifier || `${s.first_name} ${s.last_name}`.toLowerCase() === identifier.toLowerCase()) || !identifier && nameFallback && `${s.first_name} ${s.last_name}`.toLowerCase().includes(nameFallback.toLowerCase())) : void 0;
			const scores = {};
			const dnsMap = {};
			const pctScores = [];
			subjectCols.forEach(({ idx: colIdx, name: sub }) => {
				const valRaw = parts[colIdx] || "";
				if (isDnsToken(valRaw)) {
					dnsMap[sub] = true;
					scores[sub] = "DNS";
				} else {
					const num = parseFloat(valRaw);
					if (!isNaN(num)) {
						const clamped = Math.max(0, Math.min(activeMax, Math.round(num * 10) / 10));
						scores[sub] = String(clamped);
						pctScores.push(clamped / activeMax * 100);
					} else scores[sub] = "";
				}
			});
			const avgPct = pctScores.length > 0 ? Math.round(pctScores.reduce((a, b) => a + b, 0) / pctScores.length * 10) / 10 : 0;
			const g = dbStore.convertScoreToGrade(avgPct);
			return {
				student_id: matchedStudent ? matchedStudent.student_id : 0,
				admission_no: matchedStudent ? matchedStudent.admission_no : identifier,
				full_name: matchedStudent ? `${matchedStudent.first_name} ${matchedStudent.last_name}` : classMismatch ? `Blocked (${parts[classIdx]})` : nameFallback || `Unmatched (${identifier})`,
				scores,
				did_not_sit_map: dnsMap,
				average: avgPct,
				overallGrade: pctScores.length > 0 ? g.grade : "-",
				matched: Boolean(matchedStudent),
				mismatchReason: classMismatch ? `Wrong class "${parts[classIdx]}" — blocked to keep classes isolated` : !matchedStudent ? "Not in target class" : void 0
			};
		});
		setMultiParsedRows(rows);
	};
	const handleDownloadMultiSubjectTemplate = () => {
		const classLabel = formatClassLabelForCsv(classes.find((c) => c.class_id === multiClassId)) || `Class_${multiClassId}`;
		const classStudents = allStudents.filter((s) => s.class_id === multiClassId);
		const classSubjects = dbStore.getClassSubjects(multiClassId);
		const subNames = classSubjects.length > 0 ? classSubjects.map((s) => s.name) : [
			"MATHEMATICS",
			"SCIENCE",
			"ENGLISH",
			"SOCIAL STUDIES"
		];
		const header = [
			"#",
			"Admission No",
			"Student Full Name",
			"Class",
			"Term",
			...subNames,
			"Total Marks",
			"Average %",
			"Overall Grade",
			"Best 6 Points",
			"Division"
		];
		const dataRows = classStudents.map((st, idx) => {
			const numericVals = [];
			const pointsList = [];
			const subCells = subNames.map((subName) => {
				const existing = dbStore.getSubjectScores(multiTerm, multiClassId, subName).find((rec) => rec.student_id === st.student_id);
				if (!existing) return "";
				if (multiTargetCol) {
					if (existing.did_not_sit || existing.assessment_dns?.[multiTargetCol.id]) return "DNS";
					const val = existing.assessment_scores?.[multiTargetCol.id];
					if (val !== void 0 && val !== null) {
						numericVals.push(Number(val));
						return val;
					}
					return "";
				}
				if (existing.did_not_sit) return "DNS";
				if (existing.final_score !== null && existing.final_score !== void 0) {
					numericVals.push(existing.final_score);
					pointsList.push(dbStore.convertScoreToGrade(existing.final_score).points);
					return existing.final_score;
				}
				return "";
			});
			const total = numericVals.length > 0 ? Math.round(numericVals.reduce((a, b) => a + b, 0) * 10) / 10 : "";
			const avg = numericVals.length > 0 ? Math.round(numericVals.reduce((a, b) => a + b, 0) / numericVals.length / multiMaxMarks * 1e3) / 10 : "";
			const overallGrade = typeof avg === "number" ? dbStore.convertScoreToGrade(avg).grade : "";
			const best6 = pointsList.length > 0 ? [...pointsList].sort((a, b) => a - b).slice(0, 6).reduce((a, b) => a + b, 0) : "";
			const division = pointsList.length === 0 ? "Pending" : typeof best6 === "number" && best6 <= 16 ? "Distinction" : typeof best6 === "number" && best6 <= 28 ? "Merit" : "Pass";
			return [
				idx + 1,
				st.admission_no,
				`${st.first_name} ${st.last_name}`.trim(),
				classLabel,
				multiTerm,
				...subCells,
				total,
				avg,
				overallGrade,
				best6,
				division
			];
		});
		triggerCsvDownload(`Results_${safeFileSlug(multiTargetCol ? multiTargetCol.label : "Class_Master")}_${safeFileSlug(classLabel)}_${safeFileSlug(multiTerm)}.csv`, [header, ...dataRows]);
	};
	const handleSaveMultiSubjectMarks = () => {
		const validRows = multiParsedRows.filter((r) => r.matched);
		if (validRows.length === 0 || multiDetectedSubjects.length === 0) {
			setStatusMessage({
				type: "error",
				text: "Please paste or load valid multi-subject data before saving."
			});
			return;
		}
		setIsSubmitting(true);
		try {
			const payloadRows = validRows.map((r) => {
				const numScoresMap = {};
				Object.entries(r.scores).forEach(([subj, val]) => {
					const num = parseFloat(val);
					numScoresMap[subj] = isNaN(num) ? null : num;
				});
				return {
					student_identifier: r.admission_no,
					scores: numScoresMap,
					did_not_sit_map: r.did_not_sit_map
				};
			});
			const res = dbStore.bulkImportMultiSubjectMarks({
				class_id: multiClassId,
				term: multiTerm,
				subjects: multiDetectedSubjects,
				assessment_col_id: multiAssessmentId === "__overall__" ? null : multiAssessmentId,
				rows: payloadRows
			});
			if (res.success) {
				const testLabel = multiTargetCol ? `${multiTargetCol.label} ` : "";
				const msg = `Successfully committed ${res.totalScoresSaved} ${testLabel}scores across ${res.studentsUpdated} pupils! Criteria totals & report cards updated.`;
				setStatusMessage({
					type: "success",
					text: msg
				});
				if (onSuccess) onSuccess(msg);
				setTimeout(() => onClose(), 1600);
			} else setStatusMessage({
				type: "error",
				text: `Save issue: ${res.errors.join(", ")}`
			});
		} catch (err) {
			setStatusMessage({
				type: "error",
				text: `Error saving multi-subject marks: ${err.message || "Unknown error"}`
			});
		} finally {
			setIsSubmitting(false);
		}
	};
	const parsePupilsContent = (text, classId) => {
		const rows = parsePupilsCsvImport({
			rawText: text,
			targetClassId: classId,
			classes,
			strictClassIsolation: true
		});
		setParsedPupils(rows);
	};
	const handlePupilsTextChange = (e) => {
		const val = e.target.value;
		setPupilsRawText(val);
		parsePupilsContent(val, pupilsTargetClassId);
	};
	const handlePupilsClassChange = (newClassId) => {
		setPupilsTargetClassId(newClassId);
		if (pupilsRawText) parsePupilsContent(pupilsRawText, newClassId);
	};
	const handleLoadSamplePupils = () => {
		const targetClassObj = classes.find((c) => c.class_id === pupilsTargetClassId);
		const sampleCsv = generateCanonicalPupilsCsvTemplate(targetClassObj);
		setPupilsRawText(sampleCsv);
		parsePupilsContent(sampleCsv, pupilsTargetClassId);
		setStatusMessage({
			type: "success",
			text: `Loaded sample pupil records for ${formatClassLabelForCsv(targetClassObj) || "selected class"} in canonical export format!`
		});
	};
	const handleDownloadPupilsTemplate = () => {
		const targetClassObj = classes.find((c) => c.class_id === pupilsTargetClassId);
		const lines = generateCanonicalPupilsCsvTemplate(targetClassObj).split(/\r?\n/).map((l) => parseDelimitedLine(l, ","));
		triggerCsvDownload(`Pupils_Import_Template_${safeFileSlug(formatClassLabelForCsv(targetClassObj) || "Class")}.csv`, lines);
	};
	const handleExportCurrentClassPupils = () => {
		const targetClassObj = classes.find((c) => c.class_id === pupilsTargetClassId);
		const classStudents = allStudents.filter((s) => s.class_id === pupilsTargetClassId);
		const classLabel = formatClassLabelForCsv(targetClassObj) || `Class_${pupilsTargetClassId}`;
		const res = exportPupilsCsv({
			students: classStudents,
			classes,
			users: dbStore.getUsers(),
			classLabel
		});
		setStatusMessage({
			type: "success",
			text: `Exported ${res.rowCount} pupils from ${classLabel} to ${res.filename} (same format used for import).`
		});
	};
	const handlePupilsFileUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (evt) => {
			const content = evt.target?.result;
			if (content) {
				setPupilsRawText(content);
				parsePupilsContent(content, pupilsTargetClassId);
			}
		};
		reader.readAsText(file);
	};
	const handleExecutePupilsImport = () => {
		const validRows = parsedPupils.filter((r) => r.isValid);
		if (validRows.length === 0) {
			setStatusMessage({
				type: "error",
				text: "No valid pupil rows to enroll. Check class/section match and pupil names."
			});
			return;
		}
		setIsSubmitting(true);
		try {
			const payload = validRows.map((r) => ({
				first_name: r.first_name,
				last_name: r.last_name,
				admission_no: r.admission_no,
				gender: r.gender,
				dob: r.dob,
				class_id: pupilsTargetClassId,
				parent_name: r.parent_name,
				email: r.email,
				address: r.address
			}));
			const res = dbStore.bulkImportStudents(payload);
			setAllStudents(dbStore.getStudents());
			const classLabel = formatClassLabelForCsv(classes.find((c) => c.class_id === pupilsTargetClassId)) || "selected class";
			if (res.count === 0 && res.errors.length > 0) {
				setStatusMessage({
					type: "error",
					text: `Import blocked: ${res.errors.slice(0, 3).join(" ")}`
				});
				return;
			}
			const errNote = res.errors.length > 0 ? ` (${res.errors.length} skipped: ${res.errors[0]})` : "";
			const msg = `Successfully enrolled ${res.count} pupils into ${classLabel}!${errNote}`;
			setStatusMessage({
				type: "success",
				text: msg
			});
			if (onSuccess) onSuccess(msg);
			if (res.errors.length === 0) setTimeout(() => {
				onClose();
			}, 1600);
		} catch (err) {
			setStatusMessage({
				type: "error",
				text: `Enrollment error: ${err.message || "Unknown error"}`
			});
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleExecuteExamMarksImport = () => {
		if (!examMarksRawText.trim()) {
			setStatusMessage({
				type: "error",
				text: "Please paste exam marks data (e.g. Admission No, Marks)"
			});
			return;
		}
		setIsSubmitting(true);
		try {
			const res = dbStore.bulkImportExamMarks(selectedScheduleExamId, examMarksRawText);
			setExamImportResult(res);
			if (res.imported > 0) {
				const msg = `Successfully imported marks for ${res.imported} candidates into examination record!`;
				setStatusMessage({
					type: "success",
					text: msg
				});
				if (onSuccess) onSuccess(msg);
			} else setStatusMessage({
				type: "error",
				text: `No marks imported. Errors: ${res.errors.slice(0, 3).join(", ")}`
			});
		} catch (err) {
			setStatusMessage({
				type: "error",
				text: `Exam import error: ${err.message || "Unknown error"}`
			});
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-5xl my-4 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 max-h-[92vh] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 bg-indigo-600 text-white rounded-xl shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-bold text-slate-900 text-base flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fast Bulk Upload Hub" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 text-[10px] font-mono font-bold bg-indigo-100 text-indigo-800 rounded",
								children: "ALL TESTS & EXAMS"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Bulk upload Test 1, Test 2, Midterm, End of Term, multi-test sheets, multi-subject matrices, and pupils"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 py-2.5 border-b border-slate-200 bg-slate-100/70 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("marks"),
								className: `flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === "marks" ? "bg-white text-indigo-900 shadow-2xs font-bold border border-slate-200/80" : "text-slate-600 hover:text-slate-900 hover:bg-white/50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-indigo-600" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Single Subject Marks" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-1.5 py-0.2 bg-indigo-100 text-indigo-800 text-[10px] rounded font-mono font-bold",
										children: "Tests / Exams"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("multi_subject"),
								className: `flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === "multi_subject" ? "bg-white text-purple-900 shadow-2xs font-bold border border-slate-200/80" : "text-slate-600 hover:text-slate-900 hover:bg-white/50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-purple-600" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Multi-Subject Class Sheet" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-1.5 py-0.2 bg-purple-100 text-purple-800 text-[10px] rounded font-mono font-bold",
										children: "All Subjects"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("pupils"),
								className: `flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === "pupils" ? "bg-white text-emerald-900 shadow-2xs font-bold border border-slate-200/80" : "text-slate-600 hover:text-slate-900 hover:bg-white/50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-emerald-600" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bulk Upload Pupils" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[10px] rounded font-mono font-bold",
										children: "Class Enroll"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTab("exams"),
								className: `flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${activeTab === "exams" ? "bg-white text-blue-900 shadow-2xs font-bold border border-slate-200/80" : "text-slate-600 hover:text-slate-900 hover:bg-white/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exam Schedule Marks" })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden lg:flex items-center gap-2 text-[11px] text-slate-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy & Paste directly from Excel or Google Sheets" })]
					})]
				}),
				statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `px-6 py-2.5 text-xs flex items-center justify-between border-b shrink-0 ${statusMessage.type === "success" ? "bg-emerald-50 text-emerald-900 border-emerald-200 font-medium" : "bg-rose-50 text-rose-900 border-rose-200 font-medium"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [statusMessage.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusMessage.text })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setStatusMessage(null),
						className: "text-slate-400 hover:text-slate-600 text-sm font-bold cursor-pointer",
						children: "×"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 overflow-y-auto flex-1 text-xs space-y-5",
					children: [
						activeTab === "marks" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block font-semibold text-slate-700 mb-1",
												children: "1. Target Class Cohort *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: selectedClassId,
												onChange: (e) => setSelectedClassId(Number(e.target.value)),
												className: "w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500",
												children: classesGroupedBySection.map((grp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
													label: `${grp.division} Section`,
													children: grp.items.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: cls.class_id,
														children: [
															cls.class_name,
															" (",
															cls.section,
															")"
														]
													}, cls.class_id))
												}, grp.division))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block font-semibold text-slate-700 mb-1",
												children: [
													"2. ",
													selectedClassDivision === "ALL" ? "" : `${selectedClassDivision} `,
													"Subject *"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: selectedSubject,
												onChange: (e) => setSelectedSubject(e.target.value),
												className: "w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500",
												children: divisionSubjects.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: sub.name,
													children: [
														sub.name,
														" (",
														sub.code,
														")"
													]
												}, sub.id || sub.name))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block font-semibold text-slate-700 mb-1",
												children: "3. Academic Term *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: selectedTerm,
												onChange: (e) => setSelectedTerm(e.target.value),
												className: "w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500",
												children: availableTerms.map((termOpt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: termOpt,
													children: termOpt
												}, termOpt))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block font-semibold text-slate-700 mb-1",
												children: "4. Optional Linked Exam"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: linkedExamId,
												onChange: (e) => setLinkedExamId(e.target.value === "none" ? "none" : Number(e.target.value)),
												className: "w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "none",
													children: "-- Continuous Assessment / Term Only --"
												}), allExams.filter((ex) => ex.class_id === selectedClassId).map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: ex.exam_id,
													children: [
														ex.title,
														" (",
														ex.subject,
														")"
													]
												}, ex.exam_id))]
											})] })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-3 border-t border-slate-200/80 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "font-semibold text-slate-700",
													children: "5. Test / Assessment Type to Bulk Upload *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [QUICK_TEST_PRESETS.filter((p) => !assessmentCols.some((c) => c.label.trim().toUpperCase() === p.label)).map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleQuickAddTestColumn(preset.label, preset.max_marks, preset.category, "single"),
														className: "inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white hover:bg-indigo-50 border border-dashed border-indigo-300 text-indigo-700 font-semibold text-[11px] cursor-pointer transition-colors",
														title: `Add ${preset.label} (Max ${preset.max_marks}) to ${selectedTerm}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															preset.label,
															" (",
															preset.max_marks,
															")"
														] })]
													}, preset.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setShowCustomTestForm((v) => !v),
														className: "inline-flex items-center gap-1 px-2 py-1 rounded-md bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 font-semibold text-[11px] cursor-pointer transition-colors",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Custom Test" })]
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [assessmentCols.map((col) => {
													const active = selectedAssessmentId === col.id;
													const isEot = isEndOfTermColumn(col);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setSelectedAssessmentId(col.id),
														className: `px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${active ? isEot ? "bg-indigo-700 text-white border-indigo-700 shadow-xs" : "bg-blue-600 text-white border-blue-600 shadow-xs" : "bg-white text-slate-700 border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/40"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: col.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `px-1.5 py-0.2 rounded text-[10px] font-mono ${active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`,
															children: ["/", col.max_marks]
														})]
													}, col.id);
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSelectedAssessmentId("__all_tests__"),
													className: `px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${isAllTestsMatrix ? "bg-purple-700 text-white border-purple-700 shadow-xs" : "bg-white text-purple-800 border-purple-300 hover:bg-purple-50"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All Tests Together (Multi-Column Sheet)" })]
												})]
											}),
											showCustomTestForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												onSubmit: handleCreateCustomTest,
												className: "p-2.5 bg-white border border-indigo-200 rounded-lg flex flex-wrap items-end gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[10px] font-bold text-slate-600 mb-0.5",
														children: "Test Name (e.g. MIDTERM, QUIZ 1)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														required: true,
														value: customTestLabel,
														onChange: (e) => setCustomTestLabel(e.target.value),
														placeholder: "e.g. MIDTERM",
														className: "px-2.5 py-1 border border-slate-300 rounded text-xs font-semibold text-slate-900 w-44"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[10px] font-bold text-slate-600 mb-0.5",
														children: "Max Marks"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: "1",
														max: "500",
														required: true,
														value: customTestMaxMarks,
														onChange: (e) => setCustomTestMaxMarks(e.target.value),
														className: "px-2.5 py-1 border border-slate-300 rounded text-xs font-mono font-bold text-slate-900 w-24"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[10px] font-bold text-slate-600 mb-0.5",
														children: "Category"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														value: customTestCategory,
														onChange: (e) => setCustomTestCategory(e.target.value),
														className: "px-2.5 py-1 border border-slate-300 rounded text-xs font-semibold text-slate-900",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "ca",
															children: "Continuous Assessment / Test"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "end_of_term",
															children: "End of Term Exam"
														})]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "submit",
														className: "px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-bold text-xs cursor-pointer",
														children: "Create & Select"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setShowCustomTestForm(false),
														className: "px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-semibold text-xs cursor-pointer",
														children: "Cancel"
													})
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 p-3 bg-indigo-50/70 border border-indigo-100 rounded-xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: handleDownloadMarksTemplate,
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200 cursor-pointer shadow-2xs transition-colors",
												title: "Download blank or pre-filled CSV template for the selected test(s)",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Download",
													" ",
													isAllTestsMatrix ? "All-Tests Template" : `${targetAssessmentCol?.label} Template`
												] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => marksFileInputRef.current?.click(),
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200 cursor-pointer shadow-2xs transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload CSV / TXT" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												ref: marksFileInputRef,
												accept: ".csv,.txt",
												onChange: handleMarksFileUpload,
												className: "hidden"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: handleAutofillIntelligentComments,
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-semibold cursor-pointer transition-colors",
												title: "Generate intelligent pedagogy remarks based on marks entered",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-indigo-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auto-Generate Remarks" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setShowPasteBox(!showPasteBox),
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 font-medium cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showPasteBox ? "Hide Paste Drawer" : "Show Paste Drawer" })]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											placeholder: "Search pupil or admission...",
											value: marksFilterSearch,
											onChange: (e) => setMarksFilterSearch(e.target.value),
											className: "pl-8 pr-3 py-1 text-xs bg-white border border-slate-300 rounded-lg text-slate-800 w-48 focus:outline-none focus:ring-1 focus:ring-indigo-500"
										})]
									})]
								}),
								showPasteBox && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-slate-900 text-slate-100 rounded-xl space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-bold text-white text-xs flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Fast Excel / Google Sheets Paste ·",
													" ",
													isAllTestsMatrix ? "All Tests Matrix" : `${targetAssessmentCol?.label} (0–${targetAssessmentCol?.max_marks})`
												] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-slate-400 mt-0.5",
												children: isAllTestsMatrix ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"Paste columns with header row matching your tests:",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
														"Admission No,",
														" ",
														assessmentCols.map((c) => c.label).join(", ")
													] }),
													". Type ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "DNS" }),
													" for any missed test without affecting other tests."
												] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"Accepts: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1)" }),
													" Single column of marks (e.g.",
													" ",
													Math.min(18, targetAssessmentCol?.max_marks || 20),
													", DNS,",
													" ",
													Math.min(15, targetAssessmentCol?.max_marks || 20),
													"), OR",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "2)" }),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Admission No, Score (or DNS), Optional Remark" }),
													". Existing scores in other tests remain untouched."
												] })
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setShowPasteBox(false),
												className: "text-slate-400 hover:text-white font-bold cursor-pointer",
												children: "×"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 4,
											value: bulkMarksPasteText,
											onChange: (e) => setBulkMarksPasteText(e.target.value),
											placeholder: isAllTestsMatrix ? `Admission No, ${assessmentCols.map((c) => c.label).join(", ")}\nSTU-2026-0101, ${assessmentCols.map((c) => Math.round(c.max_marks * .8)).join(", ")}\nSTU-2026-0102, ${assessmentCols.map((c, i) => i === 0 ? "DNS" : Math.round(c.max_marks * .7)).join(", ")}` : `Example 1 (Single column of ${targetAssessmentCol?.label} marks in roster order):\n${Math.round((targetAssessmentCol?.max_marks || 20) * .85)}\nDNS\n${Math.round((targetAssessmentCol?.max_marks || 20) * .7)}\n\nExample 2 (Admission No and ${targetAssessmentCol?.label} Score):\nSTU-2026-0101, ${Math.round((targetAssessmentCol?.max_marks || 20) * .85)}\nSTU-2026-0102, DNS`,
											className: "w-full p-3 font-mono text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] text-slate-400",
												children: [bulkMarksPasteText.split(/\r?\n/).filter(Boolean).length, " lines detected in paste buffer"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													onClick: () => setBulkMarksPasteText(""),
													className: "px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-semibold cursor-pointer",
													children: "Clear"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: handleApplyPastedMarks,
													className: "px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg cursor-pointer flex items-center gap-1.5 shadow-md",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply Pasted Scores to Class Roster" })]
												})]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white border border-slate-200 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 font-medium",
													children: isAllTestsMatrix ? "Pupils Entered" : `${targetAssessmentCol?.label} Entered`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xl font-bold font-mono text-slate-900 mt-0.5",
													children: [
														marksStats.enteredCount,
														" / ",
														marksStats.totalStudents
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-slate-400 mt-0.5",
													children: [marksStats.totalStudents - marksStats.enteredCount, " unentered"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white border border-slate-200 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 font-medium",
													children: "Class Average"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xl font-bold font-mono text-indigo-700 mt-0.5",
													children: isAllTestsMatrix ? `${marksStats.average}%` : `${marksStats.average}/${marksStats.maxMarks}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 mt-0.5",
													children: isAllTestsMatrix ? "Final score avg" : `${marksStats.averagePct}% normalized`
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white border border-slate-200 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 font-medium",
													children: "Pass Rate (≥40%)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xl font-bold font-mono text-emerald-600 mt-0.5",
													children: [marksStats.passRate, "%"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[10px] text-slate-400 mt-0.5",
													children: [marksStats.passedCount, " pupils passing"]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white border border-slate-200 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 font-medium",
													children: "Highest Mark"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xl font-bold font-mono text-slate-900 mt-0.5",
													children: isAllTestsMatrix ? `${marksStats.highest}%` : `${marksStats.highest}/${marksStats.maxMarks}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 mt-0.5",
													children: "Class peak score"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white border border-slate-200 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 font-medium",
													children: "Lowest Mark"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xl font-bold font-mono text-slate-900 mt-0.5",
													children: isAllTestsMatrix ? `${marksStats.lowest}%` : `${marksStats.lowest}/${marksStats.maxMarks}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 mt-0.5",
													children: "Floor score"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 bg-white border border-slate-200 rounded-xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-500 font-medium",
													children: "Did Not Sit (DNS)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-xl font-bold font-mono text-rose-600 mt-0.5",
													children: marksStats.dnsCount
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-slate-400 mt-0.5",
													children: isAllTestsMatrix ? "Pupils w/ DNS test" : `For ${targetAssessmentCol?.label}`
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-slate-800 text-xs",
											children: [
												"Class Cohort Roster (",
												filteredRoster.length,
												" Pupils) ·",
												" ",
												isAllTestsMatrix ? "All Term Tests Matrix" : `${targetAssessmentCol?.label} (Out of ${targetAssessmentCol?.max_marks})`
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500",
											children: "Auto-recalculates CA%, Final Mark & ECZ Grade from school criteria"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto max-h-[360px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											"data-marks-grid": "true",
											className: "w-full text-left border-collapse text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "bg-slate-100 text-slate-700 font-semibold sticky top-0 z-10 text-[11px] uppercase tracking-wider",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 w-10 text-center",
														children: "#"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 w-32",
														children: "Admission No"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 min-w-[160px]",
														children: "Pupil Full Name"
													}),
													!isAllTestsMatrix && targetAssessmentCol ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
															className: "py-2.5 px-3 w-32 text-center",
															children: [
																targetAssessmentCol.label,
																" (0-",
																targetAssessmentCol.max_marks,
																")"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "py-2.5 px-3 w-20 text-center",
															children: "DNS"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
															className: "py-2.5 px-3 w-24 text-center",
															children: "Test %"
														})
													] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [assessmentCols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", {
														className: "py-2.5 px-2.5 text-center min-w-[115px]",
														children: [
															col.label,
															" (/",
															col.max_marks,
															")"
														]
													}, col.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-2.5 w-20 text-center",
														children: "CA %"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 w-24 text-center",
														children: "Final / Grade"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 min-w-[180px]",
														children: "Teacher Feedback / Remarks"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-100 font-mono",
												children: filteredRoster.map((entry, index) => {
													const activeColId = targetAssessmentCol?.id || "";
													const activeRaw = activeColId ? entry.assessment_scores[activeColId] || "" : "";
													const activeNum = parseFloat(activeRaw);
													const hasActiveScore = !isNaN(activeNum) && activeRaw !== "";
													const activeDns = activeColId ? Boolean(entry.assessment_dns[activeColId]) : false;
													const activePct = targetAssessmentCol && hasActiveScore && targetAssessmentCol.max_marks > 0 ? Math.round(activeNum / targetAssessmentCol.max_marks * 100) : null;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
														className: `hover:bg-indigo-50/40 transition-colors ${activeDns ? "bg-rose-50/30" : "bg-white"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2 px-3 text-center text-slate-400 font-sans",
																children: index + 1
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2 px-3 text-slate-600 font-bold",
																children: entry.admission_no
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2 px-3 font-sans font-semibold text-slate-900",
																children: entry.full_name
															}),
															!isAllTestsMatrix && targetAssessmentCol ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "py-2 px-3 text-center",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "number",
																		min: "0",
																		max: targetAssessmentCol.max_marks,
																		step: "0.5",
																		disabled: activeDns,
																		placeholder: "--",
																		"data-mark-entry": "score",
																		onKeyDown: (e) => handleMarkInputEnter(e, "score"),
																		value: activeRaw,
																		onChange: (e) => handleColScoreChange(entry.student_id, targetAssessmentCol.id, e.target.value),
																		className: `w-20 text-center py-1 px-2 border rounded-md font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 ${activeDns ? "bg-slate-100 text-slate-400 border-slate-200" : hasActiveScore ? (activePct ?? 0) >= 75 ? "border-emerald-300 bg-emerald-50 text-emerald-900" : (activePct ?? 0) >= 50 ? "border-blue-300 bg-blue-50 text-blue-900" : "border-amber-300 bg-amber-50 text-amber-900" : "border-slate-300 bg-white text-slate-800"}`
																	})
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "py-2 px-3 text-center",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "checkbox",
																		checked: activeDns,
																		onChange: () => handleToggleColDns(entry.student_id, targetAssessmentCol.id),
																		className: "w-4 h-4 text-rose-600 rounded cursor-pointer",
																		title: `Mark Did Not Sit for ${targetAssessmentCol.label} only`
																	})
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "py-2 px-3 text-center font-bold",
																	children: activeDns ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 font-sans",
																		children: "DNS"
																	}) : activePct !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-indigo-700",
																		children: [activePct, "%"]
																	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-slate-300",
																		children: "--"
																	})
																})
															] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [assessmentCols.map((col) => {
																const valStr = entry.assessment_scores[col.id] || "";
																const colDns = Boolean(entry.assessment_dns[col.id]);
																return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																	className: "py-2 px-2 text-center",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex items-center justify-center gap-1",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "number",
																			min: "0",
																			max: col.max_marks,
																			step: "0.5",
																			disabled: colDns,
																			placeholder: colDns ? "DNS" : "--",
																			"data-mark-entry": "score",
																			onKeyDown: (e) => handleMarkInputEnter(e, "score"),
																			value: colDns ? "" : valStr,
																			onChange: (e) => handleColScoreChange(entry.student_id, col.id, e.target.value),
																			className: `w-14 text-center py-1 px-1 border rounded text-xs font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 ${colDns ? "bg-rose-50 text-rose-400 border-rose-200" : valStr !== "" ? "border-indigo-300 bg-indigo-50/40 text-slate-900" : "border-slate-300 bg-white text-slate-800"}`
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			onClick: () => handleToggleColDns(entry.student_id, col.id),
																			className: `px-1.5 py-1 rounded text-[9px] font-sans font-bold border cursor-pointer transition-colors ${colDns ? "bg-rose-600 text-white border-rose-600" : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-rose-50 hover:text-rose-700"}`,
																			title: `Toggle Did Not Sit for ${col.label}`,
																			children: "DNS"
																		})]
																	})
																}, col.id);
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2 px-2.5 text-center font-bold text-slate-700",
																children: entry.ca_pct !== null ? `${entry.ca_pct}%` : "--"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2 px-3 text-center font-sans",
																children: entry.computed_final !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center justify-center gap-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "font-mono font-bold text-slate-800",
																		children: [entry.computed_final, "%"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: `px-1.5 py-0.5 rounded text-[10px] font-bold ${entry.grade === "1" || entry.grade === "2" ? "bg-emerald-100 text-emerald-800" : entry.grade === "3" || entry.grade === "4" || entry.grade === "5" || entry.grade === "6" ? "bg-blue-100 text-blue-800" : entry.grade === "7" || entry.grade === "8" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"}`,
																		children: ["G", entry.grade]
																	})]
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-slate-300",
																	children: "--"
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
																className: "py-2 px-3 font-sans",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	placeholder: "Optional teacher remark...",
																	"data-mark-entry": "comment",
																	onKeyDown: (e) => handleMarkInputEnter(e, "comment"),
																	value: entry.remarks,
																	onChange: (e) => handleRemarkChange(entry.student_id, e.target.value),
																	className: "w-full py-1 px-2.5 border border-slate-200 rounded text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
																})
															})
														]
													}, entry.student_id);
												})
											})]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-500",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-slate-800",
												children: marksStats.saveableCount
											}),
											" ",
											isAllTestsMatrix ? "pupil multi-test records" : `${targetAssessmentCol?.label} entries`,
											" ",
											"ready for ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-indigo-800",
												children: selectedSubject
											}),
											" (",
											selectedTerm,
											")."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: onClose,
											className: "px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold cursor-pointer transition-colors",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: handleSaveAllRosterMarks,
											disabled: isSubmitting || marksStats.saveableCount === 0,
											className: `flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-bold shadow-md cursor-pointer transition-all ${isSubmitting || marksStats.saveableCount === 0 ? "bg-slate-300 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20"}`,
											children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving Test Marks..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Save & Commit",
												" ",
												isAllTestsMatrix ? "All Tests" : targetAssessmentCol?.label
											] })] })
										})]
									})]
								})
							]
						}),
						activeTab === "multi_subject" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-purple-50/70 border border-purple-200 rounded-xl space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block font-semibold text-slate-700 mb-1",
													children: "1. Target Class Cohort *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: multiClassId,
													onChange: (e) => {
														const nextId = Number(e.target.value);
														setMultiClassId(nextId);
														if (multiRawText) parseMultiSubjectText(multiRawText, nextId, multiMaxMarks);
													},
													className: "px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-purple-500",
													children: classesGroupedBySection.map((grp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
														label: `${grp.division} Section`,
														children: grp.items.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
															value: cls.class_id,
															children: [
																cls.class_name,
																" (",
																cls.section,
																")"
															]
														}, cls.class_id))
													}, grp.division))
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block font-semibold text-slate-700 mb-1",
													children: "2. Academic Term *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: multiTerm,
													onChange: (e) => setMultiTerm(e.target.value),
													className: "px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-purple-500",
													children: availableTerms.map((termOpt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: termOpt,
														children: termOpt
													}, termOpt))
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block font-semibold text-slate-700 mb-1",
													children: "3. Target Test / Assessment *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: multiAssessmentId,
													onChange: (e) => {
														const nextColId = e.target.value;
														setMultiAssessmentId(nextColId);
														const matched = multiAssessmentCols.find((c) => c.id === nextColId);
														const nextMax = matched ? matched.max_marks : 100;
														if (multiRawText) parseMultiSubjectText(multiRawText, multiClassId, nextMax);
													},
													className: "px-3 py-1.5 bg-white border border-purple-300 rounded-lg text-purple-950 font-bold focus:ring-2 focus:ring-purple-500",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "__overall__",
														children: "Overall Final Score (0-100)"
													}), multiAssessmentCols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: col.id,
														children: [
															col.label,
															" (Max ",
															col.max_marks,
															")"
														]
													}, col.id))]
												})] })
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: handleDownloadMultiSubjectTemplate,
													className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-purple-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"Download ",
														multiTargetCol ? `${multiTargetCol.label} ` : "",
														"Matrix (.csv)"
													] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													onClick: () => multiFileInputRef.current?.click(),
													className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200 cursor-pointer transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 text-purple-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload CSV" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "file",
													ref: multiFileInputRef,
													accept: ".csv,.txt",
													onChange: (e) => {
														const file = e.target.files?.[0];
														if (!file) return;
														const reader = new FileReader();
														reader.onload = (evt) => {
															const content = evt.target?.result;
															if (content) {
																setMultiRawText(content);
																parseMultiSubjectText(content, multiClassId, multiMaxMarks);
															}
														};
														reader.readAsText(file);
													},
													className: "hidden"
												})
											]
										})]
									}), QUICK_TEST_PRESETS.some((p) => !multiAssessmentCols.some((c) => c.label.trim().toUpperCase() === p.label)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5 pt-2 border-t border-purple-200/70",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-semibold text-purple-900 mr-1",
											children: [
												"Quick-add test to ",
												multiTerm,
												":"
											]
										}), QUICK_TEST_PRESETS.filter((p) => !multiAssessmentCols.some((c) => c.label.trim().toUpperCase() === p.label)).map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleQuickAddTestColumn(preset.label, preset.max_marks, preset.category, "multi"),
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white hover:bg-purple-100 border border-purple-300 text-purple-800 font-semibold text-[11px] cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												preset.label,
												" (",
												preset.max_marks,
												")"
											] })]
										}, preset.label))]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "font-semibold text-slate-700 flex items-center gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Paste Class Multi-Subject Spreadsheet for",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-purple-800",
													children: multiTargetCol ? `${multiTargetCol.label} (0–${multiMaxMarks})` : "Overall Score (0–100)"
												})
											] })
										}), multiParsedRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold text-purple-700",
											children: [
												multiParsedRows.filter((r) => r.matched).length,
												" pupils matched ·",
												" ",
												multiDetectedSubjects.length,
												" subjects detected"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 5,
										value: multiRawText,
										onChange: (e) => {
											const val = e.target.value;
											setMultiRawText(val);
											parseMultiSubjectText(val, multiClassId, multiMaxMarks);
										},
										placeholder: `Admission No, MATHEMATICS, SCIENCE, ENGLISH, SOCIAL STUDIES\nSTU-2026-0101, ${Math.round(multiMaxMarks * .85)}, ${Math.round(multiMaxMarks * .78)}, ${Math.round(multiMaxMarks * .92)}, ${Math.round(multiMaxMarks * .8)}\nSTU-2026-0102, ${Math.round(multiMaxMarks * .7)}, DNS, ${Math.round(multiMaxMarks * .75)}, ${Math.round(multiMaxMarks * .72)}`,
										className: "w-full p-3 font-mono text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
									})]
								}),
								multiParsedRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-slate-800 text-xs",
											children: [
												"Multi-Subject Preview ·",
												" ",
												multiTargetCol ? `${multiTargetCol.label} (Max ${multiMaxMarks})` : "Overall Final (100)",
												" ",
												"(",
												multiParsedRows.length,
												" rows)"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500",
											children: "Preserves other tests & updates criteria totals automatically"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto max-h-[300px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left border-collapse text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "bg-slate-100 text-slate-700 font-semibold sticky top-0 text-[11px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 w-10 text-center",
														children: "#"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 w-32",
														children: "Adm No"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 min-w-[150px]",
														children: "Student Name"
													}),
													multiDetectedSubjects.map((sub, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-2.5 text-center min-w-[80px]",
														children: sub
													}, sIdx)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-center w-20",
														children: "Avg %"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-center w-20",
														children: "Grade"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-center w-24",
														children: "Status"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-100 font-mono",
												children: multiParsedRows.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: row.matched ? "hover:bg-slate-50/60" : "bg-rose-50/50",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 text-center text-slate-400 font-sans",
															children: idx + 1
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 text-slate-700 font-bold",
															children: row.admission_no
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 font-sans font-semibold text-slate-900",
															children: row.full_name
														}),
														multiDetectedSubjects.map((sub, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-2.5 text-center font-bold",
															children: row.did_not_sit_map[sub] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-sans",
																children: "DNS"
															}) : row.scores[sub] ? row.scores[sub] : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-300",
																children: "--"
															})
														}, sIdx)),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2 px-3 text-center font-bold text-indigo-700",
															children: [row.average, "%"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 text-center font-sans",
															children: row.overallGrade !== "-" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800",
																children: ["Grade ", row.overallGrade]
															}) : "--"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 text-center font-sans",
															children: row.matched ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Matched" })]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800",
																title: row.mismatchReason || "Unmatched",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.mismatchReason ? "Blocked" : "Unmatched" })
															})
														})
													]
												}, idx))
											})]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-500",
										children: [
											multiParsedRows.filter((r) => r.matched).length,
											" pupils matched across",
											" ",
											multiDetectedSubjects.length,
											" subjects",
											multiTargetCol ? ` for ${multiTargetCol.label}` : "",
											"."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: onClose,
											className: "px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold cursor-pointer transition-colors",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: handleSaveMultiSubjectMarks,
											disabled: isSubmitting || multiParsedRows.filter((r) => r.matched).length === 0,
											className: `flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-bold shadow-md cursor-pointer transition-all ${isSubmitting || multiParsedRows.filter((r) => r.matched).length === 0 ? "bg-slate-300 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-500 shadow-purple-600/20"}`,
											children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving All Subjects..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Save Multi-Subject",
												" ",
												multiTargetCol ? multiTargetCol.label : "Marks"
											] })] })
										})]
									})]
								})
							]
						}),
						activeTab === "pupils" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block font-semibold text-slate-700",
											children: "Assign Enrolled Pupils To Cohort Class * (Section Partitioned)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: pupilsTargetClassId,
											onChange: (e) => handlePupilsClassChange(Number(e.target.value)),
											className: "px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500",
											children: classesGroupedBySection.map((grp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
												label: `${grp.division} Section`,
												children: grp.items.map((cls) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: cls.class_id,
													children: [
														cls.class_name,
														" (",
														cls.section,
														") · Room ",
														cls.room_number || "101"
													]
												}, cls.class_id))
											}, grp.division))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: handleExportCurrentClassPupils,
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-300 cursor-pointer transition-colors",
												title: "Export current class pupils in the exact canonical CSV format used for bulk import",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export Class (.csv)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: handleLoadSamplePupils,
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Sample Pupils" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: handleDownloadPupilsTemplate,
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200 cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download Template (.csv)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => pupilsFileInputRef.current?.click(),
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold cursor-pointer transition-colors shadow-2xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload CSV File" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												ref: pupilsFileInputRef,
												accept: ".csv,.txt",
												onChange: handlePupilsFileUpload,
												className: "hidden"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "font-semibold text-slate-700 flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Paste Pupil Roster Data (Same 10-Column Format as Export)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-500 font-mono",
												children: CANONICAL_PUPILS_CSV_HEADERS.join(", ")
											})]
										}), parsedPupils.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold text-emerald-700",
											children: [
												parsedPupils.filter((p) => p.isValid).length,
												" valid ·",
												" ",
												parsedPupils.filter((p) => !p.isValid).length,
												" blocked/invalid"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 5,
										value: pupilsRawText,
										onChange: handlePupilsTextChange,
										placeholder: `${CANONICAL_PUPILS_CSV_HEADERS.join(",")}\nSTU-2026-0201,Mutale,Mwamba,Male,2010-03-12,SECONDARY,${formatClassLabelForCsv(classes.find((c) => c.class_id === pupilsTargetClassId)) || "FORM 2 (Green)"},Joseph Mwamba,mutale.mwamba@student.edu,+260 97 1234567 / Downtown`,
										className: "w-full p-3 font-mono text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
									})]
								}),
								parsedPupils.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-slate-800 text-xs",
											children: [
												"Enrollment Roster Preview (",
												parsedPupils.length,
												" records parsed)"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500",
											children: "Enforces Section & Class isolation automatically"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto max-h-[300px]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left border-collapse text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "bg-slate-100 text-slate-700 font-semibold sticky top-0 text-[11px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3 w-10 text-center",
														children: "#"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3",
														children: "Admission No"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3",
														children: "Pupil Full Name"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3",
														children: "Gender / DOB"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3",
														children: "Section · Class"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3",
														children: "Guardian & Email"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2 px-3 text-center",
														children: "Validation"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-100",
												children: parsedPupils.map((pupil, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: pupil.isValid ? "hover:bg-slate-50/60" : "bg-rose-50/60",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 text-center text-slate-400",
															children: idx + 1
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 font-mono text-indigo-700 font-medium",
															children: pupil.admission_no
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2 px-3 font-semibold text-slate-900",
															children: [
																pupil.first_name,
																" ",
																pupil.last_name
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2 px-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: pupil.gender }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "font-mono text-[10px] text-slate-500",
																children: pupil.dob
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2 px-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-[10px] font-bold text-indigo-700 uppercase",
																children: pupil.section_name || "SECTION"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-[11px] font-medium text-slate-700",
																children: pupil.class_name
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2 px-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-slate-700",
																children: pupil.parent_name || "Guardian"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "font-mono text-[10px] text-slate-500",
																children: pupil.email
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2 px-3 text-center",
															children: pupil.isValid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ready" })]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 max-w-[200px] truncate",
																title: pupil.message,
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pupil.message })
															})
														})
													]
												}, idx))
											})]
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs text-slate-500",
										children: [parsedPupils.filter((p) => p.isValid).length, " ready to enroll in target class."]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: onClose,
											className: "px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold cursor-pointer transition-colors",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: handleExecutePupilsImport,
											disabled: isSubmitting || parsedPupils.filter((p) => p.isValid).length === 0,
											className: `flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-bold shadow-md cursor-pointer transition-all ${isSubmitting || parsedPupils.filter((p) => p.isValid).length === 0 ? "bg-slate-300 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20"}`,
											children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enrolling Pupils..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Enroll All ",
												parsedPupils.filter((p) => p.isValid).length,
												" Pupils"
											] })] })
										})]
									})]
								})
							]
						}),
						activeTab === "exams" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full sm:w-auto min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block font-semibold text-slate-700 mb-1",
												children: "Select Scheduled Examination *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: selectedScheduleExamId,
												onChange: (e) => setSelectedScheduleExamId(Number(e.target.value)),
												className: "w-full sm:w-auto sm:min-w-[280px] max-w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-blue-500",
												children: allExams.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: ex.exam_id,
													children: [
														ex.title,
														" · ",
														ex.subject,
														" (",
														ex.class_name || "Class",
														") · Max ",
														ex.total_marks,
														" pts"
													]
												}, ex.exam_id))
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-500 block",
												children: "Total Scheduled Exams"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-slate-800 text-sm",
												children: [allExams.length, " in registry"]
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "font-semibold text-slate-700",
											children: [
												"Paste Candidate Exam Marks (e.g. ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Admission No, Marks, Remarks" }),
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => {
												const ex = allExams.find((e) => e.exam_id === selectedScheduleExamId);
												const sampleText = allStudents.filter((s) => s.class_id === ex?.class_id).slice(0, 5).map((s, idx) => `${s.admission_no}, ${80 - idx * 5}, Well prepared`).join("\n");
												setExamMarksRawText(sampleText);
											},
											className: "text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer",
											children: "Load Sample Roster Candidates"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 6,
										value: examMarksRawText,
										onChange: (e) => setExamMarksRawText(e.target.value),
										placeholder: `STU-2026-0101, 85, Excellent mathematical reasoning\nSTU-2026-0102, 72, Good attempt\nSTU-2026-0103, 58, Solid foundational knowledge`,
										className: "w-full p-3 font-mono text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
									})]
								}),
								examImportResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-bold text-slate-800",
										children: [
											"Import Summary: ",
											examImportResult.imported,
											" candidate marks processed"
										]
									}), examImportResult.errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-rose-700 space-y-0.5 max-h-24 overflow-y-auto",
										children: examImportResult.errors.map((err, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["• ", err] }, i))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-end gap-3 pt-3 border-t border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: onClose,
										className: "px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-100 font-semibold cursor-pointer transition-colors",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleExecuteExamMarksImport,
										disabled: isSubmitting || !examMarksRawText.trim(),
										className: `flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-bold shadow-md cursor-pointer transition-all ${isSubmitting || !examMarksRawText.trim() ? "bg-slate-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 shadow-blue-600/20"}`,
										children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Importing Exam Marks..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import Exam Marks" })] })
									})]
								})
							]
						})
					]
				})
			]
		})
	});
};
//#endregion
export { BulkUploadHubModal, generateCanonicalPupilsCsvTemplate as a, exportClassMasterSpreadsheetCsv as c, exportSingleSubjectResultsCsv as d, formatClassLabelForCsv as i, exportDetailedEnteredResultsCsv as l, CANONICAL_PUPILS_CSV_HEADERS as n, parsePupilsCsvImport as o, exportPupilsCsv as r, exportCbtExamResultsCsv as s, handleMarkInputEnter as t, exportMultiSubjectLearnerResultsCsv as u };
