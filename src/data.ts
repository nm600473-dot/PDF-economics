// Ethiopian Grade 10 Economics Textbook Data

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string; // matches one of the options
  explanation: string;
}

export interface Chapter {
  id: number;
  title: string;
  objectives: string[];
  keyTerms: string[];
  summary: string;
  sections: {
    title: string;
    content: string;
  }[];
  quiz: QuizQuestion[];
}

export const CHAPTERS_DATA: Chapter[] = [
  {
    id: 1,
    title: "Unit 1: Theory of Consumer Behaviour",
    objectives: [
      "Explain the concept of cardinal utility",
      "Discuss the law of diminishing marginal utility (LDMU)",
      "Illustrate the consumer optimum under cardinal utility approaches",
      "Mention the assumptions of ordinal utility theory"
    ],
    keyTerms: ["Utility", "Utils", "Cardinal Utility", "Ordinal Utility", "Marginal Utility (MU)", "Total Utility (TU)", "Law of Diminishing Marginal Utility (LDMU)", "Consumer Equilibrium"],
    summary: "This unit introduces how consumers allocate their limited income among various goods to maximize satisfaction. It explores the Cardinal approach (where utility is measurable in 'utils') and the Ordinal approach (ranking preferences). A key highlight is the Law of Diminishing Marginal Utility, stating that as consumption of a good increases, the additional satisfaction (MU) from successive units decreases.",
    sections: [
      {
        title: "1.1 The Concept of Utility",
        content: "Utility is the level of satisfaction or pleasure derived from the consumption of a good or service. It is a qualitative, subjective concept (non-smokers get zero utility from cigarettes). It is different from usefulness—for example, a harmful medicine has utility because it satisfies a want, even if it is not 'useful' in a general sense. Economics tries to measure utility in two ways: Cardinal and Ordinal."
      },
      {
        title: "1.2 The Cardinal Utility Theory",
        content: "The Cardinal school assumes utility can be measured quantitatively in units called 'utils' or in monetary terms (the amount a consumer is willing to pay). Assumptions include: 1) Rationality (aims to maximize utility), 2) Cardinality (measurable), 3) Constant marginal utility of money, and 4) Diminishing marginal utility."
      },
      {
        title: "1.3 Total Utility & Marginal Utility",
        content: "Total Utility (TU) is the total satisfaction from consuming n units. Marginal Utility (MU) is the additional utility from one more unit: MU = dTU/dQ. As Beka eats oranges or Amina drinks coffee, TU rises at a decreasing rate, reaches a saturation point where MU = 0, and then declines as MU becomes negative (dissatisfaction)."
      },
      {
        title: "1.4 Consumer Maximization Problem",
        content: "A consumer reaches equilibrium when utility is maximized given a budget. For a single commodity X: MUx = Px. If MUx > Px, the consumer buys more X. For multiple commodities: MU_A/P_A = MU_B/P_B = ... = MU_N/P_N = MU of Money (MUM)."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "Total utility is the sum of all marginal utilities.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "Yes! Total utility (TU) is mathematically the cumulative sum of marginal utilities (MUs) for all units consumed."
      },
      {
        id: 2,
        question: "Which of the following is FALSE about utility?",
        options: [
          "The utility of a product can be different at different places and times.",
          "Utility means usefulness.",
          "Utility is pleasure derived from the consumption of a good or service.",
          "The same commodity gives different utilities to different consumers."
        ],
        correctAnswer: "Utility means usefulness.",
        explanation: "Correct! 'Utility' and 'usefulness' are NOT synonymous. Usefulness is an objective quality of a product, while utility is a subjective value to the consumer."
      },
      {
        id: 3,
        question: "When we rank the utility gained from the consumption of different commodities as 1st, 2nd, and 3rd, we are measuring utility:",
        options: ["Cardinally", "Ordinally", "Both Cardinally and Ordinally", "Using Traditional theory"],
        correctAnswer: "Ordinally",
        explanation: "Ranking or ordering preferences is the definition of Ordinal utility measurement."
      },
      {
        id: 4,
        question: "What is true if total utility is increasing at a decreasing rate?",
        options: [
          "Marginal utility is increasing.",
          "Marginal utility is zero.",
          "Marginal utility is decreasing.",
          "Marginal utility will be negative."
        ],
        correctAnswer: "Marginal utility is decreasing.",
        explanation: "When TU increases at a decreasing rate, each additional unit adds less utility, meaning Marginal Utility (MU) is positive but decreasing."
      }
    ]
  },
  {
    id: 2,
    title: "Unit 2: Theories of Demand and Supply",
    objectives: [
      "Explain the theory of demand and supply",
      "Identify factors affecting demand and supply",
      "Demonstrate market equilibrium graphically and mathematically",
      "Calculate and interpret price, income, and cross-price elasticities"
    ],
    keyTerms: ["Demand", "Supply", "Market Equilibrium", "Equilibrium Price", "Shortage", "Surplus", "Price Elasticity of Demand (Ed)", "Cross-Price Elasticity", "Income Elasticity"],
    summary: "This unit explains how prices and quantities are determined in a market by the interaction of demand (buyers) and supply (sellers). It defines the law of demand (inverse relationship between price and quantity) and law of supply (direct relationship). It covers market clearing equilibrium, excess states, and the sensitivity metrics of demand and supply (elasticity).",
    sections: [
      {
        title: "2.1 Theory of Demand",
        content: "Demand is the ability and willingness to buy a specific quantity of a commodity at a prevailing price during a given period. Law of Demand: Price and quantity demanded are inversely related (negative slope), ceteris paribus. Factors affecting demand include: price of the good, consumer income, prices of related goods (substitutes & complements), tastes/habits, population, and price expectations."
      },
      {
        title: "2.2 Theory of Supply",
        content: "Supply is the amount of a product that a producer is willing and able to produce and make available at given prices. Law of Supply: Price and quantity supplied are directly related (positive slope). Factors affecting supply: cost of production factors, technology, taxes/subsidies, number of sellers, and price expectations."
      },
      {
        title: "2.3 Market Equilibrium",
        content: "Market Equilibrium occurs where quantity demanded equals quantity supplied (Qd = Qs). The corresponding price is the market-clearing price. If price is above equilibrium, there is a surplus (excess supply). If price is below, there is a shortage (excess demand). Forces of competition push the price back toward equilibrium."
      },
      {
        title: "2.4 Elasticities of Demand and Supply",
        content: "Elasticity measures sensitivity. Price Elasticity of Demand (Ed) = % Change in Q / % Change in P. It can be point or arc elasticity. If Ed > 1, demand is elastic; if Ed < 1, it is inelastic; if Ed = 1, it is unitary elastic. Cross elasticity distinguishes substitutes (positive) and complements (negative). Income elasticity distinguishes normal/luxury (positive) and inferior (negative) goods."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "An increase in market demand and a decrease in market supply lead to raising the equilibrium price.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "True! High demand pulls prices up, and low supply pushes prices up, so both shifts lead to a higher equilibrium price."
      },
      {
        id: 2,
        question: "Which of the following is a place, condition, or mechanism that brings together buyers and sellers to exchange goods and services?",
        options: ["Demand", "Supply", "Market", "Elasticity"],
        correctAnswer: "Market",
        explanation: "A Market is defined as any mechanism or medium that allows buyers and sellers to interact and execute transactions."
      },
      {
        id: 3,
        question: "If a 10% increase in a product's price is accompanied by only a 2% decrease in quantity demanded, the demand is:",
        options: ["Elastic", "Unitary Elastic", "Inelastic", "Perfectly Elastic"],
        correctAnswer: "Inelastic",
        explanation: "Ed = 2% / 10% = 0.2. Since 0.2 < 1, the demand is relatively inelastic (not highly responsive to price)."
      },
      {
        id: 4,
        question: "The value of cross-price elasticity between tea and coffee is expected to be:",
        options: ["Negative", "Positive", "Zero", "Infinite"],
        correctAnswer: "Positive",
        explanation: "Tea and coffee are substitute goods. As the price of coffee rises, consumers switch to tea, causing tea demand to increase (positive relationship)."
      }
    ]
  },
  {
    id: 3,
    title: "Unit 3: Theories of Production and Cost",
    objectives: [
      "State production functions in the short run and long run",
      "Calculate average product (AP), marginal product (MP), and identify production stages",
      "Draw and explain the relationship between cost curves (TFC, TVC, TC, ATC, AVC, MC)",
      "Explain returns to scale and technological changes"
    ],
    keyTerms: ["Short Run", "Long Run", "Total Product (TP)", "Average Product (AP)", "Marginal Product (MP)", "Law of Diminishing Returns", "Fixed Cost (TFC)", "Variable Cost (TVC)", "Marginal Cost (MC)", "Returns to Scale"],
    summary: "This unit focuses on supply-side microeconomics: how firms convert inputs (Labor, Capital) into outputs, and the costs incurred. It distinguishes between the Short Run (at least one fixed input) and Long Run (all inputs variable). It traces the stages of production, cost concepts, and the inverse/mirror relationship between productivity curves (AP, MP) and cost curves (AVC, MC).",
    sections: [
      {
        title: "3.1 Short-Run Production Function",
        content: "In the short run, capital (K) is fixed and labor (L) is variable. Total Product (TP) increases initially at an increasing rate, then at a decreasing rate, and eventually falls. Average Product of Labor (APL) = TP / L. Marginal Product of Labor (MPL) = dTP / dL."
      },
      {
        title: "3.2 The Three Stages of Production",
        content: "Stage I (Increasing Returns): From L=0 to where APL is maximum. MPL is positive and rising, then starts falling. Stage II (Diminishing Returns): From maximum APL to where TP is maximum (MPL = 0). This is the rational stage of operation! Stage III (Negative Returns): Beyond maximum TP, where MPL is negative."
      },
      {
        title: "3.3 Short-Run Cost Concepts",
        content: "Total Cost (TC) = Total Fixed Cost (TFC) + Total Variable Cost (TVC). TFC does not vary with output (e.g. rent). TVC varies with output (e.g. wages, raw materials). Average Total Cost (ATC) = TC / Q = AFC + AVC. Marginal Cost (MC) = dTC / dQ. MC intersects ATC and AVC at their minimum points."
      },
      {
        title: "3.4 Long-Run Production & Cost",
        content: "In the long run, all inputs are variable. Firms experience Returns to Scale: 1) Increasing returns to scale (output increases by more than input proportion), 2) Constant returns to scale, and 3) Decreasing returns to scale. Long-run Average Cost (LAC) is U-shaped due to economies and diseconomies of scale."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "When the marginal product of labor is rising, the average product of labor is also increasing.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "True! As long as the marginal value (MP) is above the average value (AP), it pulls the average up."
      },
      {
        id: 2,
        question: "The gap between AVC and ATC is continuously narrowing as output increases because:",
        options: [
          "TFC is decreasing.",
          "AFC is decreasing.",
          "MC is increasing.",
          "AVC is U-shaped."
        ],
        correctAnswer: "AFC is decreasing.",
        explanation: "The difference between ATC and AVC is AFC (ATC - AVC = AFC). Since TFC is constant, AFC = TFC / Q declines as output Q increases, making the two curves get closer."
      },
      {
        id: 3,
        question: "A rational firm will always choose to operate in which stage of production?",
        options: ["Stage I", "Stage II", "Stage III", "Stage IV"],
        correctAnswer: "Stage II",
        explanation: "Stage II is the economically efficient stage. In Stage I, inputs are underutilized. In Stage III, adding labor actually reduces total output (negative MP)."
      },
      {
        id: 4,
        question: "All of the following cost curves are U-shaped EXCEPT:",
        options: ["AVC", "ATC", "MC", "AFC"],
        correctAnswer: "AFC",
        explanation: "AFC (Average Fixed Cost) is a continuously declining hyperbola, not U-shaped, because fixed costs are spread over more and more units."
      }
    ]
  },
  {
    id: 4,
    title: "Unit 4: Market Structures",
    objectives: [
      "Explain characteristics of different market structures",
      "Analyze demand and revenue curves of a firm in each market",
      "Calculate total, average, and marginal revenues",
      "Compare perfect competition and imperfect competition"
    ],
    keyTerms: ["Perfect Competition", "Monopoly", "Monopolistic Competition", "Oligopoly", "Price Taker", "Price Maker", "Product Differentiation", "Duopoly", "Barrier to Entry"],
    summary: "Firms operate under different market environments depending on competition. Perfect Competition features thousands of price-taker sellers of homogeneous products. Monopoly features a single seller (price-maker) with strong entry barriers. Monopolistic Competition has many sellers of differentiated products. Oligopoly has a few mutually interdependent dominant firms.",
    sections: [
      {
        title: "4.1 Perfectly Competitive Markets",
        content: "Characteristics: 1) Large number of buyers and sellers, 2) Homogeneous product, 3) Free entry and exit, 4) Perfect information. Since firms are price takers, the demand curve is perfectly horizontal at the market price (P = AR = MR = D)."
      },
      {
        title: "4.2 Pure Monopoly Market",
        content: "A single firm dominates the industry. No close substitutes. Price-maker with strong entry barriers (patents, resources, economies of scale). The monopolist faces a downward-sloping demand curve. AR = P, but MR is below AR because to sell more, it must lower the price of all units: TR is an inverse U, and MR = dTR/dQ."
      },
      {
        title: "4.3 Monopolistically Competitive Market",
        content: "Combines features of competition and monopoly: many buyers/sellers, free entry/exit, but with Product Differentiation (branding, style). Thus, each firm has a downward-sloping, but relatively flat/elastic demand curve (highly responsive because close substitutes exist)."
      },
      {
        title: "4.4 Oligopoly Market",
        content: "A few dominant firms control the market (e.g. oil, cement in Ethiopia). Mutual interdependence: actions of one firm trigger rival reactions. High entry barriers. A special case of oligopoly with only two firms is a Duopoly (e.g., Ethio-Telecom and Safaricom in Ethiopia)."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "A pure monopolist is a price-taker.",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "False! A monopolist is the sole supplier in the market, giving them substantial power to set prices (a 'price-maker')."
      },
      {
        id: 2,
        question: "Which market structure is characterized by a perfectly horizontal demand curve for an individual firm?",
        options: ["Perfect Competition", "Monopoly", "Oligopoly", "Monopolistic Competition"],
        correctAnswer: "Perfect Competition",
        explanation: "In Perfect Competition, individual firms are too small to affect the price, so they can sell any amount at the prevailing market price."
      },
      {
        id: 3,
        question: "Safaricom and Ethio-Telecom in Ethiopia are examples of:",
        options: ["Perfect Competition", "Pure Monopoly", "Duopoly (Oligopoly)", "Monopolistic Competition"],
        correctAnswer: "Duopoly (Oligopoly)",
        explanation: "Since there are exactly two major telecommunications firms competing, it represents a Duopoly, which is a special two-firm Oligopoly."
      }
    ]
  },
  {
    id: 5,
    title: "Unit 5: Banking and Finance",
    objectives: [
      "Discuss financial intermediaries, markets, and institutions",
      "Explain the historical development of banking in Ethiopia",
      "Understand Microfinance, e-banking, and indigenous financial institutions ('Iqqub', 'Iddir')"
    ],
    keyTerms: ["Financial Intermediary", "Money Market", "Capital Market", "National Bank of Ethiopia (NBE)", "Microfinance", "Iqqub", "Iddir"],
    summary: "This unit covers the lifeblood of the economy: financial systems. Financial intermediaries (like banks) channel savings from depositors to borrowers. It outlines the historical evolution of banking in Ethiopia (from the 1905 Bank of Abyssinia onwards) and highlights microfinance, electronic banking, and essential local indigenous saving clubs like 'Iqqub' and social safety networks like 'Iddir'.",
    sections: [
      {
        title: "5.1 Financial Intermediaries & Markets",
        content: "Intermediaries (e.g. commercial banks) act as middlemen, providing safety and liquidity to depositors, and capital to investors. Financial markets have two components: 1) Money Market (short-term instruments under 1 year, e.g. T-bills, commercial papers), and 2) Capital Market (long-term, e.g. stocks and bonds)."
      },
      {
        title: "5.2 History of Banking in Ethiopia",
        content: "1905: Modern banking starts with the Bank of Abyssinia (co-owned with Egypt). 1931: Replaced by the state-controlled Bank of Ethiopia. 1936-41: Italian occupation banks. 1943: State Bank of Ethiopia established. 1963: Split into National Bank of Ethiopia (NBE, central bank) and Commercial Bank of Ethiopia (CBE). 1974-91: Socialist nationalization. 1991+: Liberalization and opening of private banks."
      },
      {
        title: "5.3 Microfinance & Money Lenders",
        content: "Microfinance institutions (MFIs) provide credit and savings to the economically active poor without collateral (often using group lending/social guarantees), pioneered by Muhammad Yunus. Ethiopia has over 41 active MFIs helping rural and low-income populations."
      },
      {
        title: "5.4 Indigenous Financial Institutions",
        content: "Ethiopia has rich traditional institutions: 1) Iqqub: A rotating savings and credit association where members contribute weekly/monthly and draw lots to receive a pool of cash. 2) Iddir: A social mutual-insurance association that provides financial support and funeral services upon family bereavement."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "In Ethiopia, modern banking started with the establishment of the Bank of Abyssinia in 1905.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "True! Modern banking was initiated in 1905 under Emperor Menelik II with the British-owned National Bank of Egypt."
      },
      {
        id: 2,
        question: "Which of the following is a rotating savings association in Ethiopia where members pool money and draw lots?",
        options: ["Iddir", "Iqqub", "Microfinance", "SACCO"],
        correctAnswer: "Iqqub",
        explanation: "Iqqub is a highly popular traditional financial rotating saving club, while Iddir is primarily for funeral and emergency mutual assistance."
      }
    ]
  },
  {
    id: 6,
    title: "Unit 6: Economic Growth",
    objectives: [
      "Define and measure economic growth",
      "Differentiate between growth and development",
      "Explain the phases of the Business Cycle"
    ],
    keyTerms: ["GDP", "Real GDP (RGDP)", "Per Capita GDP", "Economic Development", "Business Cycle", "Boom", "Recession", "Trough", "Recovery"],
    summary: "Economic growth measures the increase in a nation's productive output over time, calculated using changes in Real GDP. The unit covers determinants of productivity (physical/human capital, natural resources, technology), compares Growth (quantitative) vs. Development (structural/qualitative transformation), and charts the cyclical expansions and contractions of the economy.",
    sections: [
      {
        title: "6.1 Definition & Measurement",
        content: "Economic growth is measured as the percentage change in Real GDP (adjusted for inflation) from one year to the next. Per Capita RGDP = RGDP / Population, representing average standard of living. Real GDP is preferred over Nominal GDP because it filters out price inflation."
      },
      {
        title: "6.2 Growth vs. Development",
        content: "Growth is a purely quantitative expansion (GDP increase). Development is a broader qualitative process including structural changes (industrialization, shift away from primary agriculture), poverty reduction, and improved literacy and healthcare. Growth is a necessary, but not sufficient, condition for development."
      },
      {
        title: "6.3 The Business Cycle & Its Phases",
        content: "Economic growth fluctuates along a trend line. The Business Cycle consists of four phases: 1) Prosperity/Boom/Peak (high demand, investment, employment), 2) Recession (contracting output, falling prices/wages), 3) Depression/Slump/Trough (lowest output/employment), and 4) Recovery/Expansion (growing output toward a new peak)."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "Economic growth can take place without economic development.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "True! An economy can experience a rise in GDP (growth) without undergoing structural social or qualitative improvements (development)."
      },
      {
        id: 2,
        question: "Which of the following describes the lowest point of a business cycle?",
        options: ["Peak", "Recession", "Trough / Depression", "Recovery"],
        correctAnswer: "Trough / Depression",
        explanation: "The trough (or slump/depression) is the lowest point of economic contraction, from which recovery begins."
      }
    ]
  },
  {
    id: 7,
    title: "Unit 7: The Ethiopian Economy",
    objectives: [
      "Examine components of GDP in the Ethiopian context",
      "Analyze the primary sectors: Agriculture, Industry, and Services",
      "Calculate nominal, real GDP, and the GDP Deflator"
    ],
    keyTerms: ["Agriculture Sector", "Smallholder", "Industrial Sector", "Manufacturing", "Service Sector", "ADLI Strategy", "GDP Deflator"],
    summary: "This unit studies the structural composition of the Ethiopian economy. It covers the GDP expenditure identity (Y = C + I + G + NX), analyzes the historical primacy of the Agriculture sector (backbone employing over 80%), and tracks the recent growth of the Services and Construction/Industry sectors under the Agricultural Development Led Industrialization (ADLI) strategy.",
    sections: [
      {
        title: "7.1 GDP Components",
        content: "GDP is defined as Y = C + I + G + NX. Consumption (C) represents household purchases. Investment (I) is capital/machinery and structures. Government Purchases (G) is public payroll and works (excluding transfers). Net Exports (NX) is Exports (X) minus Imports (M)."
      },
      {
        title: "7.2 The Primary Sectors of Ethiopia",
        content: "1) Agriculture: Historically contributes ~45% of GDP and employs ~85% of people. Divided into smallholder farming (dominates 90%), pastoral, and commercial. 2) Industry: Represents ~13% of GDP, dominated by Construction and food/beverage manufacturing. 3) Services: Contributes ~45% of GDP, leading in output contribution, representing retail, transport, and banking."
      },
      {
        title: "7.3 ADLI Strategy",
        content: "Agricultural Development Led Industrialization (ADLI) is Ethiopia's core development strategy. It prioritizes agricultural modernization to raise farmer productivity and incomes, creating raw materials and demand to feed and grow the secondary industrial sector."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "In the Ethiopian economy, the smallholder farming system accounts for more than 90 percent of agricultural production.",
        options: ["True", "False"],
        correctAnswer: "True",
        explanation: "True! Smallholder farmers cultivate tiny plots (under 2 hectares) but dominate national food crop production."
      },
      {
        id: 2,
        question: "What is the formula for calculating the GDP Deflator?",
        options: [
          "(Nominal GDP / Real GDP) * 100",
          "(Real GDP / Nominal GDP) * 100",
          "Real GDP * Nominal GDP",
          "Nominal GDP - Real GDP"
        ],
        correctAnswer: "(Nominal GDP / Real GDP) * 100",
        explanation: "Correct! The GDP Deflator is the ratio of Nominal GDP to Real GDP multiplied by 100, which reflects inflation."
      }
    ]
  },
  {
    id: 8,
    title: "Unit 8: Business Startups and Innovation",
    objectives: [
      "Define innovation and differentiate types (product, process, marketing, eco-)",
      "Explain the nature of business startups and compare to small businesses",
      "Understand feasibility plans, SWOT, and Cost-Benefit Analysis (CBA)"
    ],
    keyTerms: ["Innovation", "Creative Destruction", "Startup", "Sole Proprietorship", "Partnership", "Corporation", "SWOT Analysis", "Cost-Benefit Analysis (CBA)"],
    summary: "This final unit focuses on entrepreneurship and innovation. It defines innovation (pioneering new or improved products/processes) and Schumpeter's concept of 'Creative Destruction'. It explains business startup formation (sole proprietorships, partnerships, corporations) and teaches students the tools of project feasibility: SWOT Analysis and Cost-Benefit Analysis.",
    sections: [
      {
        title: "8.1 Innovation & Creative Destruction",
        content: "Innovation is the execution of a creative idea to add value. Types of innovation (Oslo Manual): Product, Process, Organizational, Marketing, and Eco-Innovation. Joseph Schumpeter introduced 'Creative Destruction', showing that new innovative products inevitably make old models obsolete (e.g., smartphones replacing film cameras)."
      },
      {
        title: "8.2 Types of Business Organizations",
        content: "1) Sole Proprietorship: One owner, easy to set up, unlimited liability. 2) Partnership: 2 to 20 owners, shared resources, joint unlimited liability. 3) Corporation: Separate legal entity, stockholders have limited liability, controlled by a board."
      },
      {
        title: "8.3 Feasibility Studies & SWOT",
        content: "A Feasibility Study is an inexpensive proof of concept answering: Will it work? Is it profitable? SWOT Analysis examines: Strengths & Weaknesses (internal factors), and Opportunities & Threats (external factors)."
      },
      {
        title: "8.4 Cost-Benefit Analysis (CBA)",
        content: "CBA is a quantitative decision tool that compiles lists of costs and benefits, assigns monetary values to them (direct & indirect), and calculates the Benefit-Cost Ratio (B/C). A ratio > 1 means the project is financially viable."
      }
    ],
    quiz: [
      {
        id: 1,
        question: "A sole proprietorship protects its owner with limited liability.",
        options: ["True", "False"],
        correctAnswer: "False",
        explanation: "False! In a sole proprietorship, the owner and business are legally one. The owner bears unlimited liability, meaning personal assets can be seized to pay business debts."
      },
      {
        id: 2,
        question: "In a SWOT analysis, Opportunities and Threats are:",
        options: ["Internal factors", "External factors", "Financial metrics", "Personal objectives"],
        correctAnswer: "External factors",
        explanation: "Strengths and Weaknesses are internal to the firm, while Opportunities and Threats arise from the external market environment."
      }
    ]
  }
];

export const ETHIOPIAN_BANKING_TIMELINE = [
  { year: "1905", title: "Bank of Abyssinia Founded", desc: "First modern bank established under Emperor Menelik II, co-managed with the National Bank of Egypt (British owned)." },
  { year: "1931", title: "Bank of Ethiopia Replaces It", desc: "Emperor Haile Selassie liquidates the Bank of Abyssinia, establishing the first fully independent state-controlled bank." },
  { year: "1936", title: "Italian Occupation Banks", desc: "During Italian rule, Italian bank branches (Banca d'Italia, Banco di Roma) operate, liquidating local banking." },
  { year: "1943", title: "State Bank of Ethiopia", desc: "Formed post-liberation, serving as both the central issuer of currency and the sole commercial bank." },
  { year: "1963", title: "Split & Dual Banking", desc: "The State Bank splits into the National Bank of Ethiopia (central bank) and the Commercial Bank of Ethiopia (CBE)." },
  { year: "1974", title: "Socialist Nationalization", desc: "The Derg nationalizes all private banks, merging them into CBE, forming a tight state-owned monopoly." },
  { year: "1991", title: "Liberalization & Private Banks", desc: "With transition to a market economy, private banking is legalized, triggering the rise of private banks." }
];
