import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, CheckCircle, Circle, ChevronDown, ChevronUp, Search,
  Bookmark, BookmarkCheck, Brain, Zap, Target, Clock, TrendingUp,
  AlertTriangle, Star, Code, FlaskConical, Activity, Layers,
  BarChart2, Database, Terminal, RefreshCw, Calendar, Flame,
  Award, Eye, X, ChevronRight, Play, RotateCcw, Filter,
  Lightbulb, AlertCircle, Cpu, LineChart
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const UNITS = [
  {
    id: "u1", code: "UNIT I", title: "Introduction to Python Programming",
    color: "cyan", studyTime: "8 hrs", difficulty: "Beginner",
    icon: Terminal,
    topics: [
      { id: "u1t1", name: "Installing Python & IDEs (Jupyter, PyCharm, VS Code)", difficulty: "Easy", time: "1h" },
      { id: "u1t2", name: "Advantages of IDEs over text editors", difficulty: "Easy", time: "30m" },
      { id: "u1t3", name: "Variables & Data Types (int, float, str, bool)", difficulty: "Easy", time: "1h" },
      { id: "u1t4", name: "Type Casting & Operators (arithmetic, comparison, logical)", difficulty: "Easy", time: "1h" },
      { id: "u1t5", name: "Input/Output Operations", difficulty: "Easy", time: "45m" },
      { id: "u1t6", name: "String Operations & Manipulation", difficulty: "Medium", time: "1h" },
      { id: "u1t7", name: "Standard & Third-Party Libraries", difficulty: "Medium", time: "1h" },
      { id: "u1t8", name: "Installing & Uninstalling Libraries (pip)", difficulty: "Easy", time: "30m" },
    ],
    mcqs: [
      { q: "Which command installs a Python library?", opts: ["python install lib", "pip install lib", "install pip lib", "py add lib"], ans: 1 },
      { q: "What is the data type of True in Python?", opts: ["string", "int", "bool", "float"], ans: 2 },
      { q: "Which IDE is best for data science in pharma?", opts: ["Notepad", "Jupyter Notebook", "Word", "Excel"], ans: 1 },
      { q: "What does int('3.5') do in Python?", opts: ["Returns 3.5", "Returns 3", "Error", "Returns 4"], ans: 2 },
    ],
    flashcards: [
      { front: "What is a variable?", back: "Variable ek container hai — jisme aap koi bhi value store karte ho. Jaise: patient_age = 25" },
      { front: "Difference: int vs float?", back: "int = poora number (25), float = decimal wala (98.6). Temperature always float hoti hai!" },
      { front: "What is pip?", back: "pip = Python ka 'pharmacy' — yahan se aap koi bhi library 'buy' (install) kar sakte ho. pip install pandas" },
      { front: "f-string kya hota hai?", back: "f-string se aap variables ko directly string mein daakh sakte ho: f'Patient age: {age}'" },
    ],
    notes: "Python ek beginner-friendly language hai. Pharmaceutical sciences mein hum iska use data analysis, drug calculations, aur visualizations ke liye karte hain. IDEs jaise Jupyter Notebook code likhne aur results dekhne dono ek hi jagah allow karte hain.",
    mistakes: ["float ko int mein cast karne se decimal part lost ho jaata hai", "String ko directly number se add nahi kar sakte — type casting zaroori hai", "Case sensitivity: 'Name' aur 'name' alag variables hain"],
    tricks: ["Variables ko pharmaceutical terms se naam do — drug_name, patient_id, dosage_mg", "Jupyter Notebook = Lab notebook — experiments aur results ek hi jagah!"],
    pharmaApp: "Drug database mein patient records store karna, dosage calculations ke liye variables use karna, prescription data parse karna.",
    codeExample: `# Pharmaceutical Python Basics
patient_name = "Rahul Kumar"
patient_age = 35
body_weight_kg = 70.5
drug_name = "Paracetamol"
is_allergic = False

# Type casting
age_str = str(patient_age)
weight_int = int(body_weight_kg)  # 70

# Input/Output
dose = float(input("Enter dose in mg: "))
print(f"Patient: {patient_name}, Age: {patient_age}")
print(f"Drug: {drug_name}, Dose: {dose}mg")

# String operations
drug_upper = drug_name.upper()      # PARACETAMOL
drug_len = len(drug_name)           # 11
starts = drug_name.startswith("P")  # True

# Install library command:
# pip install pandas numpy matplotlib`,
  },
  {
    id: "u2", code: "UNIT II", title: "Control Structures & Functions",
    color: "violet", studyTime: "10 hrs", difficulty: "Beginner-Medium",
    icon: Cpu,
    topics: [
      { id: "u2t1", name: "Conditional Statements (if, if-else, if-elif-else)", difficulty: "Easy", time: "1h" },
      { id: "u2t2", name: "Nested Conditions", difficulty: "Medium", time: "1h" },
      { id: "u2t3", name: "for Loop", difficulty: "Easy", time: "1h" },
      { id: "u2t4", name: "while Loop", difficulty: "Medium", time: "1h" },
      { id: "u2t5", name: "break and continue Statements", difficulty: "Medium", time: "45m" },
      { id: "u2t6", name: "Functions: defining, calling, arguments, return values", difficulty: "Medium", time: "2h" },
      { id: "u2t7", name: "Writing Modular Programs", difficulty: "Medium", time: "1h" },
      { id: "u2t8", name: "Dosage Calculation using Functions", difficulty: "Medium", time: "45m" },
      { id: "u2t9", name: "BMI Calculation using Functions", difficulty: "Easy", time: "30m" },
    ],
    mcqs: [
      { q: "Which loop runs a fixed number of times?", opts: ["while", "if-else", "for", "break"], ans: 2 },
      { q: "What does 'break' do in a loop?", opts: ["Skips one iteration", "Stops the loop", "Restarts loop", "None"], ans: 1 },
      { q: "BMI formula in Python?", opts: ["bmi = weight + height", "bmi = weight / height**2", "bmi = height / weight", "bmi = weight * height"], ans: 1 },
      { q: "def keyword is used for?", opts: ["Variables", "Loops", "Functions", "Conditions"], ans: 2 },
    ],
    flashcards: [
      { front: "if-elif-else kab use karte hain?", back: "Jab multiple conditions check karni hoon — jaise BP categories: Normal, Pre-hypertension, Stage 1, Stage 2" },
      { front: "for vs while loop?", back: "for = jab iterations pata ho (10 patients ke liye). while = jab condition pe depend karo (jab tak dose < max_dose)" },
      { front: "Function ka fayda?", back: "Ek baar likho, baar baar use karo! calculate_dose() function likhke poori hospital mein use kar sakte ho." },
      { front: "return vs print?", back: "print = sirf screen pe dikhata hai. return = value wapas deta hai jo aage use ho sake." },
    ],
    notes: "Control structures programming ka 'brain' hain. Pharmaceutical applications mein conditions bahut important hain — jaise agar dose > max_dose toh warning dena. Functions se modular code banta hai jo reusable hota hai.",
    mistakes: ["Indentation error — Python mein spaces bahut important hain", "while loop mein condition update karna bhool jaana = infinite loop!", "return ke baad code execute nahi hota"],
    tricks: ["if-elif-else = Traffic signal — red, yellow, green", "for loop = Class attendance — har student ko ek baar call karo", "Function = Medicine formula — ek baar define, baar baar use"],
    pharmaApp: "Dosage calculation based on body weight, BMI-based drug dosing, checking if drug interactions exist using conditions.",
    codeExample: `# Dosage Calculator - Pharma Example
def calculate_dose(weight_kg, dose_per_kg):
    """Weight-based dosage calculation"""
    total_dose = weight_kg * dose_per_kg
    return total_dose

def bmi_calculator(weight_kg, height_m):
    """BMI Calculation"""
    bmi = weight_kg / (height_m ** 2)
    if bmi < 18.5:
        category = "Underweight"
    elif bmi < 25:
        category = "Normal"
    elif bmi < 30:
        category = "Overweight"
    else:
        category = "Obese"
    return bmi, category

def drug_interaction_check(drug_list):
    """Check dangerous combinations"""
    dangerous = [("warfarin", "aspirin"), ("metformin", "alcohol")]
    for combo in dangerous:
        if combo[0] in drug_list and combo[1] in drug_list:
            print(f"⚠️ DANGER: {combo[0]} + {combo[1]} interaction!")
            break

# Usage
patients = [
    {"name": "Raj", "weight": 70, "height": 1.75},
    {"name": "Priya", "weight": 55, "height": 1.60},
]

for patient in patients:
    dose = calculate_dose(patient["weight"], 5)  # 5mg/kg
    bmi, cat = bmi_calculator(patient["weight"], patient["height"])
    print(f"{patient['name']}: Dose={dose}mg, BMI={bmi:.1f} ({cat})")`,
  },
  {
    id: "u3", code: "UNIT III", title: "Data Structures & File Handling",
    color: "blue", studyTime: "12 hrs", difficulty: "Medium",
    icon: Database,
    topics: [
      { id: "u3t1", name: "Lists, Tuples, Dictionaries", difficulty: "Medium", time: "2h" },
      { id: "u3t2", name: "Indexing and Slicing", difficulty: "Medium", time: "1h" },
      { id: "u3t3", name: "Operations on Lists and Dictionaries", difficulty: "Medium", time: "1h" },
      { id: "u3t4", name: "String Manipulation Techniques", difficulty: "Easy", time: "1h" },
      { id: "u3t5", name: "Introduction to NumPy Arrays", difficulty: "Medium", time: "1.5h" },
      { id: "u3t6", name: "NumPy Arithmetic Operations", difficulty: "Medium", time: "1h" },
      { id: "u3t7", name: "Reading & Writing CSV Files", difficulty: "Medium", time: "1h" },
      { id: "u3t8", name: "Understanding Structured Healthcare Datasets", difficulty: "Medium", time: "1h" },
      { id: "u3t9", name: "Importing & Manipulating Pharmaceutical Datasets", difficulty: "Hard", time: "1.5h" },
    ],
    mcqs: [
      { q: "Which data structure is immutable in Python?", opts: ["List", "Dictionary", "Tuple", "Set"], ans: 2 },
      { q: "NumPy array vs Python list — main advantage?", opts: ["Slower", "Uses more memory", "Faster math operations", "No difference"], ans: 2 },
      { q: "How to read a CSV file in Python?", opts: ["open('file.csv')", "import csv; csv.read()", "import numpy as np; np.genfromtxt()", "All of above"], ans: 3 },
      { q: "list[1:4] returns?", opts: ["Index 1,2,3,4", "Index 1,2,3", "Index 2,3,4", "Index 0,1,2,3"], ans: 1 },
    ],
    flashcards: [
      { front: "List vs Tuple vs Dict?", back: "List = changeable collection [1,2,3]. Tuple = fixed collection (1,2,3). Dict = key:value pairs {'drug':'aspirin','dose':500}" },
      { front: "NumPy kyu use karte hain?", back: "1000 patients ka BP average nikalna? NumPy se 1 line mein! Regular Python loop se 10 lines lagte. np.mean(bp_array)" },
      { front: "CSV file kya hoti hai?", back: "Comma Separated Values — Excel jaisi file jo Python easily read kar sakta hai. Hospital patient records CSV mein hoti hain." },
      { front: "Slicing syntax?", back: "list[start:stop:step] — jaise marks[0:5] = pehle 5 marks, marks[::2] = ek ek skip karke" },
    ],
    notes: "Data structures programming ka 'storage system' hain. Pharmaceutical data hamesha lists/dicts mein store hoti hai. NumPy se fast mathematical operations karte hain. CSV files se real hospital data import karte hain.",
    mistakes: ["List index starts from 0, not 1!", "Dictionary mein duplicate keys nahi hote — last value hi rehti hai", "NumPy array mein sab elements same type ke hone chahiye"],
    tricks: ["List = Medical shelf — ordered, changeable", "Tuple = Prescription — once written, can't change!", "Dictionary = Patient file — name se data nikalo"],
    pharmaApp: "Patient data storage in dictionaries, drug inventory management in lists, pharmacokinetic data arrays in NumPy, importing clinical trial CSV datasets.",
    codeExample: `import numpy as np
import csv

# Patient data using dictionary
patient = {
    "id": "PH001",
    "name": "Sunita Sharma",
    "age": 45,
    "drugs": ["Metformin", "Atorvastatin"],  # list inside dict!
    "bp": (120, 80)  # tuple — systolic, diastolic
}

# Accessing data
print(patient["drugs"][0])    # Metformin
print(patient["bp"][0])       # 120

# NumPy for pharmacokinetics
time_hrs = np.array([0, 1, 2, 4, 6, 8, 12, 24])
concentration = np.array([0, 8.5, 12.3, 9.8, 7.2, 5.1, 2.8, 0.5])

# Instant calculations!
peak_conc = np.max(concentration)    # 12.3
mean_conc = np.mean(concentration)   # Average
auc = np.trapz(concentration, time_hrs)  # Area Under Curve

print(f"Peak: {peak_conc} mcg/mL")
print(f"AUC: {auc:.2f} mcg·hr/mL")

# Reading CSV hospital data
with open('patient_data.csv', 'r') as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(f"Patient: {row['name']}, BP: {row['bp']}")`,
  },
  {
    id: "u4", code: "UNIT IV", title: "Data Handling with Pandas",
    color: "emerald", studyTime: "12 hrs", difficulty: "Medium-Hard",
    icon: BarChart2,
    topics: [
      { id: "u4t1", name: "Introduction to Pandas", difficulty: "Medium", time: "1h" },
      { id: "u4t2", name: "Series and DataFrame Structures", difficulty: "Medium", time: "1.5h" },
      { id: "u4t3", name: "Reading CSV and Excel Datasets", difficulty: "Medium", time: "1h" },
      { id: "u4t4", name: "PK Study Datasets & ADR Reports", difficulty: "Hard", time: "1.5h" },
      { id: "u4t5", name: "Dataset Inspection: head(), tail(), info(), describe()", difficulty: "Easy", time: "1h" },
      { id: "u4t6", name: "Data Cleaning & Handling Missing Values", difficulty: "Hard", time: "2h" },
      { id: "u4t7", name: "Filtering and Selecting Data", difficulty: "Medium", time: "1h" },
      { id: "u4t8", name: "Grouping Data & Aggregation Functions", difficulty: "Hard", time: "2h" },
    ],
    mcqs: [
      { q: "Pandas DataFrame kya hota hai?", opts: ["1D array", "2D table like Excel", "Dictionary only", "List of lists"], ans: 1 },
      { q: "Missing values handle karne ka function?", opts: ["df.remove_null()", "df.fillna() or df.dropna()", "df.clean()", "df.fix()"], ans: 1 },
      { q: "df.describe() kya deta hai?", opts: ["Column names", "Statistical summary", "First 5 rows", "Data types"], ans: 1 },
      { q: "GroupBy use hota hai?", opts: ["Sorting data", "Filtering rows", "Aggregating groups", "Reading files"], ans: 2 },
    ],
    flashcards: [
      { front: "Series vs DataFrame?", back: "Series = 1 column (patient ages). DataFrame = complete table (all patient data with multiple columns). DataFrame = multiple Series!" },
      { front: "df.head() vs df.info()?", back: "head() = pehli 5 rows dikhata hai (preview). info() = column names, data types, missing values count — ek diagnosis report!" },
      { front: "NaN kya hota hai?", back: "Not a Number — missing data ka symbol. Real clinical data mein bahut hota hai! fillna(0) ya dropna() se handle karo." },
      { front: "groupby() pharma use?", back: "Drug-wise average side effects: df.groupby('drug_name')['side_effects'].count() — kaun sa drug zyada reactions deta hai!" },
    ],
    notes: "Pandas pharmaceutical data analysis ka powerhouse hai. Real clinical trial data, ADR reports, PK studies — sab Pandas se analyze hote hain. Missing data handle karna ek critical skill hai.",
    mistakes: ["df[column] vs df[[column]] — ek Series deta hai, dono DataFrame", "inplace=True bhool jaana — changes save nahi hote", "groupby ke baad reset_index() karna bhoolte hain"],
    tricks: ["DataFrame = Excel sheet in Python", "df.describe() = Patient ka complete health report in 1 line", "fillna() = Missing prescription ko fill karna"],
    pharmaApp: "Analyzing clinical trial data, ADR reporting trends, pharmacokinetic parameter calculation, drug efficacy comparison across patient groups.",
    codeExample: `import pandas as pd

# Read real PK study data
df = pd.read_csv('pk_study_data.csv')

# First look at data
print(df.head())           # pehli 5 rows
print(df.shape)            # (rows, columns)
print(df.info())           # dtypes + missing values
print(df.describe())       # statistical summary

# Handle missing values
print(df.isnull().sum())   # missing count per column
df['concentration'].fillna(df['concentration'].mean(), inplace=True)
df.dropna(subset=['patient_id'], inplace=True)

# Filter patients
diabetic_patients = df[df['diagnosis'] == 'T2DM']
high_dose = df[df['dose_mg'] > 500]
senior_diabetic = df[(df['age'] > 60) & (df['diagnosis'] == 'T2DM')]

# Group analysis — drug-wise stats
drug_stats = df.groupby('drug_name').agg({
    'dose_mg': 'mean',
    'side_effects': 'count',
    'efficacy_score': 'mean'
}).reset_index()

print("Drug-wise Analysis:")
print(drug_stats)

# ADR Report Analysis
adr_df = pd.read_csv('adr_reports.csv')
top_adrs = adr_df.groupby('reaction_type').size().sort_values(ascending=False)
print("Top ADRs:", top_adrs.head(10))`,
  },
  {
    id: "u5", code: "UNIT V", title: "Data Visualization with Matplotlib",
    color: "orange", studyTime: "10 hrs", difficulty: "Medium",
    icon: LineChart,
    topics: [
      { id: "u5t1", name: "Introduction to Matplotlib", difficulty: "Easy", time: "1h" },
      { id: "u5t2", name: "Creating Line Plots", difficulty: "Easy", time: "1h" },
      { id: "u5t3", name: "Histograms", difficulty: "Easy", time: "1h" },
      { id: "u5t4", name: "Scatter Plots", difficulty: "Medium", time: "1h" },
      { id: "u5t5", name: "Box Plots", difficulty: "Medium", time: "1h" },
      { id: "u5t6", name: "Labels, Titles, Legends", difficulty: "Easy", time: "45m" },
      { id: "u5t7", name: "Visualizing Pharmaceutical Datasets", difficulty: "Medium", time: "1h" },
      { id: "u5t8", name: "Concentration-Time Curves (PK Profiles)", difficulty: "Hard", time: "1.5h" },
      { id: "u5t9", name: "ADR Reporting Trends", difficulty: "Medium", time: "1h" },
      { id: "u5t10", name: "Dissolution Profile Visualization", difficulty: "Hard", time: "1h" },
      { id: "u5t11", name: "Scientific Interpretation of Plots", difficulty: "Hard", time: "1h" },
    ],
    mcqs: [
      { q: "Concentration-time curve kis plot se dikhate hain?", opts: ["Bar chart", "Histogram", "Line plot", "Pie chart"], ans: 2 },
      { q: "plt.xlabel() kya karta hai?", opts: ["Y-axis label", "X-axis label", "Title", "Legend"], ans: 1 },
      { q: "Drug distribution across patients best dikhata hai?", opts: ["Line plot", "Histogram", "Scatter plot", "Box plot"], ans: 3 },
      { q: "plt.show() kab use karte hain?", opts: ["Before plotting", "After all plot commands", "To save figure", "Never needed"], ans: 1 },
    ],
    flashcards: [
      { front: "Concentration-Time curve kya dikhata hai?", back: "Drug kaun sa time pe peak level pe hai (Tmax), peak concentration kitni hai (Cmax), aur kitni jaldi eliminate hota hai — ek complete PK story!" },
      { front: "Box plot kya bata ta hai?", back: "Median, quartiles, outliers — jaise 100 patients mein 1 patient ka dose bahut zyada ho (outlier) — box plot se seedha pata chalta hai!" },
      { front: "Dissolution profile kya hai?", back: "Tablet kitni jaldi dissolve hoti hai time ke saath — yeh line plot mein dikhate hain. FDA requirement hai ≥80% in 30 minutes." },
      { front: "plt.figure(figsize=)?", back: "Plot ka size set karta hai inches mein. plt.figure(figsize=(10,6)) = 10 inch wide, 6 inch tall — research paper quality!" },
    ],
    notes: "Data visualization ko 'data ki bhasha' kehte hain. Numbers difficult hote hain samajhne mein, graphs easy hote hain. Pharmaceutical research mein every report mein graphs zaroori hain.",
    mistakes: ["plt.show() bhool jaana — plot screen pe nahi aata", "Axis labels aur units nahi dena — scientific plots incomplete hote hain", "Multiple lines ke liye legend add karna bhool jaana"],
    tricks: ["Line plot = Drug concentration time ke saath", "Histogram = Patient age distribution", "Scatter plot = Dose vs Effect relationship", "Box plot = Outlier detection"],
    pharmaApp: "PK/PD profile visualization, dissolution testing graphs, ADR trend analysis, clinical trial efficacy comparisons, drug approval reports.",
    codeExample: `import matplotlib.pyplot as plt
import numpy as np

# ── Concentration-Time Curve (PK Profile) ──
time = np.array([0, 0.5, 1, 2, 4, 6, 8, 12, 24])
drug_A = np.array([0, 5.2, 10.8, 12.3, 9.1, 6.5, 4.2, 2.1, 0.3])
drug_B = np.array([0, 3.1, 6.5, 8.9, 9.8, 8.2, 6.1, 3.5, 0.8])

plt.figure(figsize=(10, 6))
plt.plot(time, drug_A, 'b-o', label='Drug A (IR)', linewidth=2)
plt.plot(time, drug_B, 'r-s', label='Drug B (SR)', linewidth=2)
plt.axhline(y=5, color='g', linestyle='--', label='MEC (5 mcg/mL)')
plt.xlabel('Time (hours)', fontsize=12)
plt.ylabel('Plasma Concentration (mcg/mL)', fontsize=12)
plt.title('Pharmacokinetic Profile - Comparative Study', fontsize=14)
plt.legend(); plt.grid(True, alpha=0.3)
plt.savefig('pk_profile.png', dpi=300, bbox_inches='tight')
plt.show()

# ── Dissolution Profile ──
time_d = [5, 10, 15, 20, 30, 45, 60]
dissolved = [15, 35, 55, 68, 82, 91, 97]

plt.figure(figsize=(8, 5))
plt.plot(time_d, dissolved, 'g-D', markersize=8, linewidth=2)
plt.axhline(y=80, color='r', linestyle='--', label='FDA limit (80%)')
plt.fill_between(time_d, dissolved, alpha=0.2, color='green')
plt.xlabel('Time (min)'); plt.ylabel('% Drug Dissolved')
plt.title('Dissolution Profile - Tablet Formulation')
plt.legend(); plt.show()

# ── ADR Frequency Bar Chart ──
adrs = ['Nausea', 'Headache', 'Dizziness', 'Rash', 'Fatigue']
freq = [45, 38, 29, 18, 52]
plt.bar(adrs, freq, color='coral', edgecolor='black')
plt.title('ADR Frequency Report'); plt.show()`,
  },
];

const SPACED_INTERVALS = [1, 3, 7, 15, 30, 60];
const DIFFICULTY_COLORS = { Easy: "text-emerald-400", Medium: "text-yellow-400", Hard: "text-red-400" };
const STRENGTH_CONFIG = {
  Weak: { color: "text-red-400", bg: "bg-red-500/10 border-red-500/30", glow: "shadow-red-500/20" },
  Medium: { color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/30", glow: "shadow-yellow-500/20" },
  Strong: { color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30", glow: "shadow-emerald-500/20" },
};
const UNIT_COLORS = {
  cyan: { accent: "cyan", text: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/30", glow: "shadow-cyan-500/20", gradient: "from-cyan-500/20 to-transparent" },
  violet: { accent: "violet", text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/30", glow: "shadow-violet-500/20", gradient: "from-violet-500/20 to-transparent" },
  blue: { accent: "blue", text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30", glow: "shadow-blue-500/20", gradient: "from-blue-500/20 to-transparent" },
  emerald: { accent: "emerald", text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", glow: "shadow-emerald-500/20", gradient: "from-emerald-500/20 to-transparent" },
  orange: { accent: "orange", text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", glow: "shadow-orange-500/20", gradient: "from-orange-500/20 to-transparent" },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}
function today() { return new Date().toISOString().split("T")[0]; }
function daysDiff(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

const LS_KEY = "pharma_python_v3";
function loadState() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; }
}
function saveState(s) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch { }
}

function defaultTopicState() {
  return { completed: false, strength: "Weak", startDate: "", completionDate: "", lastRevision: "", revisionCount: 0, bookmarked: false };
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [activeUnit, setActiveUnit] = useState("u1");
  const [expandedUnits, setExpandedUnits] = useState({ u1: true });
  const [activeTab, setActiveTab] = useState("topics"); // topics | notes | code | quiz | flash | revision
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [quizState, setQuizState] = useState({});
  const [flashState, setFlashState] = useState({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const [filterStrength, setFilterStrength] = useState("All");
  const mainRef = useRef(null);

  // Scroll progress
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const onScroll = () => {
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollProgress(Math.min(100, pct));
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Save state
  useEffect(() => { saveState(state); }, [state]);

  function getTopicState(topicId) {
    return state[topicId] || defaultTopicState();
  }

  function updateTopic(topicId, updates) {
    setState(prev => {
      const current = prev[topicId] || defaultTopicState();
      const updated = { ...current, ...updates };
      // Auto-compute next revision
      if (updates.completionDate && updated.revisionCount === 0) {
        updated.nextRevision = addDays(updates.completionDate, SPACED_INTERVALS[0]);
      }
      if (updates.lastRevision) {
        const next = SPACED_INTERVALS[updated.revisionCount] || 60;
        updated.nextRevision = addDays(updates.lastRevision, next);
      }
      return { ...prev, [topicId]: updated };
    });
  }

  function markRevisionDone(topicId) {
    const ts = getTopicState(topicId);
    const newCount = (ts.revisionCount || 0) + 1;
    const interval = SPACED_INTERVALS[Math.min(newCount, SPACED_INTERVALS.length - 1)];
    const t = today();
    updateTopic(topicId, { lastRevision: t, revisionCount: newCount, nextRevision: addDays(t, interval) });
  }

  function resetTopic(topicId) {
    setState(prev => ({ ...prev, [topicId]: defaultTopicState() }));
  }

  // All topics flat
  const allTopics = useMemo(() => UNITS.flatMap(u => u.topics.map(t => ({ ...t, unitId: u.id, unitTitle: u.title }))), []);

  // Today's revisions
  const todayRevisions = useMemo(() => {
    const t = today();
    return allTopics.filter(topic => {
      const ts = getTopicState(topic.id);
      return ts.nextRevision && ts.nextRevision <= t && ts.completed;
    });
  }, [state]);

  const overdueRevisions = todayRevisions.filter(t => {
    const ts = getTopicState(t.id);
    return ts.nextRevision < today();
  });

  // Completion stats
  const totalTopics = allTopics.length;
  const completedTopics = allTopics.filter(t => getTopicState(t.id).completed).length;
  const completionPct = Math.round((completedTopics / totalTopics) * 100);

  // Search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allTopics.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.unitTitle.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const currentUnit = UNITS.find(u => u.id === activeUnit);
  const uc = UNIT_COLORS[currentUnit.color];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col" style={{ fontFamily: "'IBM Plex Mono', 'Fira Code', monospace" }}>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-zinc-800">
        <motion.div className="h-full bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400"
          style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {showSearch && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-2xl bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-3 p-4 border-b border-zinc-800">
                <Search className="text-cyan-400 shrink-0" size={20} />
                <input autoFocus value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search topics, units..." className="flex-1 bg-transparent outline-none text-zinc-100 placeholder-zinc-500 text-sm" />
                <button onClick={() => { setShowSearch(false); setSearchQuery(""); }}><X size={18} className="text-zinc-500 hover:text-zinc-200" /></button>
              </div>
              {searchResults.length > 0 ? (
                <div className="max-h-80 overflow-y-auto">
                  {searchResults.map(t => (
                    <button key={t.id} className="w-full text-left px-4 py-3 hover:bg-zinc-800 border-b border-zinc-800/50 last:border-0"
                      onClick={() => { setActiveUnit(t.unitId); setShowSearch(false); setSearchQuery(""); setActiveTab("topics"); }}>
                      <div className="text-sm text-zinc-200">{t.name}</div>
                      <div className="text-xs text-zinc-500">{t.unitTitle}</div>
                    </button>
                  ))}
                </div>
              ) : searchQuery ? (
                <div className="p-6 text-center text-zinc-500 text-sm">No results found</div>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center shrink-0">
              <FlaskConical size={16} className="text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-zinc-500 hidden sm:block">BP101T · Semester I</div>
              <div className="font-bold text-sm text-zinc-100 truncate">Python for Pharma Sciences</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {todayRevisions.length > 0 && (
              <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-400">
                <AlertCircle size={12} /> {todayRevisions.length} due
              </div>
            )}
            <button onClick={() => setShowSearch(true)} className="p-2 rounded-lg border border-zinc-800 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all">
              <Search size={16} className="text-zinc-400" />
            </button>
            <div className="px-3 py-1 rounded-lg bg-zinc-800 text-xs text-zinc-300 hidden sm:block">
              {completionPct}% done
            </div>
          </div>
        </div>
        {/* Unit Nav */}
        <div className="border-t border-zinc-900 overflow-x-auto scrollbar-none">
          <div className="max-w-7xl mx-auto px-4 flex gap-1 py-1.5">
            {UNITS.map((u, i) => {
              const uc2 = UNIT_COLORS[u.color];
              const unitTopics = u.topics.map(t => getTopicState(t.id));
              const unitCompleted = unitTopics.filter(t => t.completed).length;
              const pct = Math.round((unitCompleted / u.topics.length) * 100);
              return (
                <button key={u.id} onClick={() => setActiveUnit(u.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${activeUnit === u.id ? `${uc2.bg} ${uc2.text} ${uc2.border} border` : "text-zinc-500 hover:text-zinc-300"}`}>
                  <span className="hidden sm:inline">{u.code}</span>
                  <span className="sm:hidden">{i + 1}</span>
                  {pct === 100 && <CheckCircle size={10} className="text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-60 xl:w-72 shrink-0 sticky top-[88px] h-[calc(100vh-88px)] overflow-y-auto border-r border-zinc-900 p-4 gap-3">
          {/* Overall Progress */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-400 font-medium">Overall Progress</span>
              <span className="text-xs text-cyan-400 font-bold">{completionPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-cyan-400 to-violet-400 rounded-full"
                initial={{ width: 0 }} animate={{ width: `${completionPct}%` }} transition={{ duration: 0.8 }} />
            </div>
            <div className="mt-2 text-xs text-zinc-500">{completedTopics}/{totalTopics} topics</div>
          </div>

          {/* Revision Due */}
          {todayRevisions.length > 0 && (
            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle size={14} className="text-red-400" />
                <span className="text-xs text-red-400 font-medium">Revisions Due</span>
              </div>
              {todayRevisions.slice(0, 4).map(t => (
                <div key={t.id} className="text-xs text-zinc-400 py-0.5 truncate">• {t.name}</div>
              ))}
              {todayRevisions.length > 4 && <div className="text-xs text-zinc-500">+{todayRevisions.length - 4} more</div>}
            </div>
          )}

          {/* Unit Progress */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <div className="text-xs text-zinc-400 font-medium mb-3">Unit Progress</div>
            {UNITS.map(u => {
              const uc2 = UNIT_COLORS[u.color];
              const done = u.topics.filter(t => getTopicState(t.id).completed).length;
              const pct2 = Math.round((done / u.topics.length) * 100);
              return (
                <button key={u.id} onClick={() => setActiveUnit(u.id)}
                  className={`w-full text-left mb-2 last:mb-0 p-2 rounded-lg transition-all ${activeUnit === u.id ? `${uc2.bg} ${uc2.border} border` : "hover:bg-zinc-800"}`}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-zinc-400 truncate">{u.code}</span>
                    <span className={`text-xs ${uc2.text}`}>{pct2}%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full bg-${u.color}-400`} style={{ width: `${pct2}%`, background: `var(--tw-gradient-from)` }}
                      className={`h-full rounded-full`}
                      style={{ width: `${pct2}%`, backgroundColor: u.color === "cyan" ? "#22d3ee" : u.color === "violet" ? "#a78bfa" : u.color === "blue" ? "#60a5fa" : u.color === "emerald" ? "#34d399" : "#fb923c" }} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bookmarks */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <div className="text-xs text-zinc-400 font-medium mb-2 flex items-center gap-1.5"><Bookmark size={12} /> Bookmarked</div>
            {allTopics.filter(t => getTopicState(t.id).bookmarked).length === 0
              ? <div className="text-xs text-zinc-600">No bookmarks yet</div>
              : allTopics.filter(t => getTopicState(t.id).bookmarked).map(t => (
                <button key={t.id} onClick={() => { setActiveUnit(t.unitId); setActiveTab("topics"); }}
                  className="w-full text-left text-xs text-cyan-400 py-0.5 truncate hover:underline">• {t.name}</button>
              ))}
          </div>
        </aside>

        {/* Main Content */}
        <main ref={mainRef} className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Unit Hero */}
          <motion.div key={activeUnit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className={`relative mb-6 rounded-2xl border ${uc.border} overflow-hidden`}>
            <div className={`absolute inset-0 bg-gradient-to-r ${uc.gradient}`} />
            <div className="relative p-5 lg:p-7">
              <div className="flex flex-wrap items-start gap-3 mb-4">
                <div className={`p-2.5 rounded-xl ${uc.bg} border ${uc.border}`}>
                  <currentUnit.icon size={22} className={uc.text} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs ${uc.text} font-medium mb-0.5`}>{currentUnit.code}</div>
                  <h1 className="text-xl lg:text-2xl font-bold text-zinc-100">{currentUnit.title}</h1>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2 py-1 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400">
                    <Clock size={10} className="inline mr-1" />{currentUnit.studyTime}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-lg ${uc.bg} border ${uc.border} ${uc.text}`}>
                    {currentUnit.difficulty}
                  </span>
                </div>
              </div>
              {/* Unit progress bar */}
              <div>
                <div className="flex justify-between text-xs text-zinc-500 mb-1">
                  <span>{currentUnit.topics.filter(t => getTopicState(t.id).completed).length}/{currentUnit.topics.length} topics</span>
                  <span className={uc.text}>{Math.round((currentUnit.topics.filter(t => getTopicState(t.id).completed).length / currentUnit.topics.length) * 100)}%</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full" initial={{ width: 0 }}
                    animate={{ width: `${Math.round((currentUnit.topics.filter(t => getTopicState(t.id).completed).length / currentUnit.topics.length) * 100)}%` }}
                    transition={{ duration: 0.6 }}
                    style={{ backgroundColor: currentUnit.color === "cyan" ? "#22d3ee" : currentUnit.color === "violet" ? "#a78bfa" : currentUnit.color === "blue" ? "#60a5fa" : currentUnit.color === "emerald" ? "#34d399" : "#fb923c" }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex gap-1 mb-5 overflow-x-auto scrollbar-none pb-1">
            {[
              { id: "topics", label: "Topics", icon: BookOpen },
              { id: "notes", label: "Notes", icon: Lightbulb },
              { id: "code", label: "Code", icon: Code },
              { id: "quiz", label: "MCQ Quiz", icon: Brain },
              { id: "flash", label: "Flashcards", icon: Zap },
              { id: "revision", label: "Revision", icon: RefreshCw },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${activeTab === tab.id ? `${uc.bg} ${uc.text} ${uc.border}` : "text-zinc-500 border-transparent hover:text-zinc-300 hover:bg-zinc-900"}`}>
                <tab.icon size={13} />{tab.label}
              </button>
            ))}
          </div>

          {/* ── TOPICS TAB ── */}
          <AnimatePresence mode="wait">
            {activeTab === "topics" && (
              <motion.div key="topics" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {/* Filter */}
                <div className="flex items-center gap-2 mb-4">
                  <Filter size={13} className="text-zinc-500" />
                  {["All", "Weak", "Medium", "Strong"].map(f => (
                    <button key={f} onClick={() => setFilterStrength(f)}
                      className={`px-2.5 py-1 text-xs rounded-lg border transition-all ${filterStrength === f
                        ? f === "Weak" ? "bg-red-500/10 border-red-500/40 text-red-400"
                          : f === "Medium" ? "bg-yellow-500/10 border-yellow-500/40 text-yellow-400"
                            : f === "Strong" ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                              : `${uc.bg} ${uc.border} ${uc.text}`
                        : "border-zinc-800 text-zinc-500 hover:border-zinc-600"}`}>
                      {f}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  {currentUnit.topics
                    .filter(t => filterStrength === "All" || getTopicState(t.id).strength === filterStrength)
                    .map((topic, idx) => (
                      <TopicCard key={topic.id} topic={topic} idx={idx} uc={uc}
                        ts={getTopicState(topic.id)} onUpdate={updates => updateTopic(topic.id, updates)}
                        onReset={() => resetTopic(topic.id)} onRevision={() => markRevisionDone(topic.id)} />
                    ))}
                </div>

                {/* Pharma Applications */}
                <div className={`mt-6 p-4 rounded-2xl ${uc.bg} border ${uc.border}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <FlaskConical size={16} className={uc.text} />
                    <span className={`text-sm font-bold ${uc.text}`}>Pharma Industry Applications</span>
                  </div>
                  <p className="text-sm text-zinc-300">{currentUnit.pharmaApp}</p>
                </div>

                {/* Memory Tricks */}
                <div className="mt-4 p-4 rounded-2xl bg-violet-500/5 border border-violet-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain size={16} className="text-violet-400" />
                    <span className="text-sm font-bold text-violet-400">Memory Tricks</span>
                  </div>
                  <ul className="space-y-1">
                    {currentUnit.tricks.map((t, i) => (
                      <li key={i} className="text-sm text-zinc-300">💡 {t}</li>
                    ))}
                  </ul>
                </div>

                {/* Common Mistakes */}
                <div className="mt-4 p-4 rounded-2xl bg-red-500/5 border border-red-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} className="text-red-400" />
                    <span className="text-sm font-bold text-red-400">Common Mistakes</span>
                  </div>
                  <ul className="space-y-1">
                    {currentUnit.mistakes.map((m, i) => (
                      <li key={i} className="text-sm text-zinc-300">❌ {m}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* ── NOTES TAB ── */}
            {activeTab === "notes" && (
              <motion.div key="notes" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className={`p-5 rounded-2xl ${uc.bg} border ${uc.border} mb-4`}>
                  <div className={`text-sm font-bold ${uc.text} mb-3 flex items-center gap-2`}>
                    <BookOpen size={16} /> Revision Notes
                  </div>
                  <p className="text-zinc-200 text-sm leading-relaxed">{currentUnit.notes}</p>
                </div>

                {/* Prerequisites */}
                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 mb-4">
                  <div className="text-sm font-bold text-zinc-300 mb-3 flex items-center gap-2">
                    <Layers size={16} className="text-zinc-500" /> PCB Prerequisites
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeUnit === "u1" && ["Basic Math", "Computer Basics", "Scientific Notation", "Algebra"].map(p => (
                      <span key={p} className="px-2 py-1 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400">{p}</span>
                    ))}
                    {activeUnit === "u2" && ["Basic Python (Unit I)", "Logic/Conditions", "Math Formulas", "Drug Dosage Concepts"].map(p => (
                      <span key={p} className="px-2 py-1 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400">{p}</span>
                    ))}
                    {activeUnit === "u3" && ["Python Basics (Unit I-II)", "Matrix/Array Math", "Clinical Data Format", "CSV Files"].map(p => (
                      <span key={p} className="px-2 py-1 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400">{p}</span>
                    ))}
                    {activeUnit === "u4" && ["NumPy (Unit III)", "CSV Handling", "PK Concepts", "Statistics Basics"].map(p => (
                      <span key={p} className="px-2 py-1 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400">{p}</span>
                    ))}
                    {activeUnit === "u5" && ["Pandas (Unit IV)", "PK Graphs", "Dissolution Testing", "Scientific Graph Interpretation"].map(p => (
                      <span key={p} className="px-2 py-1 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400">{p}</span>
                    ))}
                  </div>
                </div>

                {/* Reference Books */}
                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                  <div className="text-sm font-bold text-zinc-300 mb-3 flex items-center gap-2">
                    <BookOpen size={16} className="text-zinc-500" /> Reference Books
                  </div>
                  {["Weiss C.J. — Scientific Computing for Chemists with Python",
                    "Perkovic L. — Introduction to Computing Using Python",
                    "Sweigart A. — Automate the Boring Stuff with Python",
                    "W3Schools Python Tutorial (w3schools.com)",
                    "Kaggle Healthcare Datasets"].map((b, i) => (
                      <div key={i} className="text-xs text-zinc-400 py-1 border-b border-zinc-800 last:border-0">📖 {b}</div>
                    ))}
                </div>
              </motion.div>
            )}

            {/* ── CODE TAB ── */}
            {activeTab === "code" && (
              <motion.div key="code" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
                      <div className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
                    </div>
                    <span className="text-xs text-zinc-500 ml-2">{currentUnit.code.toLowerCase().replace(" ", "_")}_pharma.py</span>
                  </div>
                  <pre className="p-4 text-xs text-zinc-200 overflow-x-auto leading-relaxed" style={{ fontFamily: "'Fira Code', monospace" }}>
                    <code>{currentUnit.codeExample}</code>
                  </pre>
                </div>
                <div className={`mt-4 p-4 rounded-2xl ${uc.bg} border ${uc.border}`}>
                  <div className={`text-sm font-bold ${uc.text} mb-2`}>💊 Pharma Context</div>
                  <p className="text-sm text-zinc-300">{currentUnit.pharmaApp}</p>
                </div>
              </motion.div>
            )}

            {/* ── QUIZ TAB ── */}
            {activeTab === "quiz" && (
              <motion.div key="quiz" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <QuizSection unit={currentUnit} uc={uc} quizState={quizState}
                  setQuizState={setQuizState} />
              </motion.div>
            )}

            {/* ── FLASHCARDS TAB ── */}
            {activeTab === "flash" && (
              <motion.div key="flash" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <FlashcardsSection unit={currentUnit} uc={uc} flashState={flashState} setFlashState={setFlashState} />
              </motion.div>
            )}

            {/* ── REVISION TAB ── */}
            {activeTab === "revision" && (
              <motion.div key="revision" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <RevisionDashboard allTopics={allTopics} getTopicState={getTopicState}
                  markRevisionDone={markRevisionDone} uc={uc} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// ─── TOPIC CARD ───────────────────────────────────────────────────────────────

function TopicCard({ topic, idx, uc, ts, onUpdate, onReset, onRevision }) {
  const [expanded, setExpanded] = useState(false);
  const sc = STRENGTH_CONFIG[ts.strength] || STRENGTH_CONFIG.Weak;
  const t = today();
  const isOverdue = ts.nextRevision && ts.nextRevision < t && ts.completed;
  const isDueToday = ts.nextRevision === t && ts.completed;
  const daysToRevision = ts.nextRevision ? daysDiff(t, ts.nextRevision) : null;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.04 }}
      className={`rounded-2xl border transition-all ${sc.bg} ${sc.glow} shadow-lg`}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button onClick={() => {
            if (!ts.completed) {
              onUpdate({ completed: true, completionDate: ts.completionDate || t, startDate: ts.startDate || t, nextRevision: addDays(ts.completionDate || t, 1) });
            } else {
              onUpdate({ completed: false });
            }
          }} className="mt-0.5 shrink-0">
            {ts.completed
              ? <CheckCircle size={18} className="text-emerald-400" />
              : <Circle size={18} className="text-zinc-600 hover:text-zinc-400 transition-colors" />}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap">
              <span className={`text-sm font-medium ${ts.completed ? "line-through text-zinc-500" : "text-zinc-100"}`}>
                {topic.name}
              </span>
              {/* Status badges */}
              {isOverdue && <span className="px-1.5 py-0.5 text-xs rounded-md bg-red-500/20 text-red-400 border border-red-500/30">OVERDUE</span>}
              {isDueToday && <span className="px-1.5 py-0.5 text-xs rounded-md bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">DUE TODAY</span>}
            </div>
            <div className="flex flex-wrap gap-2 mt-1.5">
              <span className={`text-xs ${DIFFICULTY_COLORS[topic.difficulty] || "text-zinc-400"}`}>{topic.difficulty}</span>
              <span className="text-xs text-zinc-600">·</span>
              <span className="text-xs text-zinc-500"><Clock size={10} className="inline mr-0.5" />{topic.time}</span>
              {ts.completed && (
                <>
                  <span className="text-xs text-zinc-600">·</span>
                  <span className={`text-xs ${sc.color}`}>{ts.strength}</span>
                  <span className="text-xs text-zinc-600">·</span>
                  <span className="text-xs text-zinc-500">Rev {ts.revisionCount}×</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Bookmark */}
            <button onClick={() => onUpdate({ bookmarked: !ts.bookmarked })}
              className="p-1 rounded-lg hover:bg-zinc-700 transition-all">
              {ts.bookmarked
                ? <BookmarkCheck size={14} className="text-yellow-400" />
                : <Bookmark size={14} className="text-zinc-600" />}
            </button>
            {/* Expand */}
            <button onClick={() => setExpanded(!expanded)}
              className="p-1 rounded-lg hover:bg-zinc-700 transition-all">
              {expanded ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden">
            <div className="px-4 pb-4 space-y-4 border-t border-zinc-800/60">
              {/* Strength Selector */}
              <div className="pt-4">
                <div className="text-xs text-zinc-500 mb-2">Memory Strength</div>
                <div className="flex gap-2">
                  {["Weak", "Medium", "Strong"].map(s => {
                    const c = STRENGTH_CONFIG[s];
                    return (
                      <button key={s} onClick={() => onUpdate({ strength: s })}
                        className={`px-3 py-1 text-xs rounded-lg border transition-all ${ts.strength === s ? `${c.bg} ${c.color}` : "border-zinc-800 text-zinc-500 hover:border-zinc-600"}`}>
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date Tracker */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: "Start Date", key: "startDate", icon: Calendar },
                  { label: "Completion", key: "completionDate", icon: CheckCircle },
                  { label: "Last Revision", key: "lastRevision", icon: RefreshCw },
                ].map(({ label, key, icon: Icon }) => (
                  <div key={key} className="bg-zinc-900 rounded-xl p-3 border border-zinc-800">
                    <div className="flex items-center gap-1 mb-1.5">
                      <Icon size={10} className="text-zinc-500" />
                      <span className="text-xs text-zinc-500">{label}</span>
                    </div>
                    <input type="date" value={ts[key] || ""}
                      onChange={e => onUpdate({ [key]: e.target.value })}
                      className="w-full bg-transparent text-xs text-zinc-200 outline-none border border-zinc-700 rounded-lg px-2 py-1 focus:border-cyan-500/50" />
                  </div>
                ))}
              </div>

              {/* Next Revision Info */}
              {ts.nextRevision && (
                <div className={`p-3 rounded-xl ${isOverdue ? "bg-red-500/10 border border-red-500/20" : "bg-cyan-500/5 border border-cyan-500/20"}`}>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-zinc-400">
                      <span>Next Revision: </span>
                      <span className={isOverdue ? "text-red-400" : "text-cyan-400"}>{ts.nextRevision}</span>
                    </div>
                    {daysToRevision !== null && (
                      <span className={`text-xs ${daysToRevision < 0 ? "text-red-400" : "text-zinc-500"}`}>
                        {daysToRevision < 0 ? `${Math.abs(daysToRevision)}d overdue` : daysToRevision === 0 ? "Today!" : `in ${daysToRevision}d`}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-zinc-600 mt-0.5">Revision #{(ts.revisionCount || 0) + 1}</div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-2">
                {ts.completed && (
                  <button onClick={onRevision}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all">
                    <RefreshCw size={12} /> Mark Revised
                  </button>
                )}
                <button onClick={onReset}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-400 hover:bg-zinc-700 transition-all">
                  <RotateCcw size={12} /> Reset Progress
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── QUIZ SECTION ─────────────────────────────────────────────────────────────

function QuizSection({ unit, uc, quizState, setQuizState }) {
  const unitKey = unit.id;
  const qs = quizState[unitKey] || { answers: {}, submitted: false, score: 0 };

  function selectAnswer(qi, ai) {
    if (qs.submitted) return;
    setQuizState(prev => ({
      ...prev,
      [unitKey]: { ...qs, answers: { ...qs.answers, [qi]: ai } }
    }));
  }

  function submitQuiz() {
    let score = 0;
    unit.mcqs.forEach((q, i) => { if (qs.answers[i] === q.ans) score++; });
    setQuizState(prev => ({ ...prev, [unitKey]: { ...qs, submitted: true, score } }));
  }

  function resetQuiz() {
    setQuizState(prev => ({ ...prev, [unitKey]: { answers: {}, submitted: false, score: 0 } }));
  }

  return (
    <div className="space-y-4">
      {qs.submitted && (
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}
          className={`p-4 rounded-2xl text-center ${qs.score >= unit.mcqs.length * 0.75 ? "bg-emerald-500/10 border border-emerald-500/30" : "bg-yellow-500/10 border border-yellow-500/30"}`}>
          <div className="text-2xl font-bold mb-1">{qs.score}/{unit.mcqs.length}</div>
          <div className="text-sm text-zinc-400">{qs.score >= unit.mcqs.length * 0.75 ? "🎉 Excellent! Strong grasp on this unit." : "📚 Keep revising — aap kar sakte ho!"}</div>
          <button onClick={resetQuiz} className="mt-3 px-4 py-1.5 text-xs rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-700">Retry Quiz</button>
        </motion.div>
      )}

      {unit.mcqs.map((q, qi) => (
        <div key={qi} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <div className="text-sm font-medium text-zinc-200 mb-3">{qi + 1}. {q.q}</div>
          <div className="space-y-2">
            {q.opts.map((opt, ai) => {
              let cls = "border-zinc-800 text-zinc-400 hover:border-zinc-600";
              if (qs.answers[qi] === ai) cls = `${uc.bg} ${uc.border} ${uc.text}`;
              if (qs.submitted) {
                if (ai === q.ans) cls = "bg-emerald-500/10 border-emerald-500/40 text-emerald-300";
                else if (qs.answers[qi] === ai && ai !== q.ans) cls = "bg-red-500/10 border-red-500/40 text-red-300";
              }
              return (
                <button key={ai} onClick={() => selectAnswer(qi, ai)}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-all ${cls}`}>
                  {String.fromCharCode(65 + ai)}. {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!qs.submitted && (
        <button onClick={submitQuiz}
          disabled={Object.keys(qs.answers).length < unit.mcqs.length}
          className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${Object.keys(qs.answers).length >= unit.mcqs.length ? `${uc.bg} ${uc.border} border ${uc.text} hover:opacity-80` : "bg-zinc-900 border border-zinc-800 text-zinc-600 cursor-not-allowed"}`}>
          Submit Quiz ({Object.keys(qs.answers).length}/{unit.mcqs.length} answered)
        </button>
      )}
    </div>
  );
}

// ─── FLASHCARDS ───────────────────────────────────────────────────────────────

function FlashcardsSection({ unit, uc, flashState, setFlashState }) {
  const unitKey = unit.id;
  const idx = flashState[unitKey]?.idx || 0;
  const flipped = flashState[unitKey]?.flipped || false;
  const card = unit.flashcards[idx];

  function next() { setFlashState(prev => ({ ...prev, [unitKey]: { idx: (idx + 1) % unit.flashcards.length, flipped: false } })); }
  function prev() { setFlashState(prev => ({ ...prev, [unitKey]: { idx: (idx - 1 + unit.flashcards.length) % unit.flashcards.length, flipped: false } })); }
  function flip() { setFlashState(prev => ({ ...prev, [unitKey]: { idx, flipped: !flipped } })); }

  return (
    <div className="max-w-lg mx-auto">
      <div className="text-center text-xs text-zinc-500 mb-4">{idx + 1} / {unit.flashcards.length}</div>

      <motion.div key={`${idx}-${flipped}`} initial={{ rotateY: flipped ? -90 : 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.3 }}
        className={`cursor-pointer rounded-2xl border p-8 min-h-48 flex items-center justify-center text-center transition-all ${flipped ? `${uc.bg} ${uc.border}` : "bg-zinc-900 border-zinc-800"}`}
        onClick={flip}>
        <div>
          <div className="text-xs text-zinc-500 mb-3">{flipped ? "Answer" : "Question — tap to flip"}</div>
          <div className={`text-base font-medium ${flipped ? uc.text : "text-zinc-200"}`}>
            {flipped ? card.back : card.front}
          </div>
        </div>
      </motion.div>

      <div className="flex justify-center gap-3 mt-5">
        <button onClick={prev} className="px-5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 hover:bg-zinc-800">← Prev</button>
        <button onClick={flip} className={`px-5 py-2 rounded-xl ${uc.bg} border ${uc.border} text-xs ${uc.text}`}>Flip</button>
        <button onClick={next} className="px-5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 hover:bg-zinc-800">Next →</button>
      </div>
    </div>
  );
}

// ─── REVISION DASHBOARD ───────────────────────────────────────────────────────

function RevisionDashboard({ allTopics, getTopicState, markRevisionDone, uc }) {
  const t = today();
  const completed = allTopics.filter(tp => getTopicState(tp.id).completed);
  const overdue = completed.filter(tp => { const ts = getTopicState(tp.id); return ts.nextRevision && ts.nextRevision < t; });
  const dueToday = completed.filter(tp => { const ts = getTopicState(tp.id); return ts.nextRevision === t; });
  const upcoming = completed.filter(tp => { const ts = getTopicState(tp.id); return ts.nextRevision && ts.nextRevision > t; }).slice(0, 8);

  return (
    <div className="space-y-5">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Overdue", val: overdue.length, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
          { label: "Due Today", val: dueToday.length, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
          { label: "Upcoming", val: upcoming.length, color: "text-zinc-400", bg: "bg-zinc-900 border-zinc-800" },
        ].map(s => (
          <div key={s.label} className={`rounded-2xl border p-4 text-center ${s.bg}`}>
            <div className={`text-2xl font-bold ${s.color}`}>{s.val}</div>
            <div className="text-xs text-zinc-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Spaced Repetition Info */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Brain size={16} className="text-violet-400" />
          <span className="text-sm font-bold text-violet-400">Spaced Repetition Schedule</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Day 1", "Day 3", "Day 7", "Day 15", "Day 30", "Day 60"].map((d, i) => (
            <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-lg">
              <span className="w-4 h-4 rounded-full bg-violet-500/30 flex items-center justify-center text-xs text-violet-400">{i + 1}</span>
              <span className="text-xs text-violet-300">{d}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Overdue */}
      {overdue.length > 0 && (
        <div>
          <div className="text-xs font-bold text-red-400 mb-3 flex items-center gap-2">
            <AlertCircle size={14} /> Overdue Revisions
          </div>
          <div className="space-y-2">
            {overdue.map(tp => {
              const ts = getTopicState(tp.id);
              return (
                <div key={tp.id} className="flex items-center justify-between p-3 rounded-xl bg-red-500/5 border border-red-500/20">
                  <div>
                    <div className="text-xs text-zinc-300">{tp.name}</div>
                    <div className="text-xs text-red-400">{ts.nextRevision} · {Math.abs(daysDiff(today(), ts.nextRevision))}d overdue</div>
                  </div>
                  <button onClick={() => markRevisionDone(tp.id)}
                    className="px-3 py-1 text-xs rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20">
                    Done
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Due Today */}
      {dueToday.length > 0 && (
        <div>
          <div className="text-xs font-bold text-cyan-400 mb-3 flex items-center gap-2">
            <Flame size={14} /> Due Today
          </div>
          <div className="space-y-2">
            {dueToday.map(tp => (
              <div key={tp.id} className="flex items-center justify-between p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
                <div className="text-xs text-zinc-300">{tp.name}</div>
                <button onClick={() => markRevisionDone(tp.id)}
                  className="px-3 py-1 text-xs rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20">
                  Mark Done
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <div>
          <div className="text-xs font-bold text-zinc-400 mb-3 flex items-center gap-2">
            <Calendar size={14} /> Upcoming Revisions
          </div>
          <div className="space-y-2">
            {upcoming.map(tp => {
              const ts = getTopicState(tp.id);
              const days = daysDiff(today(), ts.nextRevision);
              return (
                <div key={tp.id} className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  <div className="text-xs text-zinc-300">{tp.name}</div>
                  <div className="text-xs text-zinc-500">in {days}d</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {completed.length === 0 && (
        <div className="text-center py-12 text-zinc-600">
          <Brain size={32} className="mx-auto mb-3 opacity-30" />
          <div className="text-sm">Complete some topics to see your revision schedule!</div>
        </div>
      )}
    </div>
  );
}
