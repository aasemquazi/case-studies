// Telecommunications case studies — each company runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "vantor-mobile-network-and-churn",
  name: "Vantor Mobile",
  industry: "Telecommunications",
  region: "APAC",
  title: "Vantor Mobile predicts network faults, reduces churn and sells data top-ups in real time",
  summary: "Network, customer and usage data on one streaming platform powering three ML use cases.",
  snapshot: {
    "Type": "Mobile network operator",
    "Subscribers": "40 million (85% prepaid)",
    "Network": "28,000 cell sites, 4G and 5G",
    "Region": "Southeast Asia (APAC)",
    "Data volume": "~9 billion network events per day"
  },
  stats: [
    { value: "30%", label: "fewer customer-impacting site outages" },
    { value: "1.6 pts", label: "lower monthly churn among prepaid users" },
    { value: "4×", label: "higher take-up of real-time data offers" }
  ],
  topics: ["Network Analytics", "Predictive Maintenance", "Churn Prediction", "Real-Time Offers", "Data Lakehouse"],
  challenge: [
    "Vantor's network operations team learned about failing cell sites when customers complained on social media. Network counters and alarms were stored in vendor tools for only a few days, so nobody could see the patterns that came before an outage.",
    "On the commercial side, prepaid customers switched SIMs at the first sign of poor service or a better offer. Marketing sent the same bulk SMS offers to everyone, days after the moment that mattered."
  ],
  challengePoints: [
    "Network data locked in vendor tools with short retention",
    "Outages discovered through customer complaints",
    "High prepaid churn with no early warning",
    "Offers sent in bulk, long after the customer needed them"
  ],
  useCases: [
    {
      name: "Predictive cell-site maintenance",
      problem: "Power, cooling and radio faults escalated into outages before field teams arrived.",
      built: "Alarms and performance counters from every site stream into Kafka; Spark on EKS builds hourly health features, and a KServe model predicts sites likely to fail in the next 48 hours.",
      result: "Customer-impacting outages fell by 30% as teams fixed sites before they went down."
    },
    {
      name: "Prepaid churn prediction",
      problem: "Customers who were about to leave looked no different in the CRM.",
      built: "A daily Airflow pipeline joins usage, recharge, network quality and complaint data; a churn model scores every subscriber and triggers retention offers.",
      result: "Monthly prepaid churn dropped by 1.6 percentage points."
    },
    {
      name: "Real-time data top-up offers",
      problem: "Customers running out of data received an offer only the next day — if at all.",
      built: "Balance and usage events on Kafka trigger a call to an offer model on KServe that picks the right bundle and price within seconds.",
      result: "Offer take-up is four times higher than with bulk SMS campaigns."
    }
  ],
  solution: [
    "The foundation is a single Kafka backbone. Network alarms and counters, charging and recharge events, CRM changes (through Kafka Connect CDC) and app events all publish to Kafka topics with schemas in Schema Registry. Network and commercial teams now read the same data.",
    "Everything lands in the S3 lakehouse with long retention, so data scientists can finally see months of history before each outage or churn event. Spark jobs on EKS — orchestrated by Airflow and scaled by Karpenter — turn billions of raw events into compact gold tables per site and per subscriber.",
    "Each use case is a separate training pipeline, MLflow experiment and KServe InferenceService, deployed by Argo CD from Git. The platform team runs one EKS platform for all of them, so adding the third use case took weeks, not months."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Network alarms + counters"]
    S2["Charging / recharge"]
    S3["CRM"]
    S4["Self-care app"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 --> K1
  S1 & S2 & S4 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze (raw events)"] --> L2["Silver"] --> L3["Gold: per-site health, per-subscriber features"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS (Karpenter)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Site failure model"]
    M2["Churn model"]
    M3["Offer model"]
  end
  ML --> M1 & M2 & M3
  M1 --> NOC["Network ops + field teams"]
  M2 --> RET["Retention campaigns"]
  K2 -- "low-balance events" --> M3 --> SMS["In-app / SMS offer"]`,
  results: [
    "Network faults are fixed before customers notice them.",
    "Fewer prepaid customers leave, protecting recurring revenue.",
    "Offers reach customers at the moment they need data.",
    "Network and marketing teams share one platform and one source of truth."
  ],
  owners: [
    ["Application teams", "OSS/network tools, charging system, CRM, app"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform at telecom scale"],
    ["Data engineering (apps)", "Site health and subscriber feature pipelines"],
    ["Data science", "Failure, churn and offer models"],
    ["ML engineering", "Real-time offer serving, retraining DAGs"],
    ["Platform team", "EKS, Karpenter, Terraform, Argo CD, monitoring"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "lumeria-broadband-proactive-care",
  name: "Lumeria Broadband",
  industry: "Telecommunications",
  region: "EMEA",
  title: "Lumeria Broadband fixes home internet problems before customers call",
  summary: "Router telemetry, field service and contact centre use cases on one data platform.",
  snapshot: {
    "Type": "Fixed broadband and TV provider",
    "Households": "6 million",
    "Devices": "6.5 million home routers reporting telemetry",
    "Region": "Western Europe (EMEA)",
    "Field force": "3,000 technicians"
  },
  stats: [
    { value: "25%", label: "fewer inbound fault calls" },
    { value: "19%", label: "fewer repeat technician visits" },
    { value: "11%", label: "shorter average call handling time" }
  ],
  topics: ["Proactive Care", "IoT Telemetry", "Field Service Optimisation", "Customer 360", "MLOps"],
  challenge: [
    "Most of Lumeria's support calls were about slow or unstable home Wi-Fi. Every router sent telemetry, but it was sampled, delayed and stored in a separate system that the contact centre could not see.",
    "When a technician was sent, one visit in five had to be repeated because the wrong part or the wrong skill was dispatched. Call centre agents started every conversation from zero."
  ],
  challengePoints: [
    "Router telemetry unused for customer care",
    "Many faults reported by customers, not detected",
    "Repeat technician visits driving cost",
    "Agents with no view of the customer's recent issues"
  ],
  useCases: [
    {
      name: "Proactive fault detection",
      problem: "Line and Wi-Fi problems were only found after the customer called.",
      built: "Router telemetry streams into Kafka; Spark on EKS computes line-quality trends, and a KServe model flags households with a developing fault so the network team can fix it remotely.",
      result: "Inbound fault calls fell by 25%."
    },
    {
      name: "Right-first-time dispatch",
      problem: "Technicians arrived without the right part or skill.",
      built: "A model predicts the most likely root cause and required skill for each job from telemetry and ticket history, and the scheduling system uses it when assigning work.",
      result: "Repeat visits dropped by 19%."
    },
    {
      name: "Agent next-best action",
      problem: "Agents asked customers to repeat information the company already had.",
      built: "The agent desktop calls a next-best-action model with the customer's recent telemetry, tickets and products to suggest the fix or offer.",
      result: "Average handling time fell by 11%, and first-contact resolution improved."
    }
  ],
  solution: [
    "Router telemetry is published to Kafka at full resolution, alongside ticketing and CRM changes captured with Kafka Connect. Schema Registry versions the telemetry format, so new router firmware cannot silently break downstream jobs.",
    "Spark on EKS processes telemetry and tickets into gold tables per household. Airflow runs the pipelines and the retraining DAGs; MLflow holds experiments and the registry; KServe serves the three models.",
    "Telemetry volume peaks in the evening. Karpenter adds Spark nodes for the heavy jobs and removes them afterwards, and the platform team tracks cost per use case so the business can see what each model costs to run."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Home router telemetry"]
    S2["Ticketing system"]
    S3["CRM / products"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: per-household line + ticket history"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Fault prediction"]
    M2["Dispatch root-cause"]
    M3["Next-best action"]
  end
  ML --> M1 & M2 & M3
  M1 --> NW["Remote fix by network team"]
  M2 --> SCH["Technician scheduling"]
  M3 --> AG["Agent desktop"]`,
  results: [
    "Many faults are resolved remotely before the customer notices.",
    "Technicians arrive with the right part and skill more often.",
    "Agents start every call with the full picture.",
    "Compute cost per use case is visible and controlled."
  ],
  owners: [
    ["Application teams", "Router firmware, ticketing, CRM, agent desktop"],
    ["Data engineering (ops)", "Kafka, Schema Registry, Spark platform"],
    ["Data engineering (apps)", "Household telemetry and ticket pipelines"],
    ["Data science", "Fault, dispatch and next-best-action models"],
    ["ML engineering", "Serving and retraining pipelines"],
    ["Platform team", "EKS, Karpenter cost controls, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "skyreach-telecom-fraud-assurance",
  name: "Skyreach Telecom",
  industry: "Telecommunications",
  region: "AMER",
  title: "Skyreach Telecom stops SIM-swap fraud, plugs revenue leaks and plans capacity with one platform",
  summary: "Fraud, revenue assurance and capacity forecasting share one streaming lakehouse.",
  snapshot: {
    "Type": "Mobile and enterprise connectivity provider",
    "Subscribers": "18 million",
    "Enterprise customers": "45,000 businesses",
    "Region": "Latin America (AMER)",
    "Roaming partners": "400+"
  },
  stats: [
    { value: "92%", label: "of SIM-swap fraud attempts blocked" },
    { value: "$14M", label: "revenue leakage recovered per year" },
    { value: "20%", label: "lower network capex through better forecasts" }
  ],
  topics: ["Fraud Detection", "Revenue Assurance", "Capacity Forecasting", "Real-Time Analytics", "Data Lakehouse"],
  challenge: [
    "Criminals were taking over customers' phone numbers through SIM swaps, then using them to reset banking passwords. Banks and customers blamed the operator.",
    "At the same time, usage records and bills did not always match — especially for roaming and enterprise plans — and network upgrades were planned from spreadsheets based on last year's growth."
  ],
  challengePoints: [
    "SIM-swap fraud damaging customer trust",
    "Revenue lost between usage records and billing",
    "Capacity planned from static spreadsheets",
    "Fraud, finance and network teams using separate data"
  ],
  useCases: [
    {
      name: "SIM-swap fraud prevention",
      problem: "Fraudsters used stolen personal details to move a number to a new SIM in minutes.",
      built: "SIM change requests are published to Kafka and scored by a KServe model using device, location and account-behaviour features; risky requests require extra verification.",
      result: "92% of SIM-swap fraud attempts are now blocked before completion."
    },
    {
      name: "Revenue assurance",
      problem: "Usage that was never billed went unnoticed for months.",
      built: "Spark jobs on EKS reconcile usage records against billed amounts daily; an anomaly model highlights mismatches by plan, partner and region.",
      result: "About $14M a year in leakage identified and recovered."
    },
    {
      name: "Capacity forecasting",
      problem: "Some areas were over-built while others were congested.",
      built: "A forecasting model trained on traffic history per cell predicts demand six to twelve months ahead to guide upgrades.",
      result: "Network capital spending dropped by around 20% for the same service quality."
    }
  ],
  solution: [
    "Skyreach replaced point-to-point feeds with a Kafka backbone. Usage records, SIM and account changes (through Kafka Connect CDC) and network traffic counters flow into Kafka with schemas in Schema Registry.",
    "The S3 lakehouse holds every record once. Spark on EKS performs large reconciliation and aggregation jobs under Airflow, and each model follows the shared MLOps path: training Job, MLflow registry, KServe serving, Argo CD deployment.",
    "Because the fraud model affects customers directly, it runs with multiple replicas and autoscaling, and every promotion goes through the ITSM change process with sign-off from the fraud team."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["SIM / account changes"]
    S2["Usage records (CDRs)"]
    S3["Billing"]
    S4["Network traffic counters"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S3 --> K1
  S2 & S4 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: accounts, reconciled usage, traffic"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["SIM-swap risk"]
    M2["Leakage anomaly"]
    M3["Capacity forecast"]
  end
  ML --> M1 & M2 & M3
  K2 -- "SIM change requests" --> M1 --> V["Step-up verification"]
  M2 --> FIN["Revenue assurance team"]
  M3 --> PLAN["Network planning"]`,
  results: [
    "Customers' phone numbers — and their bank accounts — are far better protected.",
    "Millions in unbilled usage are recovered each year.",
    "Network investment goes where demand will actually grow.",
    "Fraud, finance and network teams work from the same data."
  ],
  owners: [
    ["Application teams", "Provisioning, billing, mediation, network systems"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Reconciliation and traffic pipelines"],
    ["Data science", "Fraud, anomaly and forecasting models"],
    ["ML engineering", "Low-latency fraud serving, retraining"],
    ["Platform team", "EKS, HA configuration, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "orbelle-communications-5g-energy",
  name: "Orbelle Communications",
  industry: "Telecommunications",
  region: "EMEA",
  title: "Orbelle Communications saves network energy and measures customer experience across 5G",
  summary: "Traffic-aware energy saving, experience scoring and churn on one 5G data platform.",
  snapshot: {
    "Type": "Converged operator (mobile, home, enterprise)",
    "Customers": "12 million",
    "Network": "15,000 sites, 5G rollout in progress",
    "Region": "Middle East (EMEA)",
    "Energy bill": "Largest operating cost after staff"
  },
  stats: [
    { value: "14%", label: "lower radio network energy use" },
    { value: "1 score", label: "experience index per customer, updated hourly" },
    { value: "21%", label: "fewer high-value customers lost" }
  ],
  topics: ["Energy Optimisation", "Customer Experience", "Churn Prediction", "5G Analytics", "AI Platform Engineering"],
  challenge: [
    "5G equipment consumes significant power even at 3 a.m. when traffic is near zero. Orbelle's energy costs were rising fast with the rollout, but engineers were afraid to switch capacity off without knowing when demand would return.",
    "The company also measured network quality per cell, not per customer, so it could not tell which valuable customers were having a bad experience — until they left."
  ],
  challengePoints: [
    "Rising energy costs from 5G rollout",
    "No safe way to switch off unused capacity",
    "Quality measured per cell, not per customer",
    "High-value customers leaving without warning"
  ],
  useCases: [
    {
      name: "Traffic-aware energy saving",
      problem: "Radio capacity stayed fully powered during quiet hours.",
      built: "A traffic forecasting model predicts each cell's demand for the next hours; an automation service uses it to put spare capacity to sleep and wake it before demand returns.",
      result: "Radio network energy use fell by 14% with no measurable impact on service."
    },
    {
      name: "Customer experience score",
      problem: "No one knew which individual customers were suffering poor service.",
      built: "Spark jobs on EKS combine network session data with device and location data to calculate an hourly experience score for every customer.",
      result: "Care and network teams now see experience per customer, not just per cell."
    },
    {
      name: "High-value churn prevention",
      problem: "Valuable customers left after repeated poor experiences that nobody acted on.",
      built: "A churn model uses the experience score, billing and complaints; at-risk high-value customers get a proactive call and a network investigation.",
      result: "Losses among high-value customers fell by 21%."
    }
  ],
  solution: [
    "Orbelle built a network-and-customer data platform on AWS. Network session records and cell counters stream into Kafka, while CRM and billing changes arrive through Kafka Connect. Schema Registry keeps the very large network schemas versioned.",
    "The S3 lakehouse stores raw and aggregated data; Spark on EKS, scheduled by Airflow, produces per-cell traffic history and per-customer experience tables. Karpenter scales Spark capacity with the hourly processing cycle.",
    "All three models use the same MLOps path — training Jobs, MLflow registry, KServe serving and Argo CD deployment. The energy-saving automation only acts on cells after the model's forecast is checked against safety thresholds agreed with network operations."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Network session records"]
    S2["Cell counters"]
    S3["CRM + billing"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: per-cell traffic, per-customer experience"]
  end
  AF["Airflow hourly"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Traffic forecast"]
    M2["Churn model"]
  end
  ML --> M1 & M2
  M1 --> EN["Energy-saving automation (with safety checks)"]
  L3 --> EXP["Experience dashboards"]
  M2 --> CARE["Proactive care calls"]`,
  results: [
    "Energy costs fell substantially without hurting service.",
    "Every customer's experience is visible to care and network teams.",
    "Fewer high-value customers leave.",
    "One platform supports both network engineering and commercial teams."
  ],
  owners: [
    ["Application teams", "Network OSS, CRM, billing"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Traffic and experience pipelines"],
    ["Data science", "Forecast and churn models"],
    ["ML engineering", "Serving, safety thresholds, retraining"],
    ["Platform team", "EKS, Karpenter, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "pulse-mobile-digital-mvno",
  name: "Pulse Mobile",
  industry: "Telecommunications",
  region: "EMEA",
  title: "Pulse Mobile onboards customers safely, personalises plans and routes support in its app",
  summary: "A digital mobile brand's onboarding fraud, plan recommendation and support routing on one platform.",
  snapshot: {
    "Type": "Digital mobile brand (MVNO)",
    "Customers": "1.8 million",
    "Channels": "App only — no shops",
    "Region": "Central Europe (EMEA)",
    "Team": "~60 engineers in total"
  },
  stats: [
    { value: "70%", label: "less fraud from fake sign-ups" },
    { value: "16%", label: "higher plan upgrade rate" },
    { value: "35%", label: "of support chats resolved without an agent" }
  ],
  topics: ["Onboarding Fraud", "Personalisation", "Support Automation", "Customer 360", "AI Platform Engineering"],
  challenge: [
    "Pulse signs up every customer in its app in a few minutes. That speed attracted fraudsters who used stolen identities to order free SIMs and run up charges.",
    "Customers were often on the wrong plan, and the small support team struggled to answer every chat quickly. With only around sixty engineers, Pulse needed one platform it could run without a large operations team."
  ],
  challengePoints: [
    "Fake sign-ups exploiting instant onboarding",
    "Customers on plans that did not fit their usage",
    "Support chat queues growing with the customer base",
    "Small team needing one simple platform"
  ],
  useCases: [
    {
      name: "Onboarding fraud scoring",
      problem: "Stolen identities passed basic checks during app sign-up.",
      built: "Every sign-up event goes to Kafka and is scored by a KServe model using device, identity-check and behaviour signals; risky sign-ups get extra verification.",
      result: "Fraud from fake sign-ups fell by 70% while genuine sign-up time stayed the same."
    },
    {
      name: "Plan recommendations",
      problem: "Customers overpaid or ran out of data because their plan did not match their usage.",
      built: "A Customer 360 table built by Spark feeds a recommendation model; the app shows a suggested plan when it would clearly benefit the customer.",
      result: "Plan upgrades rose by 16% and bill-shock complaints fell."
    },
    {
      name: "Support chat routing",
      problem: "Simple questions and complex problems waited in the same queue.",
      built: "A classification model reads the chat topic and account context, answers simple cases with guided flows and routes the rest to the right specialist.",
      result: "35% of chats are now resolved without an agent."
    }
  ],
  solution: [
    "App, billing and identity-check events flow into Kafka with schemas in Schema Registry; account changes come in through Kafka Connect. Data is stored once in the S3 lakehouse and shaped by Spark on EKS into a shared Customer 360.",
    "All three models share one template: Airflow retraining, MLflow tracking and registry, KServe serving and an Argo CD application in Git. The platform is built with Terraform, so the team can recreate a full test environment in under an hour.",
    "With one EKS platform, one monitoring stack and one deployment process, a small engineering team runs three customer-facing ML services without a separate operations group for each."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Mobile app events"]
    S2["Identity-check service"]
    S3["Billing / accounts"]
    S4["Support chat"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 --> K1
  S1 & S2 & S4 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: Customer 360"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Sign-up fraud"]
    M2["Plan recommender"]
    M3["Chat router"]
  end
  ML --> M1 & M2 & M3
  K2 -- "sign-ups" --> M1 --> VER["Extra verification"]
  M2 --> APP["In-app suggestions"]
  K2 -- "chats" --> M3 --> SUP["Guided flow / specialist"]`,
  results: [
    "Fraudulent sign-ups are stopped without slowing genuine customers.",
    "More customers are on a plan that fits them.",
    "Support scales with the customer base without a matching rise in headcount.",
    "A small team runs three ML services on one platform."
  ],
  owners: [
    ["Application teams", "Mobile app, billing, support tooling"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Customer 360 pipelines"],
    ["Data science", "Fraud, recommendation and routing models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, Terraform environments, Argo CD"]
  ]
}

);
