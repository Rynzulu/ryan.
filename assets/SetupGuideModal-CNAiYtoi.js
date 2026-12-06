import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { t as Check } from "./check-Cb0lU4sf.js";
import { t as Copy } from "./copy-CqDeXvJy.js";
import { t as Download } from "./download-D7dKJ3KD.js";
import { t as Server } from "./server-C44lBqnJ.js";
import { P as BookOpen, T as Database, V as require_jsx_runtime, kt as require_react, n as X, z as createLucideIcon } from "./index-CQxmBvlm.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Terminal = createLucideIcon("terminal", [["path", {
	d: "M12 19h8",
	key: "baeox8"
}], ["path", {
	d: "m4 17 6-6-6-6",
	key: "1yngyt"
}]]);
//#endregion
//#region src/components/setup/SetupGuideModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SetupGuideModal = ({ onClose }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("sql");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const sampleSqlSnippet = `-- ========================================================
-- SCHOOL MANAGEMENT SYSTEM (SMS) - MySQL 8.0 DDL
-- Engine: InnoDB | Charset: utf8mb4 | Collation: utf8mb4_unicode_ci
-- ========================================================
CREATE DATABASE IF NOT EXISTS \`school_management_db\`
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`school_management_db\`;

CREATE TABLE \`users\` (
  \`id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`username\` VARCHAR(60) NOT NULL UNIQUE,
  \`password_hash\` VARCHAR(255) NOT NULL,
  \`role\` ENUM('admin', 'teacher', 'student', 'parent') NOT NULL DEFAULT 'student',
  \`email\` VARCHAR(120) NOT NULL UNIQUE,
  \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`),
  KEY \`idx_users_role\` (\`role\`)
) ENGINE=InnoDB;

CREATE TABLE \`students\` (
  \`student_id\` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  \`user_id\` INT UNSIGNED NOT NULL UNIQUE,
  \`first_name\` VARCHAR(60) NOT NULL,
  \`last_name\` VARCHAR(60) NOT NULL,
  \`gender\` ENUM('Male', 'Female', 'Other') NOT NULL,
  \`dob\` DATE NOT NULL,
  \`class_id\` INT UNSIGNED DEFAULT NULL,
  \`parent_id\` INT UNSIGNED DEFAULT NULL,
  \`admission_no\` VARCHAR(40) NOT NULL UNIQUE,
  PRIMARY KEY (\`student_id\`),
  CONSTRAINT \`fk_students_user\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\` (\`id\`) ON DELETE CASCADE,
  CONSTRAINT \`fk_students_class\` FOREIGN KEY (\`class_id\`) REFERENCES \`classes\` (\`class_id\`) ON DELETE SET NULL,
  CONSTRAINT \`fk_students_parent\` FOREIGN KEY (\`parent_id\`) REFERENCES \`users\` (\`id\`) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Complete tables included in schema.sql:
-- teachers, classes, attendance, marks, fees, subject_assignments, timetable`;
	const copyToClipboard = (text) => {
		navigator.clipboard.writeText(text);
		setCopied(true);
		setTimeout(() => setCopied(false), 2e3);
	};
	const handleDownloadSchema = async () => {
		let sqlContent = sampleSqlSnippet;
		try {
			const res = await fetch("/schema.sql", { cache: "no-store" });
			if (res.ok) {
				const text = await res.text();
				if (text && !text.trim().startsWith("<") && text.toUpperCase().includes("CREATE TABLE")) sqlContent = text;
			}
		} catch {}
		const blob = new Blob([sqlContent], { type: "application/sql;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const element = document.createElement("a");
		element.setAttribute("href", url);
		element.setAttribute("download", "schema.sql");
		document.body.appendChild(element);
		element.click();
		document.body.removeChild(element);
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-4xl my-8 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-900 text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-5 h-5 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold text-base",
							children: "MySQL Architecture & Local Deployment Guide"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400",
							children: "Step-by-step instructions for importing database & running backend"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1.5 text-slate-400 hover:text-white rounded",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 sm:px-6 gap-2 text-xs font-medium whitespace-nowrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("sql"),
							className: `py-3 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === "sql" ? "border-indigo-600 text-indigo-600 font-semibold" : "border-transparent text-slate-600 hover:text-slate-900"}`,
							children: "schema.sql DDL Script"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("phpmyadmin"),
							className: `py-3 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === "phpmyadmin" ? "border-indigo-600 text-indigo-600 font-semibold" : "border-transparent text-slate-600 hover:text-slate-900"}`,
							children: "phpMyAdmin Import"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("workbench"),
							className: `py-3 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === "workbench" ? "border-indigo-600 text-indigo-600 font-semibold" : "border-transparent text-slate-600 hover:text-slate-900"}`,
							children: "MySQL Workbench"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("php_pdo"),
							className: `py-3 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === "php_pdo" ? "border-indigo-600 text-indigo-600 font-semibold" : "border-transparent text-slate-600 hover:text-slate-900"}`,
							children: "PHP (PDO) Backend"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("docker"),
							className: `py-3 px-3 border-b-2 transition-colors cursor-pointer ${activeTab === "docker" ? "border-indigo-600 text-indigo-600 font-semibold" : "border-transparent text-slate-600 hover:text-slate-900"}`,
							children: "Docker Compose"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 max-h-[65vh] overflow-y-auto text-xs space-y-4",
					children: [
						activeTab === "sql" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-600 font-medium",
									children: "Complete DDL with Primary Keys, Foreign Keys, Indexes, and Demo Seed Data"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => copyToClipboard(sampleSqlSnippet),
										className: "flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium",
										children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "Copied!" : "Copy SQL" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: handleDownloadSchema,
										className: "flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Download schema.sql" })]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								className: "p-4 bg-slate-950 text-slate-200 rounded-lg font-mono text-[11px] leading-relaxed overflow-x-auto border border-slate-800",
								children: sampleSqlSnippet
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-900 text-xs mt-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Password Note:" }),
									" Default user accounts are pre-hashed using PHP/bcrypt cost factor 10. The plaintext password for all initial demo accounts (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "admin"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "dr_morrison"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "liam_walker"
									}),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: "parent_walker"
									}),
									") is ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono",
										children: "password123"
									}),
									"."
								]
							})
						] }),
						activeTab === "phpmyadmin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-slate-900",
								children: "How to Import schema.sql in phpMyAdmin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "list-decimal pl-5 space-y-2 text-slate-700",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Open your local environment control panel (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "XAMPP, WAMP, or MAMP" }),
										") and start ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Apache" }),
										" and ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "MySQL" }),
										"."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Navigate to ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "bg-slate-100 px-1 py-0.5 rounded font-mono text-indigo-700",
											children: "http://localhost/phpmyadmin"
										}),
										" in your web browser."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Click on ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "New" }),
										" in the left database tree to create a database."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Enter Database name: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono font-bold",
											children: "school_management_db"
										}),
										", select Collation ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono",
											children: "utf8mb4_unicode_ci"
										}),
										", and click ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Create" }),
										"."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Select ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono",
											children: "school_management_db"
										}),
										" from the left sidebar."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Click on the ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Import" }),
										" tab in the top navigation menu."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Under ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "File to import" }),
										", click ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Choose File" }),
										" and select ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono",
											children: "schema.sql"
										}),
										" from this repository."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"Ensure the format is set to ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SQL" }),
										" and click the ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Import" }),
										" button at the bottom of the page."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Once completed, you will see a green success message with 9 tables created and populated." })
								]
							})]
						}),
						activeTab === "workbench" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: "How to Import schema.sql in MySQL Workbench"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "list-decimal pl-5 space-y-2 text-slate-700",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Launch ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "MySQL Workbench" }),
											" and open your local database connection (",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "localhost:3306"
											}),
											")."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Go to the top menu and select ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "File" }),
											" → ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Open SQL Script..." }),
											" (or press ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "Ctrl+Shift+O"
											}),
											" / ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "Cmd+Shift+O"
											}),
											")."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Browse and select the ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono font-bold",
												children: "schema.sql"
											}),
											" file."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Click the ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Execute (Yellow Lightning Bolt)" }),
											" icon on the query editor toolbar to run the script."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"In the left ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "SCHEMAS" }),
											" panel, right-click and click ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Refresh All" }),
											"."
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"Expand ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "school_management_db"
											}),
											" to inspect tables: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
												className: "font-mono",
												children: "users, students, teachers, classes, attendance, marks, fees, subject_assignments, timetable"
											}),
											"."
										] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 p-3 bg-slate-100 rounded-lg border border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold block text-slate-800 mb-1",
										children: "Terminal Alternative (MySQL CLI):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "block bg-slate-900 text-emerald-400 p-2 rounded font-mono text-[11px]",
										children: "mysql -u root -p < schema.sql"
									})]
								})
							]
						}),
						activeTab === "php_pdo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: "PHP PDO Backend Architecture"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-slate-600",
									children: [
										"The PHP backend code is pre-packaged in the ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono bg-slate-100 px-1 py-0.5 rounded",
											children: "backend-php/"
										}),
										" directory with secure PDO prepared statements, UTF8MB4 charset, and RBAC controllers."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-slate-950 text-slate-200 rounded-lg font-mono text-[11px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-slate-400",
											children: "// backend-php/config/Database.php snippet:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1",
											children: "$dsn = \"mysql:host=127.0.0.1;port=3306;dbname=school_management_db;charset=utf8mb4\";"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "$options = [" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "\xA0\xA0PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION," }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "\xA0\xA0PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC," }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "\xA0\xA0PDO::ATTR_EMULATE_PREPARES => false" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "];" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "$pdo = new PDO($dsn, 'root', '', $options);" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 border border-slate-200 rounded-lg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-800 block mb-1",
											children: "REST API Endpoints:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "space-y-1 text-slate-600 font-mono text-[10px]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "POST /backend-php/api/auth.php (login/logout)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GET,POST /backend-php/api/students.php" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GET,POST /backend-php/api/teachers.php" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GET,POST /backend-php/api/attendance.php" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GET,POST /backend-php/api/marks.php" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GET,POST /backend-php/api/fees.php" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "GET /backend-php/api/backup.php" })
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 border border-slate-200 rounded-lg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-800 block mb-1",
											children: "Local Placement:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-600 text-[11px]",
											children: [
												"Place the project inside ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "htdocs/school-management/"
												}),
												" or configure an Apache VirtualHost pointing to the project root."
											]
										})]
									})]
								})
							]
						}),
						activeTab === "docker" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: "One-Command Docker Spin-up"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-slate-600",
									children: [
										"A complete ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "font-mono bg-slate-100 px-1 py-0.5 rounded",
											children: "docker-compose.yml"
										}),
										" file is provided in the repository root. Run the command below to start MySQL 8.0, phpMyAdmin, and the web container:"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "p-3 bg-slate-900 text-emerald-400 rounded-lg font-mono text-xs",
									children: "docker-compose up -d"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 text-slate-700",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "MySQL 8.0:" }),
												" Running on ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "localhost:3306"
												}),
												" (user: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "root"
												}),
												", pass: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "rootpassword"
												}),
												")"
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "phpMyAdmin:" }),
												" Accessible at ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "http://localhost:8080"
												})
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Auto-Initialization:" }),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "schema.sql"
												}),
												" is automatically mounted into ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
													className: "font-mono",
													children: "/docker-entrypoint-initdb.d/"
												})
											] })]
										})
									]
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
export { SetupGuideModal };
