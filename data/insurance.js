// Insurance case studies — each company runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "aldermoor-insurance-claims-platform",
  name: "Aldermoor Insurance",
  industry: "Insurance",
  region: "EMEA",
  title: "Aldermoor Insurance runs fraud scoring, telematics pricing and claims fast-track on one data platform",
  summary: "One streaming lakehouse, three production ML use cases across motor and home claims.",
  snapshot: {
    "Type": "Property & casualty insurer (motor and home)",
    "Policies": "4 million",
    "Claims": "~600,000 per year",
    "Region": "United Kingdom & Ireland (EMEA)",
    "Distribution": "Direct, price-comparison sites, brokers"
  },
  stats: [
    { value: "3", label: "ML use cases live on one platform in 12 months" },
    { value: "£18M", label: "fraud prevented in the first year" },
    { value: "40%", label: "of simple claims now settled the same day" }
  ],
  topics: ["Claims Fraud Detection", "Telematics Pricing", "Claims Automation", "Data Lakehouse", "AI Platform Engineering"],
  challenge: [
    "Aldermoor's claims, policy and telematics data lived in separate systems built over twenty years. Every analytics project started with months of data extraction, and each team built its own pipeline, so the same customer looked different in every report.",
    "Fraud was found weeks after payout, motor prices ignored how people actually drove, and simple claims waited in the same queue as complex ones. Leadership wanted all three fixed — without three separate projects and three separate platforms."
  ],
  challengePoints: [
    "Claims, policy and telematics data in disconnected systems",
    "Every new analytics project rebuilt its own pipelines",
    "Fraud detected weeks after the claim was paid",
    "Simple and complex claims handled in the same slow queue"
  ],
  useCases: [
    {
      name: "Claims fraud scoring",
      problem: "Organised fraud rings staged accidents and reused the same garages and witnesses; investigators only saw patterns after payout.",
      built: "Every first notification of loss is streamed to Kafka and scored in real time by a KServe model using claim history, linked parties and repair-shop features from the lakehouse.",
      result: "Suspicious claims are referred before payment; fraud savings rose to £18M in year one."
    },
    {
      name: "Telematics-based motor pricing",
      problem: "Young drivers paid the same high price whether they drove carefully or not.",
      built: "App and black-box trip events flow through Kafka into the lakehouse; nightly Spark jobs on EKS build driving scores, and a pricing model served by KServe adjusts renewal premiums.",
      result: "Safe young drivers saw lower renewal prices and retention in that segment improved by 12%."
    },
    {
      name: "Claims triage and fast-track",
      problem: "Glass and minor damage claims waited days behind complex injury claims.",
      built: "A triage model classifies each new claim by complexity and routes simple ones to straight-through settlement.",
      result: "40% of simple claims are now settled on the same day."
    }
  ],
  solution: [
    "The platform team built one shared foundation instead of three projects. Kafka with Kafka Connect captures policy and claims changes from core systems, the mobile app and telematics devices publish events directly, and Schema Registry keeps every data contract versioned.",
    "All data lands once in the S3 lakehouse. Spark jobs on EKS, scheduled by Airflow, build curated gold tables — customer, policy, claim, vehicle and driving behaviour — that all three use cases share. Each use case has its own training DAG, MLflow experiment and KServe InferenceService, but the same platform, the same Git workflow and the same Argo CD deployment process.",
    "Because the second and third use cases reused the data and the paved road built for the first, they went live in a fraction of the time. Each model promotion is a standard change in the ITSM tool, giving auditors a single, consistent record."
  ],
  diagram: `flowchart TB
  subgraph SRC["Source systems"]
    S1["Policy admin"]
    S2["Claims system"]
    S3["Telematics app / devices"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S2 --> K1
  S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: customer, claim, driving score"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs (one per use case)"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Fraud model"]
    M2["Pricing model"]
    M3["Triage model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "new claims" --> M1
  K2 -- "new claims" --> M3
  M1 --> C1["Investigators"]
  M3 --> C2["Fast-track settlement"]
  M2 --> C3["Renewal pricing engine"]`,
  results: [
    "Three ML use cases in production within twelve months, all on one platform.",
    "The second and third use cases went live in about a third of the time of the first, because data and pipelines were reused.",
    "Fraud is caught before payment instead of weeks later.",
    "Customers with simple claims are paid the same day, lifting satisfaction scores."
  ],
  owners: [
    ["Application teams", "Policy admin, claims system, telematics app"],
    ["Data engineering (ops)", "Kafka, connectors, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Shared gold tables for customer, claim and driving data"],
    ["Data science", "Fraud, pricing and triage models"],
    ["ML engineering", "Training DAGs and InferenceServices for each use case"],
    ["Platform team", "Shared EKS platform, Terraform, CI/CD, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "brightwater-life-underwriting-retention",
  name: "Brightwater Life",
  industry: "Insurance",
  region: "APAC",
  title: "Brightwater Life speeds up underwriting, cuts policy lapses and focuses its agents with one AI platform",
  summary: "Instant underwriting, lapse prediction and agent lead scoring on shared data.",
  snapshot: {
    "Type": "Life and health insurer",
    "Policyholders": "11 million",
    "Agents": "60,000 tied agents",
    "Region": "South Asia (APAC)",
    "Channels": "Agents, bank partners, online"
  },
  stats: [
    { value: "70%", label: "of applications underwritten without manual review" },
    { value: "18%", label: "fewer policy lapses in year two" },
    { value: "2.4×", label: "agent conversion on scored leads" }
  ],
  topics: ["Underwriting Automation", "Churn / Lapse Prediction", "Lead Scoring", "Data Lakehouse", "MLOps"],
  challenge: [
    "Brightwater's growth depended on 60,000 agents and a slow, paper-heavy underwriting process. Medical reports, bank partner files and agent visit notes all arrived in different formats, and underwriters retyped much of it.",
    "Around one in five policies lapsed in the second year because customers stopped paying premiums, and agents spent most of their time on leads that never converted. Each problem had been tackled with spreadsheets owned by different departments."
  ],
  challengePoints: [
    "Manual underwriting taking 7–10 days",
    "High second-year policy lapse rate",
    "Agents chasing low-quality leads",
    "Partner and medical data in inconsistent formats"
  ],
  useCases: [
    {
      name: "Instant underwriting",
      problem: "Every application, even for healthy young applicants, went through a full manual review.",
      built: "Applications, medical test results and bureau data stream through Kafka; an underwriting risk model on KServe approves low-risk cases instantly and routes the rest to underwriters with a risk summary.",
      result: "70% of applications are decided without manual review; decision time dropped from days to minutes."
    },
    {
      name: "Policy lapse prediction",
      problem: "The company learned a customer had stopped paying only after the grace period ended.",
      built: "A weekly Airflow pipeline scores every active policy for lapse risk from payment history and engagement; high-risk customers get a reminder or an agent call.",
      result: "Second-year lapses fell by 18%."
    },
    {
      name: "Agent lead scoring",
      problem: "Agents worked leads in the order they arrived, not by likelihood to buy.",
      built: "A propensity model scores every lead overnight; the agent app shows the best leads first.",
      result: "Conversion on scored leads is 2.4 times higher than before."
    }
  ],
  solution: [
    "Brightwater standardised data integration on Kafka. Kafka Connect pulls from the policy administration system and bank partner feeds, the agent app publishes visit and lead events, and Schema Registry enforces a single application schema across all channels.",
    "The S3 lakehouse holds a single customer and policy history. Spark jobs on EKS, orchestrated by Airflow, produce shared gold tables used by all three models. Each model is trained as a Kubernetes Job, tracked in MLflow and served through KServe, with Argo CD deploying every change from Git.",
    "Because India's festive and tax-saving seasons bring sharp spikes in applications, the underwriting endpoint autoscales with HPA limits set by the platform team, and Karpenter adds nodes only for the peak weeks."
  ],
  diagram: `flowchart TB
  subgraph SRC["Source systems"]
    S1["Policy admin"]
    S2["Bank partner feeds"]
    S3["Agent mobile app"]
    S4["Medical / bureau APIs"]
  end
  subgraph K["Kafka (Confluent)"]
    K2["Topics + Schema Registry"]
  end
  S1 & S2 & S3 & S4 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: customer, policy, payments, leads"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Underwriting model (autoscaling)"]
    M2["Lapse model"]
    M3["Lead score model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "applications" --> M1 --> U["Instant decision / underwriter queue"]
  M2 --> R["Reminders + agent calls"]
  M3 --> A["Agent app"]`,
  results: [
    "Most applications are decided in minutes rather than a week.",
    "Fewer policies lapse, protecting long-term revenue.",
    "Agents spend their time on customers most likely to buy.",
    "All three models share one platform, one data foundation and one deployment process."
  ],
  owners: [
    ["Application teams", "Policy admin, agent app, partner integrations"],
    ["Data engineering (ops)", "Kafka, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Customer, policy and lead gold tables"],
    ["Data science", "Underwriting, lapse and lead models"],
    ["ML engineering", "Serving, autoscaling limits, retraining DAGs"],
    ["Platform team", "EKS, Karpenter, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "cresthaven-mutual-commercial-risk",
  name: "Cresthaven Mutual",
  industry: "Insurance",
  region: "AMER",
  title: "Cresthaven Mutual sees catastrophe exposure in near real time and triages commercial risks faster",
  summary: "Catastrophe exposure, submission triage and subrogation recovery on one commercial data platform.",
  snapshot: {
    "Type": "Commercial property & casualty mutual",
    "Insured locations": "1.2 million",
    "Submissions": "~250,000 broker submissions per year",
    "Region": "United States (AMER)",
    "Lines": "Property, general liability, commercial auto"
  },
  stats: [
    { value: "Hours", label: "to know catastrophe exposure (was 2–3 weeks)" },
    { value: "35%", label: "faster quote turnaround for brokers" },
    { value: "$9M", label: "additional subrogation recoveries per year" }
  ],
  topics: ["Catastrophe Exposure", "Underwriting Triage", "Subrogation", "Real-Time Analytics", "Data Lakehouse"],
  challenge: [
    "When a hurricane or wildfire hit, Cresthaven's executives asked one question: how much do we have at risk? Answering it took weeks of manual spreadsheet work across policy systems.",
    "Meanwhile underwriters spent hours on broker submissions that were outside the company's appetite, and the claims team rarely pursued money owed by other insurers after a claim was paid."
  ],
  challengePoints: [
    "Weeks to estimate exposure after a catastrophe",
    "Underwriters overloaded with out-of-appetite submissions",
    "Missed subrogation (recovery) opportunities",
    "Location and policy data scattered across systems"
  ],
  useCases: [
    {
      name: "Catastrophe exposure analytics",
      problem: "Exposure to a live weather event was calculated by hand, weeks after the event.",
      built: "Policy and location data are kept current in the lakehouse through Kafka CDC; when a weather-event feed arrives on Kafka, an Airflow DAG runs Spark jobs that intersect event footprints with insured locations.",
      result: "Leadership sees exposure by region and line within hours of an event."
    },
    {
      name: "Broker submission triage",
      problem: "Underwriters read every submission in arrival order, including many they would decline.",
      built: "Submissions are parsed and published to Kafka; a KServe model scores appetite fit and expected profitability, ordering the underwriter queue.",
      result: "Quote turnaround for good-fit business improved by 35%."
    },
    {
      name: "Subrogation recovery prediction",
      problem: "Recoverable claims were rarely identified, so money owed by other parties was left on the table.",
      built: "A model scores closed claims daily for recovery potential and sends high-scoring files to the recovery team.",
      result: "About $9M a year in additional recoveries."
    }
  ],
  solution: [
    "Cresthaven built a shared commercial data platform on AWS. Kafka Connect streams changes from the policy, location and claims systems; external weather-event and broker submission feeds publish to Kafka topics with schemas in Schema Registry.",
    "The S3 lakehouse holds a single, current view of every insured location and policy. Spark on EKS does the heavy geospatial joins, and Karpenter adds large compute nodes only while catastrophe jobs run — then removes them to keep costs down.",
    "The triage and subrogation models follow the same MLOps path: Airflow retraining, MLflow tracking and registry, KServe serving and Argo CD deployment from Git. A new use case starts from the platform team's template repository."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Policy + location systems"]
    S2["Claims system"]
    S3["Weather-event feed"]
    S4["Broker submissions"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S2 --> K1
  S3 & S4 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: locations, policies, claims"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS (Karpenter burst)"]
  SP -.-> L3
  L3 --> EX["Exposure reports per event"]
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Submission triage model"]
    M2["Subrogation model"]
  end
  ML --> M1 & M2
  K2 -- "submissions" --> M1 --> UQ["Underwriter queue"]
  M2 --> RT["Recovery team"]`,
  results: [
    "Catastrophe exposure is known within hours instead of weeks.",
    "Brokers receive quotes faster on business that fits the company's appetite.",
    "Millions in previously missed recoveries are now collected each year.",
    "Compute for catastrophe runs scales up on demand and back down afterwards."
  ],
  owners: [
    ["Application teams", "Policy, location, claims and submission systems"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Location and exposure pipelines"],
    ["Data science", "Triage and subrogation models"],
    ["ML engineering", "Training DAGs, serving, monitoring"],
    ["Platform team", "EKS, Karpenter burst capacity, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "tidewell-health-claims-adjudication",
  name: "Tidewell Health",
  industry: "Insurance",
  region: "AMER",
  title: "Tidewell Health auto-adjudicates claims, flags billing anomalies and closes care gaps",
  summary: "A health insurer's shared platform for claims automation, payment integrity and member outreach.",
  snapshot: {
    "Type": "Health insurer",
    "Members": "3.5 million",
    "Claims": "45 million medical claims per year",
    "Region": "United States (AMER)",
    "Providers": "120,000 in network"
  },
  stats: [
    { value: "82%", label: "of claims auto-adjudicated (was 61%)" },
    { value: "$27M", label: "improper payments avoided per year" },
    { value: "15%", label: "more members completing preventive screenings" }
  ],
  topics: ["Claims Automation", "Payment Integrity", "Member Engagement", "Data Governance", "MLOps"],
  challenge: [
    "Tidewell processes tens of millions of claims each year. Too many fell out of automatic processing and needed a human examiner, delaying payments to providers and raising costs.",
    "At the same time, some providers billed for services that were never delivered or were coded at a higher level than justified, and many members missed preventive screenings that would have prevented expensive treatment later."
  ],
  challengePoints: [
    "Four in ten claims needing manual review",
    "Improper billing found only in after-the-fact audits",
    "Members missing preventive care",
    "Strict privacy and audit requirements on health data"
  ],
  useCases: [
    {
      name: "Claims auto-adjudication",
      problem: "Claims with small inconsistencies were routed to examiners even when the outcome was predictable.",
      built: "Claims are streamed through Kafka; a model on KServe predicts the examiner's decision and lets high-confidence claims pass automatically.",
      result: "Auto-adjudication rose from 61% to 82%, and providers are paid faster."
    },
    {
      name: "Provider billing anomaly detection",
      problem: "Overbilling patterns were caught months later in sample audits.",
      built: "Daily Spark jobs compare each provider's billing patterns with peers; an anomaly model flags outliers for the payment-integrity team before payment.",
      result: "About $27M in improper payments avoided each year."
    },
    {
      name: "Care-gap outreach",
      problem: "Members overdue for screenings were contacted with generic annual letters.",
      built: "A weekly model ranks members by care gap and likely response; the outreach team calls or messages the highest-impact members first.",
      result: "15% more members completed preventive screenings."
    }
  ],
  solution: [
    "Claims, eligibility and provider data are captured into Kafka through Kafka Connect, with strict schemas in Schema Registry. Sensitive fields are tokenised before landing in the S3 lakehouse, and access to each layer is controlled per team.",
    "Spark on EKS builds shared gold tables for claims history, provider profiles and member care status, orchestrated by Airflow. All three models follow the same governed MLOps path: training Jobs, MLflow tracking and registry, approval through the ITSM change process, KServe serving and Argo CD deployment.",
    "Because every model shares the platform, the compliance team reviews one set of controls — access, logging and change approval — instead of three separate systems."
  ],
  diagram: `flowchart TB
  subgraph SRC["Source systems"]
    S1["Claims processing"]
    S2["Eligibility / enrolment"]
    S3["Provider directory"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S2 & S3 --> K1
  K2 -- "tokenised S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse (access-controlled)"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: claims, providers, care status"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  ML -- "approved via ITSM change" --> KS
  subgraph KS["KServe on EKS"]
    M1["Adjudication model"]
    M2["Billing anomaly model"]
    M3["Care-gap model"]
  end
  K2 -- "new claims" --> M1 --> P["Auto-pay / examiner queue"]
  M2 --> PI["Payment integrity team"]
  M3 --> OR["Member outreach"]`,
  results: [
    "More claims are paid automatically and providers receive payment sooner.",
    "Improper payments are stopped before money leaves the company.",
    "More members receive preventive care, lowering long-term costs.",
    "One governed platform simplified privacy and audit reviews."
  ],
  owners: [
    ["Application teams", "Claims processing, eligibility, provider systems"],
    ["Data engineering (ops)", "Kafka, tokenisation, Spark platform"],
    ["Data engineering (apps)", "Claims, provider and care-status pipelines"],
    ["Data science", "Adjudication, anomaly and care-gap models"],
    ["ML engineering", "Serving, approvals, monitoring"],
    ["Platform team", "EKS, access controls, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "novaris-direct-digital-insurer",
  name: "Novaris Direct",
  industry: "Insurance",
  region: "EMEA",
  title: "Novaris Direct prices in real time, cross-sells smarter and keeps more customers at renewal",
  summary: "A digital insurer's quote pricing, next-best-product and renewal retention on one platform.",
  snapshot: {
    "Type": "Digital-first insurer (travel, pet, gadget, home)",
    "Customers": "2.2 million",
    "Quotes": "~150,000 online quotes per day",
    "Region": "Northern Europe (EMEA)",
    "Teams": "Small engineering team of ~45"
  },
  stats: [
    { value: "< 300 ms", label: "price for every online quote" },
    { value: "22%", label: "more customers holding two or more products" },
    { value: "9 pts", label: "higher renewal retention" }
  ],
  topics: ["Real-Time Pricing", "Customer 360", "Cross-Sell", "Retention", "AI Platform Engineering"],
  challenge: [
    "Novaris sells entirely online, so price and experience decide everything. Its pricing tables were updated monthly by hand, which made it either too expensive or unprofitable in fast-moving segments.",
    "Most customers bought only one product and many left at renewal. With a small engineering team, Novaris could not afford a separate system and on-call rota for every new idea."
  ],
  challengePoints: [
    "Static monthly pricing in a real-time market",
    "Most customers holding a single product",
    "High churn at renewal",
    "Small team that could not run many separate systems"
  ],
  useCases: [
    {
      name: "Real-time quote pricing",
      problem: "Prices did not react to demand, risk signals or competitor movements.",
      built: "Every quote request calls a pricing model on KServe that combines the risk model with live demand features published to Kafka.",
      result: "Each quote is priced in under 300 ms, and loss ratio improved while volume grew."
    },
    {
      name: "Next-best product",
      problem: "Cross-sell emails offered the same product to everyone.",
      built: "A Customer 360 table in the lakehouse feeds a recommendation model; the website and app call it to suggest the most relevant second product.",
      result: "22% more customers now hold two or more products."
    },
    {
      name: "Renewal retention",
      problem: "Customers were lost at renewal without any attempt to keep them.",
      built: "A churn model scores policies 45 days before renewal; at-risk customers receive a tailored offer.",
      result: "Renewal retention rose by nine percentage points."
    }
  ],
  solution: [
    "For a small team, the platform's value was standardisation. Quote, policy and web events flow into Kafka, are stored once in the S3 lakehouse and are processed by Spark on EKS into a shared Customer 360 and pricing feature set.",
    "All three models use the same template: a training Job scheduled by Airflow, experiments in MLflow, an InferenceService on KServe and an Argo CD application in Git. The pricing endpoint, which faces customers directly, runs with a minimum of three replicas and autoscaling limits for marketing peaks.",
    "Because everything runs on one EKS platform built with Terraform, the same small team operates all three use cases with one monitoring setup and one on-call rota."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Website + app events"]
    S2["Quote engine"]
    S3["Policy system"]
  end
  subgraph K["Kafka (Confluent)"]
    K2["Topics + Schema Registry"]
  end
  S1 & S2 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: Customer 360, pricing features"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Pricing model (min 3 replicas)"]
    M2["Next-best product"]
    M3["Renewal churn"]
  end
  ML --> M1 & M2 & M3
  S2 -- "quote request" --> M1
  M2 --> W["Website / app offers"]
  M3 --> RN["Renewal offers"]`,
  results: [
    "Prices respond to market conditions within milliseconds instead of monthly.",
    "Customers hold more products, raising lifetime value.",
    "More customers stay at renewal.",
    "A small team runs three customer-facing ML services on one platform."
  ],
  owners: [
    ["Application teams", "Website, app, quote engine"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Customer 360 and pricing features"],
    ["Data science", "Pricing, recommendation and churn models"],
    ["ML engineering", "Serving, latency targets, retraining"],
    ["Platform team", "Shared EKS, autoscaling, Terraform, Argo CD"]
  ]
}

);
