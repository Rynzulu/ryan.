import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { a as LoaderCircle, o as ArrowLeft, t as downloadElementAsPdf } from "./pdfGenerator-zha1IjYj.js";
import { t as Download } from "./download-D7dKJ3KD.js";
import { t as UtensilsCrossed } from "./utensils-crossed-CKKCprEJ.js";
import { B as useAuth, D as CreditCard, V as require_jsx_runtime, W as dbStore, kt as require_react, l as ShieldCheck, m as Printer, n as X, z as createLucideIcon } from "./index-CQxmBvlm.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bed = createLucideIcon("bed", [
	["path", {
		d: "M2 4v16",
		key: "vw9hq8"
	}],
	["path", {
		d: "M2 8h18a2 2 0 0 1 2 2v10",
		key: "1dgv2r"
	}],
	["path", {
		d: "M2 17h20",
		key: "18nfp3"
	}],
	["path", {
		d: "M6 8v9",
		key: "1yriud"
	}]
]);
//#endregion
//#region src/components/modals/PrintableIDCardsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PrintableIDCardsModal = ({ initialClassId, initialStudentId, onClose }) => {
	const { currentRole, teacherProfile } = useAuth();
	const classes = (0, import_react.useMemo)(() => {
		if (currentRole === "teacher") return teacherProfile ? dbStore.getTeacherClasses(teacherProfile.teacher_id) : [];
		return dbStore.getClasses();
	}, [currentRole, teacherProfile]);
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)(() => {
		if (initialClassId && classes.some((c) => c.class_id === initialClassId)) return initialClassId;
		return "all";
	});
	const students = (0, import_react.useMemo)(() => {
		if (currentRole === "teacher") return teacherProfile ? dbStore.getTeacherStudents(teacherProfile.teacher_id) : [];
		return dbStore.getStudents();
	}, [currentRole, teacherProfile]);
	const [isDownloading, setIsDownloading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onClose]);
	const systemInfo = dbStore.getSystemInfo();
	const campus = dbStore.getActiveCampus();
	const schoolName = campus?.name || systemInfo.school_name || "KATETE BOARDING SECONDARY SCHOOL";
	const motto = campus?.motto || systemInfo.motto || "Strive for Excellence and Moral Integrity";
	const academicYear = systemInfo.academic_year || "2025-2026";
	const logoUrl = campus?.logo_url || systemInfo.logo_url;
	const filteredStudents = students.filter((s) => {
		if (initialStudentId) return s.student_id === initialStudentId;
		if (selectedClassId === "all") return true;
		return s.class_id === selectedClassId;
	});
	const handlePrint = () => {
		window.print();
	};
	const handleDownloadPdf = async () => {
		const gridEl = document.querySelector(".printable-id-cards-grid");
		if (!gridEl) return;
		setIsDownloading(true);
		try {
			const filename = `Student_ID_Cards_Batch_(${filteredStudents.length}_Learners).pdf`;
			await downloadElementAsPdf(gridEl, filename);
		} catch (e) {
			console.error("ID cards PDF error:", e);
		} finally {
			setIsDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		className: "fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 printable-modal-overlay",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden printable-modal-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "print:hidden shrink-0 p-3 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onClose,
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back / Exit" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-5 h-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-w-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-sm sm:text-base font-bold text-slate-900 flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student ID & Meal Badge Card Sheets" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 text-[10px] font-mono bg-indigo-100 text-indigo-800 rounded font-bold",
										children: "A4 BATCH"
									})]
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedClassId,
								onChange: (e) => setSelectedClassId(e.target.value === "all" ? "all" : Number(e.target.value)),
								className: "text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "all",
									children: [
										"All Classes (",
										students.length,
										" Learners)"
									]
								}), classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.class_id,
									children: [
										c.class_name,
										" ",
										c.section
									]
								}, c.class_id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleDownloadPdf,
								disabled: isDownloading,
								className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer",
								children: [isDownloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDownloading ? "Generating..." : "Download PDF Badges" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handlePrint,
								className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print Badge Sheets" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: onClose,
								className: "p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 print:bg-white print:p-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "printable-id-cards-grid grid grid-cols-1 md:grid-cols-2 gap-4 print:gap-3 max-w-4xl mx-auto bg-white p-4 rounded-xl",
						children: filteredStudents.map((st) => {
							const cls = classes.find((c) => c.class_id === st.class_id);
							const hostelAlloc = dbStore.getHostelAllocations().find((h) => h.student_id === st.student_id);
							const mealCard = dbStore.getMealCards().find((m) => m.student_id === st.student_id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white border border-slate-300 rounded-xl overflow-hidden shadow-xs print:shadow-none print:border-slate-800 print:break-inside-avoid relative flex flex-col justify-between",
								style: { minHeight: "230px" },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between border-b border-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: logoUrl,
												alt: "Crest",
												className: "w-6 h-6 object-contain rounded bg-white p-0.5"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-6 h-6 rounded bg-indigo-500 text-white text-[10px] font-black flex items-center justify-center",
												children: "KB"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-[11px] uppercase tracking-wide leading-tight line-clamp-1",
												children: schoolName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[9px] text-slate-300 italic leading-none line-clamp-1",
												children: [
													"“",
													motto,
													"”"
												]
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-mono font-bold bg-slate-800 text-indigo-300 px-1.5 py-0.5 rounded border border-slate-700 shrink-0",
											children: "ID CARD"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 flex gap-3.5 items-start flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-20 h-24 rounded-lg bg-slate-100 border border-slate-300 flex flex-col items-center justify-center shrink-0 relative overflow-hidden",
											children: [st.passport_photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: st.passport_photo_url,
												alt: `${st.first_name} ${st.last_name}`,
												className: "w-full h-full object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm uppercase",
												children: [st.first_name[0], st.last_name[0]]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[8px] font-semibold text-slate-400 mt-1 uppercase",
												children: "Official Photo"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute bottom-0 inset-x-0 bg-slate-900/90 text-white text-[7px] text-center py-0.5 font-bold uppercase tracking-wider",
												children: st.gender
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 space-y-1 text-slate-800",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "font-extrabold text-[13px] text-slate-950 uppercase leading-snug",
													children: [
														st.first_name,
														" ",
														st.last_name
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] font-mono font-bold text-indigo-700",
													children: st.admission_no
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px] pt-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-400 font-medium",
															children: "Class: "
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-slate-800 uppercase font-semibold",
															children: cls ? `${cls.class_name} ${cls.section}` : "Unassigned"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-400 font-medium",
															children: "DOB: "
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-slate-800 font-mono",
															children: st.dob || "2010-01-01"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-400 font-medium",
															children: "Blood: "
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-slate-800 font-bold",
															children: st.blood_group || "O+"
														})] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-slate-400 font-medium",
															children: "Session: "
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-slate-800 font-mono",
															children: academicYear
														})] })
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5 pt-1.5",
													children: [hostelAlloc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-[8.5px] bg-blue-50 text-blue-800 border border-blue-200 px-1.5 py-0.5 rounded font-semibold",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bed, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															hostelAlloc.block_name,
															" (",
															hostelAlloc.room_number,
															"/",
															hostelAlloc.bed_number,
															")"
														] })]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[8.5px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium",
														children: "Day Scholar"
													}), mealCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-[8.5px] bg-orange-50 text-orange-800 border border-orange-200 px-1.5 py-0.5 rounded font-semibold",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UtensilsCrossed, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [mealCard.meal_plan.split(" ")[0], " Meal Pass"] })]
													}) : null]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-slate-50 border-t border-slate-200 px-3.5 py-1.5 flex items-center justify-between text-[8px] text-slate-500 font-mono",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 font-sans",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OFFICIAL VALID IDENTIFICATION · PROPERTY OF ACADEMY" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono tracking-widest text-[9px] font-bold text-slate-800",
											children: ["||| | | |||| | ||| ", st.student_id.toString().padStart(4, "0")]
										})]
									})
								]
							}, st.student_id);
						})
					}), filteredStudents.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center py-12 text-slate-400 text-xs",
						children: "No student records found for the selected filter."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "print:hidden shrink-0 p-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						"Showing ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: filteredStudents.length }),
						" learner badges."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handlePrint,
							className: "flex items-center gap-1 text-indigo-600 font-bold hover:text-indigo-800 cursor-pointer px-2 py-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print (Ctrl+P)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onClose,
							className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back / Exit" })]
						})]
					})]
				})
			]
		})
	});
};
//#endregion
export { PrintableIDCardsModal, Bed as t };
