import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { t as Sparkles } from "./sparkles-CEcKi49E.js";
import { B as useAuth, C as Eye, O as CircleCheck, R as ArrowRight, V as require_jsx_runtime, g as Lock, k as CircleAlert, kt as require_react, l as ShieldCheck, w as EyeOff, y as KeyRound } from "./index-CQxmBvlm.js";
//#region src/components/modals/FirstLoginPasswordModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FirstLoginPasswordModal = () => {
	const { currentUser, changePassword, dismissFirstLoginPrompt } = useAuth();
	const [selectedOption, setSelectedOption] = (0, import_react.useState)("choose");
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("password123");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [showPass, setShowPass] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [successMsg, setSuccessMsg] = (0, import_react.useState)(null);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const handleChangeSubmit = async (e) => {
		e.preventDefault();
		setErrorMsg(null);
		setSuccessMsg(null);
		if (!currentPassword.trim()) {
			setErrorMsg("Please enter your current starter password.");
			return;
		}
		if (!newPassword || newPassword.trim().length < 6) {
			setErrorMsg("New password must be at least 6 characters long.");
			return;
		}
		if (newPassword === currentPassword) {
			setErrorMsg("Please choose a different password from your current password.");
			return;
		}
		if (newPassword !== confirmPassword) {
			setErrorMsg("New password and confirmation do not match.");
			return;
		}
		setIsSubmitting(true);
		try {
			const res = await changePassword(currentPassword, newPassword);
			if (!res.success) setErrorMsg(res.message);
			else {
				setSuccessMsg(res.message || "Password updated successfully! Entering portal...");
				setTimeout(() => {
					dismissFirstLoginPrompt(false);
				}, 1100);
			}
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleKeepCurrent = async () => {
		setIsSubmitting(true);
		try {
			await dismissFirstLoginPrompt(true);
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-lg my-8 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 py-5 bg-gradient-to-r from-[#162744] to-indigo-900 text-white border-b-4 border-amber-400",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-300 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-bold uppercase tracking-widest text-amber-300 block",
							children: "First-Time Sign-In Security Options"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-extrabold text-base text-white leading-snug",
							children: ["Welcome, @", currentUser?.username]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-200 mt-0.5 capitalize",
							children: ["Account Role: ", currentUser?.role?.replace(/_/g, " ")]
						})
					] })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-4 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 bg-indigo-50/80 border border-indigo-200 rounded-xl text-indigo-950 leading-relaxed",
						children: [
							"This is your first time signing in to the portal. Choose whether you would like to",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "change your starter password now" }),
							" for stronger account security, or",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "keep your current password" }),
							" and continue straight to your dashboard."
						]
					}),
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-rose-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5 text-rose-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
					}),
					successMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2 text-emerald-800 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMsg })]
					}),
					selectedOption === "choose" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedOption("change"),
							disabled: isSubmitting,
							className: "w-full p-4 rounded-xl border-2 border-indigo-600 bg-indigo-50/70 hover:bg-indigo-100/80 text-left transition flex items-center justify-between gap-3 cursor-pointer shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2 rounded-lg bg-indigo-600 text-white shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-slate-900 text-sm",
									children: "Option 1: Change My Password Now"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-slate-600 text-[11px] mt-0.5",
									children: "Recommended — replace the default starter password with your own private password."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-indigo-600 shrink-0" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleKeepCurrent(),
							disabled: isSubmitting,
							className: "w-full p-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-left transition flex items-center justify-between gap-3 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2 rounded-lg bg-slate-100 text-slate-700 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-slate-900 text-sm",
									children: "Option 2: Keep Current Password & Continue"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-slate-500 text-[11px] mt-0.5",
									children: "Proceed to your dashboard now. You can still change your password anytime from the top menu."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 text-slate-400 shrink-0" })]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleChangeSubmit,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block font-semibold text-slate-700 mb-1",
								children: "Current Password *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPass ? "text" : "password",
										required: true,
										value: currentPassword,
										onChange: (e) => setCurrentPassword(e.target.value),
										placeholder: "Enter current starter password",
										className: "w-full pl-9 pr-10 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPass(!showPass),
										className: "absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer",
										children: showPass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block font-semibold text-slate-700 mb-1",
								children: "New Private Password *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPass ? "text" : "password",
									required: true,
									value: newPassword,
									onChange: (e) => setNewPassword(e.target.value),
									placeholder: "At least 6 characters",
									className: "w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block font-semibold text-slate-700 mb-1",
								children: "Confirm New Password *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPass ? "text" : "password",
									required: true,
									value: confirmPassword,
									onChange: (e) => setConfirmPassword(e.target.value),
									placeholder: "Re-enter new password",
									className: "w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleKeepCurrent(),
									disabled: isSubmitting,
									className: "px-3 py-2 text-slate-600 hover:text-slate-900 font-semibold rounded-lg hover:bg-slate-100 cursor-pointer",
									children: "Skip & Keep Current Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setErrorMsg(null);
											setSelectedOption("choose");
										},
										className: "px-3 py-2 text-slate-600 hover:text-slate-900 font-semibold rounded-lg hover:bg-slate-100 cursor-pointer",
										children: "Back"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: isSubmitting,
										className: "flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm cursor-pointer disabled:opacity-60 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmitting ? "Saving..." : "Save New Password" })]
									})]
								})]
							})
						]
					})
				]
			})]
		})
	});
};
//#endregion
export { FirstLoginPasswordModal };
