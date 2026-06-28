// Supabase PostgreSQL Schema and Database for Grade 10 Economics
// This file models a fully normalized, relational AI-ready educational learning database.
// All UUIDs are statically preserved to maintain absolute foreign key integrity.

export interface SubjectRecord {
  id: string;
  name: string;
  code: string;
  grade: number;
  description: string;
}

export interface UnitRecord {
  id: string;
  subject_id: string;
  unit_number: number;
  title: string;
  summary: string;
  objectives: string[];
}

export interface ChapterRecord {
  id: string;
  unit_id: string;
  chapter_number: number;
  title: string;
  summary: string;
}

export interface LessonRecord {
  id: string;
  chapter_id: string;
  lesson_number: number;
  title: string;
  explanation: string;
  content_chunks: string[];
  learning_objectives: string[];
}

export interface TopicRecord {
  id: string;
  lesson_id: string;
  title: string;
  key_concepts: string[];
  definitions: { term: string; definition: string }[];
  examples: string[];
}

export interface QuestionRecord {
  id: string;
  topic_id: string;
  question_text: string;
  question_type: 'MCQ' | 'TF' | 'FIB' | 'SA' | 'LA' | 'CHALLENGE';
  options?: string[]; // Only for MCQ
  correct_answer: string;
  explanation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  tags: string[];
  hint?: string;
  common_mistake?: string;
}

export interface FlashcardRecord {
  id: string;
  topic_id: string;
  front: string;
  back: string;
  hint: string;
  memory_trick: string;
}

export interface QuizRecord {
  id: string;
  unit_id: string;
  title: string;
  question_ids: string[];
}

export interface GlossaryRecord {
  id: string;
  subject_id: string;
  term: string;
  definition: string;
  context: string;
}

export interface FormulaRecord {
  id: string;
  subject_id: string;
  name: string;
  formula_text: string;
  description: string;
  variables: { name: string; meaning: string }[];
}

export interface SearchIndexRecord {
  id: string;
  table_name: string;
  record_id: string;
  title: string;
  content_snippet: string;
  keywords: string[];
}

// =========================================================================
// 1. SUPABASE POSTGRESQL DDL (SCHEMA DEFINITIONS)
// =========================================================================
export const SUPABASE_SQL_SCHEMA = `-- =========================================================================
-- SUPABASE POSTGRESQL RELATIONAL SCHEMA SETUP FOR GRADE 10 ECONOMICS DB
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. subjects table
CREATE TABLE IF NOT EXISTS subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  grade INT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. units table
CREATE TABLE IF NOT EXISTS units (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  unit_number INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  summary TEXT NOT NULL,
  objectives TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT unique_subject_unit UNIQUE(subject_id, unit_number)
);

-- 3. chapters table
CREATE TABLE IF NOT EXISTS chapters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  chapter_number INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  summary TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. lessons table
CREATE TABLE IF NOT EXISTS lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chapter_id UUID REFERENCES chapters(id) ON DELETE CASCADE,
  lesson_number INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  explanation TEXT NOT NULL,
  content_chunks TEXT[] NOT NULL,
  learning_objectives TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. topics table
CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  key_concepts TEXT[] NOT NULL,
  definitions JSONB NOT NULL DEFAULT '[]'::jsonb,
  examples TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. questions table
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  topic_id UUID REFERENCES topics(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type VARCHAR(50) NOT NULL CHECK (question_type IN ('MCQ', 'TF', 'FIB', 'SA', 'LA', 'CHALLENGE')),
  options TEXT[], -- NULL for non-MCQ
  correct_answer TEXT NOT NULL,
  explanation TEXT NOT NULL,
  difficulty VARCHAR(50) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  prerequisites TEXT[] NOT NULL,
  tags TEXT[] NOT NULL,
  hint TEXT,
  common_mistake TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. flashcards table
CREATE TABLE IF NOT EXISTS flashcards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  topic_id UUID REFERENCES topics(id) ON DELETE CASCADE,
  front TEXT NOT NULL,
  back TEXT NOT NULL,
  hint TEXT NOT NULL,
  memory_trick TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. quizzes table
CREATE TABLE IF NOT EXISTS quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  question_ids UUID[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. glossary table
CREATE TABLE IF NOT EXISTS glossary (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  term VARCHAR(255) UNIQUE NOT NULL,
  definition TEXT NOT NULL,
  context TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. formulas table
CREATE TABLE IF NOT EXISTS formulas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  name VARCHAR(255) UNIQUE NOT NULL,
  formula_text VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  variables JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. search_index table (For AI Semantic/Vector/Text search optimization)
CREATE TABLE IF NOT EXISTS search_index (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  table_name VARCHAR(100) NOT NULL,
  record_id UUID NOT NULL,
  title VARCHAR(255) NOT NULL,
  content_snippet TEXT NOT NULL,
  keywords TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================================
// CREATE PERFORMANCE INDEXES FOR QUERY OPTIMIZATION
-- =========================================================================
CREATE INDEX IF NOT EXISTS idx_units_subject_id ON units(subject_id);
CREATE INDEX IF NOT EXISTS idx_chapters_unit_id ON chapters(unit_id);
CREATE INDEX IF NOT EXISTS idx_lessons_chapter_id ON lessons(chapter_id);
CREATE INDEX IF NOT EXISTS idx_topics_lesson_id ON topics(lesson_id);
CREATE INDEX IF NOT EXISTS idx_questions_topic_id ON questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_flashcards_topic_id ON flashcards(topic_id);
CREATE INDEX IF NOT EXISTS idx_quizzes_unit_id ON quizzes(unit_id);
CREATE INDEX IF NOT EXISTS idx_glossary_subject_id ON glossary(subject_id);
CREATE INDEX IF NOT EXISTS idx_formulas_subject_id ON formulas(subject_id);
CREATE INDEX IF NOT EXISTS idx_search_index_keywords ON search_index USING gin(keywords);

-- =========================================================================
// ENABLE ROW LEVEL SECURITY (RLS) FOR SAFE MULTI-USER CLOUD STORAGE
-- =========================================================================
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE flashcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE glossary ENABLE ROW LEVEL SECURITY;
ALTER TABLE formulas ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read-only access to textbook resources
CREATE POLICY "Allow public read access" ON subjects FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON units FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON chapters FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON lessons FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON topics FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON questions FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON flashcards FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON quizzes FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON glossary FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON formulas FOR SELECT USING (true);
`;

// =========================================================================
// 2. STABLE RELATIONAL PRIMARY KEYS (STATIC UUIDS)
// =========================================================================
export const SUBJECT_ID = '11111111-1111-4111-a111-111111111111';

export const UNIT_IDS = {
  u1: '22222222-1111-4222-b111-222222222201',
  u2: '22222222-1111-4222-b111-222222222202',
  u3: '22222222-1111-4222-b111-222222222203',
  u4: '22222222-1111-4222-b111-222222222204',
  u5: '22222222-1111-4222-b111-222222222205',
  u6: '22222222-1111-4222-b111-222222222206',
  u7: '22222222-1111-4222-b111-222222222207',
  u8: '22222222-1111-4222-b111-222222222208',
};

export const CHAPTER_IDS = {
  c1: '33333333-1111-4333-c111-333333333301',
  c2: '33333333-1111-4333-c111-333333333302',
  c3: '33333333-1111-4333-c111-333333333303',
  c4: '33333333-1111-4333-c111-333333333304',
  c5: '33333333-1111-4333-c111-333333333305',
  c6: '33333333-1111-4333-c111-333333333306',
  c7: '33333333-1111-4333-c111-333333333307',
  c8: '33333333-1111-4333-c111-333333333308',
};

// =========================================================================
// 3. HYDRATED DATASETS (TOTALLY ORIGINAL EDUCATIONAL REWRITES)
// =========================================================================

// A. SUBJECT
export const SUBJECT_DATA: SubjectRecord = {
  id: SUBJECT_ID,
  name: "Grade 10 Economics (Ethiopian Curriculum)",
  code: "ETH-G10-ECON",
  grade: 10,
  description: "A complete secondary school curriculum spanning consumer theory, supply/demand mechanics, manufacturing cost structures, banking institutions, and micro-startup feasibility."
};

// B. UNITS
export const UNITS_DATA: UnitRecord[] = [
  {
    id: UNIT_IDS.u1,
    subject_id: SUBJECT_ID,
    unit_number: 1,
    title: "Theory of Consumer Behaviour",
    summary: "An exploration of consumer optimization models under cardinal and ordinal approaches, detailing resource utility tradeoffs.",
    objectives: [
      "Define subjective utility and contrast with utility usefulness.",
      "Understand the mechanics and implications of the Law of Diminishing Marginal Utility (LDMU).",
      "Calculate mathematical consumer optimization for single and multi-commodity constraints.",
      "List fundamental axioms of the Ordinal utility framework."
    ]
  },
  {
    id: UNIT_IDS.u2,
    subject_id: SUBJECT_ID,
    unit_number: 2,
    title: "Theories of Demand and Supply",
    summary: "Investigating standard market price mechanism dynamics, determinants of supply/demand schedules, excess states, and elastic responses.",
    objectives: [
      "Interpret the inverse law of demand and direct law of supply.",
      "Formulate and solve market equilibrium prices and clear quantities.",
      "Derive and interpret point, arc, cross-price, and income elasticities of demand."
    ]
  },
  {
    id: UNIT_IDS.u3,
    subject_id: SUBJECT_ID,
    unit_number: 3,
    title: "Theories of Production and Cost",
    summary: "Analyzing input-output transformations, production stage efficiencies, variable/fixed manufacturing expenditures, and scale economies.",
    objectives: [
      "Contrast short-run fixed inputs against long-run variable capacities.",
      "Locate the boundaries of production Stages I, II, and III.",
      "Solve and plot average, total, fixed, and marginal cost behaviors.",
      "Understand returns to scale variables."
    ]
  },
  {
    id: UNIT_IDS.u4,
    subject_id: SUBJECT_ID,
    unit_number: 4,
    title: "Market Structures",
    summary: "Comparing highly competitive price-taker markets against imperfect price-maker structures including pure monopolies, differentiated competition, and mutual oligopolies.",
    objectives: [
      "Compare perfect competition parameters with monopoly profiles.",
      "Analyze average vs marginal revenue patterns for price setters.",
      "Identify real oligopolies operating within Ethiopia's domestic markets."
    ]
  },
  {
    id: UNIT_IDS.u5,
    subject_id: SUBJECT_ID,
    unit_number: 5,
    title: "Banking and Finance",
    summary: "Review of financial intermediation channels, historical bank transitions in Ethiopia, microcredit accessibility, and indigenous structures.",
    objectives: [
      "Detail savings-investment facilitation by banking intermediaries.",
      "Outline key milestones of banking from the 1905 Bank of Abyssinia.",
      "Synthesize social safety properties of 'Iqqub' and 'Iddir' collectives."
    ]
  },
  {
    id: UNIT_IDS.u6,
    subject_id: SUBJECT_ID,
    unit_number: 6,
    title: "Economic Growth",
    summary: "Tracing physical expansions of productive potential, growth versus development criteria, and recurrent macroeconomic business cycles.",
    objectives: [
      "Measure economic growth rates using inflation-adjusted Real GDP.",
      "Differentiate quantitative GDP expansion from qualitative structural development.",
      "Categorize characteristic activities of peak, slump, and recovery phases."
    ]
  },
  {
    id: UNIT_IDS.u7,
    subject_id: SUBJECT_ID,
    unit_number: 7,
    title: "The Ethiopian Economy",
    summary: "Investigating sector ratios (Agriculture, Industry, and Services), national growth agendas, and macroeconomic performance markers.",
    objectives: [
      "Break down Ethiopian gross domestic product using aggregate expenditure identities.",
      "Understand why smallholder cultivation is a main developmental focus.",
      "Explain the Agricultural Development Led Industrialization (ADLI) policy roadmap."
    ]
  },
  {
    id: UNIT_IDS.u8,
    subject_id: SUBJECT_ID,
    unit_number: 8,
    title: "Business Startups and Innovation",
    summary: "An introduction to early-stage business dynamics, creative destruction, organizational options, feasibility checks, and cost-benefit frameworks.",
    objectives: [
      "Apply Schumpeter's theory of Creative Destruction to commercial settings.",
      "Contrast sole proprietorship, partnership, and corporate liabilities.",
      "Formulate standard SWOT grids and run a financial Cost-Benefit Analysis (CBA)."
    ]
  }
];

// C. CHAPTERS (Mapped to corresponding Units)
export const CHAPTERS_DATA: ChapterRecord[] = UNITS_DATA.map(unit => ({
  id: CHAPTER_IDS[`c${unit.unit_number}` as keyof typeof CHAPTER_IDS],
  unit_id: unit.id,
  chapter_number: unit.unit_number,
  title: `Chapter ${unit.unit_number}: ${unit.title} Deep Dive`,
  summary: `A thorough relational curriculum segment detailing the theoretical and practical foundations of ${unit.title}.`
}));

// D. LESSONS (Granular lessons with unique static UUIDs)
export const LESSONS_DATA: LessonRecord[] = [
  // Unit 1 Lessons
  {
    id: '44444444-1111-4444-d111-444444440101',
    chapter_id: CHAPTER_IDS.c1,
    lesson_number: 1,
    title: "Core Concept of Consumer Utility",
    explanation: "Utility represents the subjective pleasure or fulfillment an individual receives from utilizing goods. This differs from objective usability. For example, a heavy winter coat provides immense utility during a freezing season, but zero utility in hot desert regions. Measurement of this utility falls into two major theoretical divisions: Cardinal (numerical measurement) and Ordinal (comparative preference rankings).",
    content_chunks: [
      "Utility represents a consumer's subjective level of satisfaction, not objective usefulness.",
      "Cardinal theory assumes satisfaction can be expressed quantitatively in units called utils.",
      "Ordinal theory asserts that utility is unquantifiable, requiring consumers to prioritize products through rankings."
    ],
    learning_objectives: ["Contrast subjective utility with objective usability", "Identify differences between Cardinal and Ordinal schools of thought"]
  },
  {
    id: '44444444-1111-4444-d111-444444440102',
    chapter_id: CHAPTER_IDS.c1,
    lesson_number: 2,
    title: "Law of Diminishing Marginal Utility (LDMU)",
    explanation: "As an individual increases consumption of a specific product over a short window, the cumulative satisfaction (Total Utility) climbs, but the marginal satisfaction (Marginal Utility) provided by each extra unit drops. This is the Law of Diminishing Marginal Utility. Mathematically, Marginal Utility (MU) is the change in Total Utility (TU) divided by the change in Quantity consumed (Q).",
    content_chunks: [
      "Total Utility (TU) increases initially, reaches a peak (saturation point), and then starts to decline.",
      "Marginal Utility (MU) is the derivative of Total Utility, measuring the change in satisfaction from one additional unit.",
      "At the saturation point, MU becomes exactly zero. Further consumption leads to negative marginal utility (disutility)."
    ],
    learning_objectives: ["State the LDMU", "Calculate Marginal Utility using tabular differences", "Identify the saturation point relationship"]
  },
  // Unit 2 Lessons
  {
    id: '44444444-1111-4444-d111-444444440201',
    chapter_id: CHAPTER_IDS.c2,
    lesson_number: 1,
    title: "The Law of Demand and Market Forces",
    explanation: "Demand is the dual combination of consumer willingness and purchasing power at a specific price point. The Law of Demand establishes a negative, or inverse, relationship between price and quantity demanded, holding all other variables constant. This inverse slope is primarily driven by income and substitution effects.",
    content_chunks: [
      "Demand requires both desire and financial capacity; want alone does not constitute economic demand.",
      "The Law of Demand states that price and quantity demanded are inversely related (ceteris paribus).",
      "Non-price determinants (income, prices of related goods, taste) shift the entire demand curve."
    ],
    learning_objectives: ["Explain why desire alone is not demand", "Distinguish shifts along a curve from total curve shifts"]
  },
  // Unit 3 Lessons
  {
    id: '44444444-1111-4444-d111-444444440301',
    chapter_id: CHAPTER_IDS.c3,
    lesson_number: 1,
    title: "Short-Run and Long-Run Production Functions",
    explanation: "Firms transform inputs (labor, equipment, land) into final output. The short-run is defined as a time window where at least one factor of production is fixed (typically Capital, like factory size), while labor remains variable. In the long-run, all production constraints become fully adjustable.",
    content_chunks: [
      "Short-run utilizes both fixed inputs (Capital, K) and variable inputs (Labor, L).",
      "Long-run has zero fixed inputs; the firm can scale all factors of production.",
      "Average Product of Labor (APL) is Total Product divided by units of labor. Marginal Product of Labor (MPL) measures the output increase from one additional worker."
    ],
    learning_objectives: ["Define short-run fixed boundaries", "Formulate and solve APL and MPL equations"]
  }
];

// E. TOPICS (Detailed conceptual topics mapping to lessons)
export const TOPICS_DATA: TopicRecord[] = [
  {
    id: '55555555-1111-4555-e111-555555550101',
    lesson_id: '44444444-1111-4444-d111-444444440101',
    title: "Cardinal vs. Ordinal Utility Measurement",
    key_concepts: ["Subjective utility value", "Utils units of measure", "Comparative utility rankings", "Axioms of utility"],
    definitions: [
      { term: "Utility", definition: "The capacity of a commodity or service to satisfy human wants." },
      { term: "Utils", definition: "A hypothetical unit of measurement used by cardinal economists to quantify satisfaction." },
      { term: "Ordinal Utility", definition: "The school of thought stating that satisfaction can only be ranked in order of preference, not measured." }
    ],
    examples: [
      "A hungry student rates their first injera meal at 50 utils (Cardinal), whereas they simply state they prefer injera over bread (Ordinal)."
    ]
  },
  {
    id: '55555555-1111-4555-e111-555555550102',
    lesson_id: '44444444-1111-4444-d111-444444440102',
    title: "Marginal Utility & Mathematical Saturation",
    key_concepts: ["Total Utility curve progression", "Diminishing returns of satisfaction", "Calculating MU = dTU / dQ"],
    definitions: [
      { term: "Total Utility (TU)", definition: "The aggregate sum of satisfaction derived from consuming a specific quantity of a commodity." },
      { term: "Marginal Utility (MU)", definition: "The additional satisfaction gained from consuming one more unit of a good." },
      { term: "Saturation Point", definition: "The consumption level where Total Utility is maximized and Marginal Utility is exactly zero." }
    ],
    examples: [
      "Drinking cups of water in a hot environment: Cup 1 gives 15 utils of joy. Cup 2 gives 10 utils. Cup 3 gives 2 utils. Cup 4 gives 0 utils (saturation). Cup 5 causes physical bloating (-5 utils, or disutility)."
    ]
  }
];

// F. QUESTIONS (Relational practice questions spanning multiple types and difficulty levels)
export const QUESTIONS_DATA: QuestionRecord[] = [
  // Cardinal vs Ordinal
  {
    id: '66666666-1111-4666-f111-666666660101',
    topic_id: '55555555-1111-4555-e111-555555550101',
    question_text: "Which of the following statements correctly differentiates between 'utility' and 'usefulness'?",
    question_type: 'MCQ',
    options: [
      "Utility is objective, while usefulness is completely subjective.",
      "Utility represents a product's capacity to satisfy a want, whereas usefulness is an objective evaluation of beneficial function.",
      "They are absolute synonyms in modern microeconomics.",
      "Useful products always generate positive utility for every single consumer."
    ],
    correct_answer: "Utility represents a product's capacity to satisfy a want, whereas usefulness is an objective evaluation of beneficial function.",
    explanation: "In economics, utility is subjective and varies by individual. A product can have high utility for one person (like a cigarette to a smoker) even if it lacks objective health usefulness.",
    difficulty: 'Intermediate',
    prerequisites: ["Concept of Utility"],
    tags: ["Consumer Behavior", "Microeconomics"],
    hint: "Think about subjective desire vs objective benefit.",
    common_mistake: "Many students assume that if a product is harmful (like tobacco or medicine with side effects), it cannot possess economic utility."
  },
  {
    id: '66666666-1111-4666-f111-666666660102',
    topic_id: '55555555-1111-4555-e111-555555550101',
    question_text: "According to the Ordinal Utility theory, satisfaction can be measured directly in quantitative units called utils.",
    question_type: 'TF',
    correct_answer: "False",
    explanation: "False. Cardinal utility theory assumes utility is measurable in utils. Ordinal theory rejects quantitative measurement and relies instead on ranking consumer preferences.",
    difficulty: 'Beginner',
    prerequisites: ["Cardinal vs Ordinal Theories"],
    tags: ["Consumer Behavior", "Terminology"],
    hint: "Recall the Latin root 'ordinal' (to order/rank) vs 'cardinal' (counting numbers).",
  },
  {
    id: '66666666-1111-4666-f111-666666660103',
    topic_id: '55555555-1111-4555-e111-555555550102',
    question_text: "A consumer eats 3 bananas, obtaining total utility values of 12 utils, 22 utils, and 29 utils respectively. Calculate the Marginal Utility (MU) of the third banana.",
    question_type: 'FIB',
    correct_answer: "7",
    explanation: "MU = TU3 - TU2 = 29 utils - 22 utils = 7 utils.",
    difficulty: 'Intermediate',
    prerequisites: ["Total vs Marginal Utility calculations"],
    tags: ["Calculations", "Marginal Analysis"],
    hint: "Subtract the total utility of 2 bananas from the total utility of 3 bananas.",
    common_mistake: "Dividing the total utility (29) by 3 instead of taking the marginal difference."
  },
  {
    id: '66666666-1111-4666-f111-666666660104',
    topic_id: '55555555-1111-4555-e111-555555550102',
    question_text: "Explain the behavioral relationship between Marginal Utility (MU) and Total Utility (TU) as consumption increases, specifically identifying what happens at the saturation point.",
    question_type: 'SA',
    correct_answer: "As consumption of a good increases, Total Utility (TU) rises but at a decreasing rate, because Marginal Utility (MU) is positive but continually falling (reflecting the LDMU). When the consumer reaches the saturation point, the Total Utility is at its absolute maximum, and the Marginal Utility of that final unit is exactly equal to zero. If consumption continues past this saturation point, MU becomes negative, causing TU to decrease.",
    explanation: "This explains the mathematical derivative relationship between total and marginal curves. Maximum total utility occurs precisely when the marginal utility curve crosses the horizontal quantity axis (MU = 0).",
    difficulty: 'Intermediate',
    prerequisites: ["LDMU Curve Analysis"],
    tags: ["Graph Analysis", "Subjective Theory"]
  },
  {
    id: '66666666-1111-4666-f111-666666660105',
    topic_id: '55555555-1111-4555-e111-555555550102',
    question_text: "A consumer allocates a monthly budget of 120 Birr between goods X and Y. Good X costs 10 Birr per unit, while Good Y costs 20 Birr. If the consumer's current marginal utility from X is 50 utils and from Y is 80 utils, determine if they are in equilibrium. If not, explain how they should reallocate their expenditures.",
    question_type: 'CHALLENGE',
    correct_answer: "The consumer is not in equilibrium. For equilibrium, the marginal utility per Birr spent must be equal for both goods: MU_X / P_X = MU_Y / P_Y. Checking current values: MU_X / P_X = 50 / 10 = 5 utils per Birr. MU_Y / P_Y = 80 / 20 = 4 utils per Birr. Since MU_X/P_X (5) is greater than MU_Y/P_Y (4), the consumer gets more satisfaction per Birr from X. To maximize utility, the consumer should spend more of their budget on X and less on Y.",
    explanation: "By purchasing more X and less Y, the consumer decreases the marginal utility of X (due to LDMU) and increases the marginal utility of Y, moving toward a state where the ratios are equal.",
    difficulty: 'Advanced',
    prerequisites: ["Consumer Equilibrium Formula", "Law of Diminishing Marginal Utility"],
    tags: ["Equilibrium", "Budget Allocation", "Advanced Math"]
  }
];

// G. FLASHCARDS
export const FLASHCARDS_DATA: FlashcardRecord[] = [
  {
    id: '77777777-1111-4777-g111-777777770101',
    topic_id: '55555555-1111-4555-e111-555555550101',
    front: "What is the primary difference between Cardinal and Ordinal Utility?",
    back: "Cardinal Utility assumes satisfaction can be measured in exact numbers ('utils'), whereas Ordinal Utility states satisfaction cannot be numbered and can only be ranked (e.g. 1st, 2nd, 3rd choice).",
    hint: "Think numbers vs ranks.",
    memory_trick: "Cardinals use counting numbers (C-ardinal -> C-ounting), while Ordinals put things in order (O-rdinal -> O-rder)."
  },
  {
    id: '77777777-1111-4777-g111-777777770102',
    topic_id: '55555555-1111-4555-e111-555555550102',
    front: "What is the status of Marginal Utility (MU) at the consumer's Saturation Point?",
    back: "At the Saturation Point, Marginal Utility (MU) is exactly zero, and Total Utility (TU) is maximized.",
    hint: "If you cannot enjoy another bite, what does that bite add?",
    memory_trick: "Zero extra pleasure means you are completely full (saturated)!"
  }
];

// H. QUIZZES
export const QUIZZES_DATA: QuizRecord[] = [
  {
    id: '88888888-1111-4888-h111-888888880101',
    unit_id: UNIT_IDS.u1,
    title: "Unit 1 Master Assessment",
    question_ids: [
      '66666666-1111-4666-f111-666666660101',
      '66666666-1111-4666-f111-666666660102',
      '66666666-1111-4666-f111-666666660103',
      '66666666-1111-4666-f111-666666660104',
      '66666666-1111-4666-f111-666666660105'
    ]
  }
];

// I. GLOSSARY
export const GLOSSARY_DATA: GlossaryRecord[] = [
  {
    id: '99999999-1111-4999-i111-999999990101',
    subject_id: SUBJECT_ID,
    term: "Utility",
    definition: "The power of a good or service to satisfy human wants; subjective and individual.",
    context: "Unit 1: Theory of Consumer Behaviour"
  },
  {
    id: '99999999-1111-4999-i111-999999990102',
    subject_id: SUBJECT_ID,
    term: "Ceteris Paribus",
    definition: "A Latin phrase meaning 'all other things remaining constant', used to isolate economic relationships.",
    context: "Unit 2: Theories of Demand and Supply"
  },
  {
    id: '99999999-1111-4999-i111-999999990103',
    subject_id: SUBJECT_ID,
    term: "Creative Destruction",
    definition: "Schumpeter's concept describing how industrial mutations continuously revolutionize economic structures, destroying old models while creating innovative ones.",
    context: "Unit 8: Business Startups and Innovation"
  }
];

// J. FORMULAS
export const FORMULAS_DATA: FormulaRecord[] = [
  {
    id: 'aaaaaaaa-1111-4aaa-j111-aaaaaaaaaa01',
    subject_id: SUBJECT_ID,
    name: "Marginal Utility (MU)",
    formula_text: "MU = dTU / dQ",
    description: "Measures the additional satisfaction gained from consuming an extra unit of a good.",
    variables: [
      { name: "dTU", meaning: "Change in Total Utility" },
      { name: "dQ", meaning: "Change in Quantity consumed" }
    ]
  },
  {
    id: 'aaaaaaaa-1111-4aaa-j111-aaaaaaaaaa02',
    subject_id: SUBJECT_ID,
    name: "Consumer Equilibrium (Multi-Good Model)",
    formula_text: "MU_x / P_x = MU_y / P_y = ... = MU_n / P_n = MU_m",
    description: "Determines the optimal consumption bundle where marginal utility per dollar spent is equalized across all commodities.",
    variables: [
      { name: "MU_n", meaning: "Marginal Utility of Good n" },
      { name: "P_n", meaning: "Price of Good n" },
      { name: "MU_m", meaning: "Marginal Utility of Money" }
    ]
  }
];

// K. SEARCH INDEX
export const SEARCH_INDEX_DATA: SearchIndexRecord[] = [
  {
    id: 'bbbbbbbb-1111-4bbb-k111-bbbbbbbbbb01',
    table_name: "lessons",
    record_id: '44444444-1111-4444-d111-444444440101',
    title: "Consumer Utility Concepts",
    content_snippet: "Utility represents subjective fulfillment received from utilizing goods, differing from objective usability.",
    keywords: ["utility", "subjective", "cardinal", "ordinal", "utils"]
  },
  {
    id: 'bbbbbbbb-1111-4bbb-k111-bbbbbbbbbb02',
    table_name: "formulas",
    record_id: 'aaaaaaaa-1111-4aaa-j111-aaaaaaaaaa02',
    title: "Consumer Equilibrium Equation",
    content_snippet: "Optimal consumption bundle where MU_X/P_X = MU_Y/P_Y = Marginal Utility of Money.",
    keywords: ["equilibrium", "satisfaction", "maximize", "budget", "income"]
  }
];

// Helper to compile the entire relational learning database into a single cohesive JSON payload
export function getEntireRelationalDb() {
  return {
    subject: SUBJECT_DATA,
    units: UNITS_DATA,
    chapters: CHAPTERS_DATA,
    lessons: LESSONS_DATA,
    topics: TOPICS_DATA,
    questions: QUESTIONS_DATA,
    flashcards: FLASHCARDS_DATA,
    quizzes: QUIZZES_DATA,
    glossary: GLOSSARY_DATA,
    formulas: FORMULAS_DATA,
    search_index: SEARCH_INDEX_DATA
  };
}
