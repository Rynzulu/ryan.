import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { B as useAuth, R as ArrowRight, V as require_jsx_runtime, W as dbStore, a as User, b as GraduationCap, d as Search, kt as require_react, n as X } from "./index-CQxmBvlm.js";
//#region src/components/search/GlobalSearchModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var GlobalSearchModal = ({ onClose, onSelectStudent, onSelectTeacher }) => {
	const { currentRole, teacherProfile } = useAuth();
	const [query, setQuery] = (0, import_react.useState)("");
	const isTeacherScoped = currentRole === "teacher";
	const teacherAllowedClasses = isTeacherScoped && teacherProfile ? dbStore.getTeacherClasses(teacherProfile.teacher_id) : [];
	const teacherAllowedClassIds = new Set(teacherAllowedClasses.map((c) => Number(c.class_id)));
	const teacherAllowedDivisions = new Set(isTeacherScoped && teacherProfile ? dbStore.getTeacherAssignedDivisions(teacherProfile.teacher_id) : []);
	const students = isTeacherScoped ? teacherProfile ? dbStore.getTeacherStudents(teacherProfile.teacher_id) : [] : dbStore.getStudents();
	const teachers = dbStore.getTeachers().filter((t) => {
		if (!isTeacherScoped) return true;
		if (!teacherProfile) return false;
		if (teacherProfile.section_division === "ALL") return true;
		if (t.teacher_id === teacherProfile.teacher_id) return true;
		if (t.section_division === "ALL") return true;
		if (dbStore.getTeacherAssignedDivisions(t.teacher_id).some((d) => teacherAllowedDivisions.has(d))) return true;
		return Boolean(teacherProfile.section_division && t.section_division === teacherProfile.section_division);
	});
	const materials = dbStore.getLearningMaterials().filter((m) => {
		if (!isTeacherScoped) return true;
		if (!teacherProfile) return false;
		if (m.teacher_id === teacherProfile.teacher_id && teacherAllowedClassIds.size > 0) return true;
		return m.class_id ? teacherAllowedClassIds.has(Number(m.class_id)) : false;
	});
	const q = query.trim().toLowerCase();
	const filteredStudents = q ? students.filter((s) => (s.first_name || "").toLowerCase().includes(q) || (s.last_name || "").toLowerCase().includes(q) || (s.admission_no || "").toLowerCase().includes(q) || s.email && s.email.toLowerCase().includes(q) || s.class_name && s.class_name.toLowerCase().includes(q)) : [];
	const filteredTeachers = q ? teachers.filter((t) => (t.first_name || "").toLowerCase().includes(q) || (t.last_name || "").toLowerCase().includes(q) || (t.subject || "").toLowerCase().includes(q) || t.email && t.email.toLowerCase().includes(q)) : [];
	const filteredMaterials = q ? materials.filter((m) => (m.title || "").toLowerCase().includes(q) || (m.subject || "").toLowerCase().includes(q) || (m.description || "").toLowerCase().includes(q) || (m.teacher_name || "").toLowerCase().includes(q)) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/50 backdrop-blur-xs",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center px-4 py-3 border-b border-slate-200",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-5 h-5 text-slate-400 mr-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						autoFocus: true,
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search students, teachers, admission IDs, subjects...",
						className: "w-full text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1 text-slate-400 hover:text-slate-600 rounded",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-96 overflow-y-auto p-3 text-xs",
				children: [
					!query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "py-8 text-center text-slate-400",
						children: "Type a name, admission number (e.g. STU-2024-001), or department to find records."
					}),
					query && filteredStudents.length === 0 && filteredTeachers.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-8 text-center text-slate-400",
						children: [
							"No student or faculty records match \"",
							query,
							"\"."
						]
					}),
					filteredStudents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 block mb-1",
							children: [
								"Students (",
								filteredStudents.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1",
							children: filteredStudents.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									if (onSelectStudent) onSelectStudent(s);
									onClose();
								},
								className: "flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-semibold text-slate-900 text-sm",
										children: [
											s.first_name,
											" ",
											s.last_name
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-slate-500 text-[11px]",
										children: [
											s.admission_no,
											" · ",
											s.class_name,
											" ",
											s.section,
											" · ",
											s.email
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-slate-400" })]
							}, s.student_id))
						})]
					}),
					filteredTeachers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 block mb-1",
						children: [
							"Faculty & Teachers (",
							filteredTeachers.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1",
						children: filteredTeachers.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => {
								if (onSelectTeacher) onSelectTeacher(t);
								onClose();
							},
							className: "flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-semibold text-slate-900 text-sm",
									children: [
										t.first_name,
										" ",
										t.last_name
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-slate-500 text-[11px]",
									children: [
										"Department: ",
										t.subject,
										" · ",
										t.phone,
										" · ",
										t.email
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-slate-400" })]
						}, t.teacher_id))
					})] }),
					filteredMaterials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 block mb-1",
							children: [
								"Homework, Notes & Documents (",
								filteredMaterials.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1",
							children: filteredMaterials.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => onClose(),
								className: "flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center font-bold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold text-slate-900 text-sm",
										children: m.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-slate-500 text-[11px]",
										children: [
											m.subject,
											" · ",
											m.type.replace("_", " "),
											" · ",
											m.class_name || "Enrolled Class",
											" · By ",
											m.teacher_name
										]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-slate-400" })]
							}, m.material_id))
						})]
					})
				]
			})]
		})
	});
};
//#endregion
export { GlobalSearchModal };
