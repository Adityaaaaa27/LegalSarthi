export const impactStats = [
  { label: "FIRs Processed", value: "1,200+" },
  { label: "Districts Covered", value: "70+" },
  { label: "Cases Analyzed", value: "3,200+" },
];

export const features = [
  { title: "AI Crime Classification", description: "Automatically classifies complaints into appropriate crime categories using NLP." },
  { title: "IPC Section Mapping", description: "Maps relevant IPC sections to each complaint with high accuracy." },
  { title: "FIR Auto-Drafting", description: "Generates structured FIR drafts ready for review and filing." },
  { title: "Multi-Language Support", description: "Accepts complaints in multiple Indian languages for broader access." },
  { title: "Real-Time Analytics", description: "Track crime patterns and filing statistics across districts." },
  { title: "Secure Data Handling", description: "End-to-end encryption ensures complainant data privacy." },
  { title: "Role-Based Access", description: "Separate views and permissions for police officers and administrators." },
  { title: "Audit Trail", description: "Complete logging of all actions for transparency and accountability." },
];

export const howItWorks = [
  { step: 1, title: "Submit Complaint", description: "Enter the complaint text with relevant details into the system." },
  { step: 2, title: "AI Analysis", description: "The system classifies the crime and maps applicable IPC sections." },
  { step: 3, title: "Generate FIR", description: "A structured FIR draft is generated for review and download." },
];

export const dashboardStats = [
  { label: "Total FIRs", value: "1,247", change: "+12%" },
  { label: "Pending Review", value: "34", change: "-5%" },
  { label: "This Month", value: "89", change: "+8%" },
  { label: "Accuracy Rate", value: "94.2%", change: "+1.2%" },
];

export const recentFIRs = [
  { id: "FIR-2024-001", complainant: "Rajesh Kumar", category: "Theft", ipc: "379, 380", date: "2024-03-01", status: "Filed" },
  { id: "FIR-2024-002", complainant: "Priya Sharma", category: "Assault", ipc: "323, 324", date: "2024-03-02", status: "Pending" },
  { id: "FIR-2024-003", complainant: "Amit Singh", category: "Fraud", ipc: "420, 468", date: "2024-03-03", status: "Filed" },
  { id: "FIR-2024-004", complainant: "Sunita Devi", category: "Domestic Violence", ipc: "498A", date: "2024-03-04", status: "Under Review" },
  { id: "FIR-2024-005", complainant: "Vikram Patel", category: "Cybercrime", ipc: "66, 66C IT Act", date: "2024-03-05", status: "Filed" },
];

export const firHistory = [
  ...recentFIRs,
  { id: "FIR-2024-006", complainant: "Meena Gupta", category: "Theft", ipc: "379", date: "2024-02-28", status: "Filed" },
  { id: "FIR-2024-007", complainant: "Rohit Verma", category: "Assault", ipc: "325, 326", date: "2024-02-27", status: "Filed" },
  { id: "FIR-2024-008", complainant: "Kavita Joshi", category: "Fraud", ipc: "420", date: "2024-02-25", status: "Pending" },
  { id: "FIR-2024-009", complainant: "Deepak Yadav", category: "Robbery", ipc: "392, 394", date: "2024-02-24", status: "Filed" },
  { id: "FIR-2024-010", complainant: "Anita Rao", category: "Kidnapping", ipc: "363, 365", date: "2024-02-22", status: "Under Review" },
];

export const ipcFrequency = [
  { section: "Section 379 - Theft", count: 245 },
  { section: "Section 420 - Fraud", count: 189 },
  { section: "Section 323 - Assault", count: 156 },
  { section: "Section 498A - Domestic Violence", count: 134 },
  { section: "Section 302 - Murder", count: 67 },
  { section: "Section 376 - Sexual Assault", count: 52 },
];
