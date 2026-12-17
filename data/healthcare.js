// Healthcare & Life Sciences case studies — each organisation runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "saint-aurelia-health-patient-flow",
  name: "Saint Aurelia Health",
  industry: "Healthcare & Life Sciences",
  region: "AMER",
  title: "Saint Aurelia Health forecasts bed demand, reduces readmissions and flags deteriorating patients earlier",
  summary: "A hospital network's patient flow, readmission and early-warning use cases on one governed platform.",
  snapshot: {
    "Type": "Hospital network",
    "Hospitals": "9 hospitals, 2,800 beds",
    "Admissions": "~180,000 per year",
    "Region": "United States (AMER)",
    "Clinical staff": "11,000"
  },
  stats: [
    { value: "35%", label: "fewer hours patients wait in the emergency department for a bed" },
    { value: "12%", label: "fewer 30-day readmissions" },
    { value: "4 h", label: "earlier warning of patient deterioration on average" }
  ],
  topics: ["Patient Flow", "Readmission Risk", "Clinical Early Warning", "Data Governance", "MLOps"],
  challenge: [
    "Saint Aurelia's emergency departments were full, but beds upstairs often stood empty for hours while discharges were processed. Bed managers planned each day by phone and whiteboard.",
    "Patients with complex conditions were often readmitted within weeks, and nurses relied on periodic manual scoring to spot patients who were getting worse. Clinical data sat in the electronic health record, lab and bedside monitoring systems, each with its own reporting."
  ],
  challengePoints: [
    "Emergency department crowding while beds stood empty",
    "High 30-day readmission rates for complex patients",
    "Deterioration spotted late with periodic manual scoring",
    "Strict privacy and audit requirements for patient data"
  ],
  useCases: [
    {
      name: "Bed demand and discharge forecasting",
      problem: "Bed managers could not see how many beds would free up and how many admissions were coming.",
      built: "Admission, discharge and transfer events stream into Kafka; a forecasting model predicts admissions and likely discharges per ward for the next 24 hours.",
      result: "Emergency department patients wait 35% fewer hours for a bed."
    },
    {
      name: "Readmission risk",
      problem: "Discharge planning treated every patient the same.",
      built: "At discharge, a model scores readmission risk from diagnoses, history and social factors; high-risk patients get follow-up calls and community care referrals.",
      result: "30-day readmissions fell by 12%."
    },
    {
      name: "Early warning of deterioration",
      problem: "Manual scores every few hours missed gradual decline.",
      built: "Vital signs and lab results feed a model that updates a risk score continuously; rising scores alert the rapid-response nurse for clinical review.",
      result: "Deterioration is flagged around four hours earlier on average, and clinicians make the final decision."
    }
  ],
  solution: [
    "Patient events from the electronic health record, lab and monitoring systems are captured into Kafka through Kafka Connect and standard interface feeds. Schema Registry enforces data contracts, and identifiers are tokenised before data lands in the S3 lakehouse.",
    "Access to the lakehouse is controlled by role and every query is logged. Spark on EKS, orchestrated by Airflow, builds de-identified gold tables for training; only the serving path re-attaches identifiers inside the hospital network.",
    "All three models follow the same governed MLOps path: training Jobs, MLflow tracking and registry, clinical review and approval recorded as an ITSM change, KServe serving and Argo CD deployment. Model performance is monitored monthly by a joint clinical and data science group."
  ],
  diagram: `flowchart TB
  subgraph SRC["Clinical systems"]
    S1["EHR: admissions, discharges, transfers"]
    S2["Lab system"]
    S3["Bedside monitoring"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect + interface feeds"] --> K2["Topics + Schema Registry"]
  end
  S1 & S2 & S3 --> K1
  K2 -- "tokenised S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse (role-based access)"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: de-identified training data"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  ML -- "clinical approval (ITSM)" --> KS
  subgraph KS["KServe on EKS"]
    M1["Bed demand forecast"]
    M2["Readmission risk"]
    M3["Early-warning score"]
  end
  M1 --> BM["Bed management board"]
  M2 --> DP["Discharge planning"]
  K2 -- "vitals + labs" --> M3 --> RR["Rapid-response nurse review"]`,
  results: [
    "Patients move from the emergency department to a ward much faster.",
    "Fewer patients return to hospital within a month.",
    "Nurses are alerted to deteriorating patients earlier, with clinicians making the decision.",
    "One governed platform satisfies privacy, audit and clinical review requirements."
  ],
  owners: [
    ["Application teams", "EHR, lab and monitoring integrations"],
    ["Data engineering (ops)", "Kafka, tokenisation, Spark platform"],
    ["Data engineering (apps)", "Patient flow and clinical feature pipelines"],
    ["Data science", "Forecast, readmission and early-warning models"],
    ["ML engineering", "Serving, monitoring, retraining"],
    ["Platform team", "EKS, access controls, audit logging, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "veridian-pharma-trials-quality",
  name: "Veridian Pharma",
  industry: "Healthcare & Life Sciences",
  region: "EMEA",
  title: "Veridian Pharma speeds up clinical trials, protects batch quality and triages safety reports",
  summary: "Trial enrolment, manufacturing quality and pharmacovigilance on one life-sciences data platform.",
  snapshot: {
    "Type": "Pharmaceutical company",
    "Active trials": "60 across 30 countries",
    "Manufacturing sites": "6",
    "Region": "Switzerland & Germany (EMEA)",
    "Safety reports": "~90,000 adverse event reports per year"
  },
  stats: [
    { value: "5 months", label: "faster average trial enrolment" },
    { value: "30%", label: "fewer batch deviations" },
    { value: "60%", label: "of safety reports triaged automatically" }
  ],
  topics: ["Clinical Trials", "Manufacturing Quality", "Pharmacovigilance", "Data Governance", "MLOps"],
  challenge: [
    "Most of Veridian's trials missed their enrolment targets because sites were chosen on reputation rather than evidence. Each month of delay cost millions and pushed back patients' access to new medicines.",
    "In manufacturing, deviations in a batch were discovered at the end of the process. Meanwhile the safety team was overwhelmed by a growing number of adverse event reports, each of which had to be reviewed within strict regulatory timelines."
  ],
  challengePoints: [
    "Clinical trials enrolling too slowly",
    "Batch deviations found only at end of production",
    "Growing volume of safety reports with fixed deadlines",
    "Highly regulated, validated environments"
  ],
  useCases: [
    {
      name: "Trial site selection and enrolment forecasting",
      problem: "Sites were selected from past relationships, and enrolment shortfalls surfaced months later.",
      built: "Site performance, enrolment and protocol data in the lakehouse feed a model that ranks candidate sites and forecasts weekly enrolment.",
      result: "Average enrolment completed five months faster."
    },
    {
      name: "Batch quality early warning",
      problem: "Process drift was only noticed in final quality testing.",
      built: "Sensor readings from production equipment stream into Kafka; a model compares each running batch with golden batches and alerts operators to drift.",
      result: "Batch deviations fell by 30%."
    },
    {
      name: "Safety report triage",
      problem: "Every adverse event report was read in arrival order.",
      built: "A classification model ranks incoming reports by seriousness and completeness so safety physicians review the most urgent cases first.",
      result: "60% of reports are triaged automatically, and all regulatory deadlines are met."
    }
  ],
  solution: [
    "Trial systems, manufacturing historians and the safety database publish data to Kafka through Kafka Connect, with schemas governed in Schema Registry. Each domain lands in its own area of the S3 lakehouse with separate access controls.",
    "Spark on EKS, orchestrated by Airflow, builds curated tables per domain. The MLOps workflow is validated once — training Jobs, MLflow registry with full lineage, KServe serving and Argo CD deployment — and reused by every use case.",
    "Because the pharmaceutical industry requires validated systems, every model version carries documented evidence in MLflow, and every promotion is a controlled change in the ITSM tool with quality-assurance approval."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Clinical trial systems"]
    S2["Manufacturing sensors / historian"]
    S3["Safety database"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S3 --> K1
  S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse (per-domain access)"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: trials, batches, safety cases"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry (lineage)"]
  ML -- "QA-approved change" --> KS
  subgraph KS["KServe on EKS"]
    M1["Site + enrolment model"]
    M2["Batch drift model"]
    M3["Safety triage model"]
  end
  M1 --> CT["Clinical operations"]
  K2 -- "live sensor data" --> M2 --> OP["Production operators"]
  M3 --> PV["Safety physicians"]`,
  results: [
    "Trials enrol patients months faster.",
    "Batch problems are caught while they can still be corrected.",
    "Safety physicians spend their time on the most serious cases first.",
    "A single validated platform serves clinical, manufacturing and safety teams."
  ],
  owners: [
    ["Application teams", "Trial, manufacturing and safety systems"],
    ["Data engineering (ops)", "Kafka, Spark platform, validation evidence"],
    ["Data engineering (apps)", "Per-domain curated pipelines"],
    ["Data science", "Enrolment, drift and triage models"],
    ["ML engineering", "Validated serving and retraining"],
    ["Platform team", "EKS, controlled changes, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "clearpath-diagnostics-lab-network",
  name: "Clearpath Diagnostics",
  industry: "Healthcare & Life Sciences",
  region: "APAC",
  title: "Clearpath Diagnostics plans lab capacity, catches analyser faults and brings patients back for follow-up tests",
  summary: "A diagnostic lab network's capacity, quality control and patient follow-up use cases.",
  snapshot: {
    "Type": "Diagnostic laboratory network",
    "Labs": "14 central labs, 1,100 collection centres",
    "Tests": "~120,000 tests per day",
    "Region": "India (APAC)",
    "Analysers": "600+ connected instruments"
  },
  stats: [
    { value: "22%", label: "faster average report turnaround" },
    { value: "70%", label: "of analyser quality issues caught before results were released" },
    { value: "31%", label: "more patients returning for recommended follow-up tests" }
  ],
  topics: ["Capacity Forecasting", "Quality Control", "Patient Engagement", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Test volumes at Clearpath swing sharply with seasons, outbreaks and health campaigns. Labs were either overloaded, delaying reports, or overstaffed on quiet days.",
    "Analyser problems were found through manual quality checks, sometimes after results had gone to patients. And patients with abnormal results often never returned for the follow-up test their doctor recommended."
  ],
  challengePoints: [
    "Unpredictable test volumes driving delays",
    "Analyser faults found late through manual checks",
    "Patients not returning for follow-up tests",
    "Instrument, lab and customer data in separate systems"
  ],
  useCases: [
    {
      name: "Test volume and capacity forecasting",
      problem: "Staffing and reagent orders were planned from last month's averages.",
      built: "Order events stream into Kafka; a forecasting model predicts volumes per lab and test type for the next two weeks, feeding staff rosters and reagent orders.",
      result: "Average report turnaround improved by 22%."
    },
    {
      name: "Analyser quality control",
      problem: "Drift in instruments was detected only by periodic manual checks.",
      built: "Instrument readings and control results are published to Kafka; an anomaly model watches each analyser and holds results when it detects drift.",
      result: "70% of quality issues are now caught before any result is released."
    },
    {
      name: "Follow-up test reminders",
      problem: "Patients with borderline results were not reminded to retest.",
      built: "A model identifies patients due for a follow-up and their most likely preferred channel; reminders and home-collection offers go out automatically.",
      result: "31% more patients complete recommended follow-up tests."
    }
  ],
  solution: [
    "Laboratory information systems, connected analysers and the customer app all publish to Kafka. Kafka Connect captures order and patient records, and Schema Registry keeps instrument message formats consistent across vendors.",
    "The S3 lakehouse stores test, instrument and customer history, with patient identifiers tokenised. Spark on EKS, scheduled by Airflow, builds features for all three models.",
    "Each model follows the shared MLOps path — training Jobs, MLflow, KServe and Argo CD. The quality-control model runs close to real time with autoscaling, while the forecasting and reminder models run on daily schedules, all on one EKS platform."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Lab information system"]
    S2["Connected analysers"]
    S3["Customer app / call centre"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S3 --> K1
  S2 --> K2
  K2 -- "tokenised S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: volumes, instrument history, patients"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Volume forecast"]
    M2["Analyser anomaly"]
    M3["Follow-up model"]
  end
  ML --> M1 & M2 & M3
  M1 --> RO["Rosters + reagent orders"]
  K2 -- "control results" --> M2 --> QC["Hold results / QC team"]
  M3 --> RM["Reminders + home collection"]`,
  results: [
    "Reports reach patients and doctors faster.",
    "Faulty results are stopped before release.",
    "More patients complete the follow-up care they need.",
    "Instrument, lab and customer data share one platform."
  ],
  owners: [
    ["Application teams", "LIS, instrument interfaces, customer app"],
    ["Data engineering (ops)", "Kafka, tokenisation, Spark platform"],
    ["Data engineering (apps)", "Volume, instrument and patient pipelines"],
    ["Data science", "Forecast, anomaly and follow-up models"],
    ["ML engineering", "Near-real-time serving, retraining"],
    ["Platform team", "EKS, autoscaling, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "northlake-medical-devices-connected",
  name: "Northlake Medical Devices",
  industry: "Healthcare & Life Sciences",
  region: "AMER",
  title: "Northlake Medical Devices predicts device failures, supports patient adherence and plans field service",
  summary: "Connected-device telemetry powering reliability, adherence and service use cases.",
  snapshot: {
    "Type": "Medical device manufacturer",
    "Connected devices": "350,000 home respiratory devices",
    "Telemetry": "Nightly usage and device health data",
    "Region": "United States & Canada (AMER)",
    "Field engineers": "450"
  },
  stats: [
    { value: "45%", label: "of device failures predicted before they happened" },
    { value: "14 pts", label: "higher patient adherence in the first 90 days" },
    { value: "20%", label: "fewer emergency field visits" }
  ],
  topics: ["IoT Telemetry", "Predictive Maintenance", "Patient Adherence", "Field Service", "Data Lakehouse"],
  challenge: [
    "Northlake's home respiratory devices send usage and health data every night, but the data was used only for basic compliance reports. When a device failed, patients went without therapy until a replacement arrived.",
    "Many new patients stopped using their device within weeks because of discomfort or difficulty, and field engineers spent much of their time on urgent, unplanned visits."
  ],
  challengePoints: [
    "Device failures interrupting patient therapy",
    "Patients abandoning therapy in the first weeks",
    "Unplanned, urgent field service visits",
    "Telemetry collected but barely used"
  ],
  useCases: [
    {
      name: "Device failure prediction",
      problem: "Failures were discovered when patients called.",
      built: "Device telemetry flows through Kafka into the lakehouse; a model detects patterns that precede motor, sensor and power failures and triggers a proactive replacement.",
      result: "45% of failures are predicted early, so patients rarely miss therapy."
    },
    {
      name: "Patient adherence support",
      problem: "Care teams did not know which new patients were struggling.",
      built: "A model flags patients whose usage pattern suggests they may give up; care coaches call them with mask-fit and comfort advice.",
      result: "Adherence in the first 90 days rose by 14 percentage points."
    },
    {
      name: "Field service planning",
      problem: "Engineers were dispatched mostly for emergencies.",
      built: "Failure predictions and regional demand forecasts are combined into weekly service plans, turning urgent visits into planned ones.",
      result: "Emergency field visits fell by 20%."
    }
  ],
  solution: [
    "Telemetry uploads from devices are published to Kafka; CRM, service and patient programme systems are captured through Kafka Connect. Schema Registry versions the telemetry format across device firmware generations.",
    "The S3 lakehouse holds years of device history, with patient identifiers tokenised. Spark on EKS processes the nightly telemetry batch under Airflow, with Karpenter scaling nodes up for the overnight window.",
    "The three models share the platform's MLOps path — training Jobs, MLflow registry, KServe serving and Argo CD deployment. Model changes go through the company's quality system as controlled changes, as required for medical device software."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Device telemetry uploads"]
    S2["CRM + patient programmes"]
    S3["Field service system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S2 & S3 --> K1
  S1 --> K2
  K2 -- "tokenised S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: device health, usage, service history"]
  end
  AF["Airflow nightly"] -.-> SP["Spark on EKS (Karpenter)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  ML -- "quality-system change" --> KS
  subgraph KS["KServe on EKS"]
    M1["Failure prediction"]
    M2["Adherence risk"]
    M3["Service demand forecast"]
  end
  M1 --> RP["Proactive replacement"]
  M2 --> CC["Care coaches"]
  M3 --> FS["Field service plans"]`,
  results: [
    "Patients rarely lose therapy because of a device failure.",
    "More new patients stay on therapy.",
    "Field engineers work to plans instead of emergencies.",
    "Device telemetry now drives three business outcomes from one platform."
  ],
  owners: [
    ["Application teams", "Device cloud, CRM, field service"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Telemetry and service pipelines"],
    ["Data science", "Failure, adherence and demand models"],
    ["ML engineering", "Serving and validated retraining"],
    ["Platform team", "EKS, Karpenter, quality-system integration"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "apothia-pharmacy-group",
  name: "Apothia Pharmacy Group",
  industry: "Healthcare & Life Sciences",
  region: "EMEA",
  title: "Apothia Pharmacy Group keeps medicines in stock, helps patients take them and protects the cold chain",
  summary: "A pharmacy chain's stock forecasting, refill reminders and cold-chain monitoring on one platform.",
  snapshot: {
    "Type": "Retail pharmacy chain",
    "Pharmacies": "1,300",
    "Prescriptions": "~70 million per year",
    "Region": "United Kingdom & Ireland (EMEA)",
    "Refrigerated units": "4,000 medicine fridges"
  },
  stats: [
    { value: "33%", label: "fewer prescriptions delayed by stock shortages" },
    { value: "18%", label: "more repeat prescriptions collected on time" },
    { value: "£2.4M", label: "of temperature-sensitive stock saved per year" }
  ],
  topics: ["Demand Forecasting", "Medication Adherence", "Cold-Chain Monitoring", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Patients sometimes waited days for a prescription because the pharmacy had run out of a medicine. Stock was ordered by each pharmacy manually.",
    "Many patients on long-term medicines did not collect repeat prescriptions on time, and vaccines and insulin were occasionally lost when a fridge failed overnight without anyone noticing."
  ],
  challengePoints: [
    "Prescriptions delayed by stock-outs",
    "Patients missing repeat prescriptions",
    "Temperature-sensitive medicines lost to fridge failures",
    "Dispensing, stock and sensor data not connected"
  ],
  useCases: [
    {
      name: "Medicine demand forecasting",
      problem: "Each pharmacy ordered by habit and memory.",
      built: "Dispensing events stream into Kafka; a forecasting model predicts demand per medicine and pharmacy, and the ordering system suggests quantities.",
      result: "Prescriptions delayed by shortages fell by 33%."
    },
    {
      name: "Repeat prescription reminders",
      problem: "Patients ran out of medicines before collecting their next supply.",
      built: "A model predicts when each patient is likely to miss a refill and sends a reminder through their preferred channel.",
      result: "18% more repeat prescriptions are collected on time."
    },
    {
      name: "Cold-chain monitoring",
      problem: "Fridge failures overnight were found only the next morning.",
      built: "Temperature sensors publish readings to Kafka; an anomaly model detects failing fridges early and alerts the on-call team to move stock.",
      result: "About £2.4M of temperature-sensitive stock saved each year."
    }
  ],
  solution: [
    "Dispensing systems, stock systems and fridge sensors all publish to Kafka; patient and prescription records are captured through Kafka Connect with tokenised identifiers. Schema Registry keeps the 1,300 pharmacies' data in one consistent format.",
    "The S3 lakehouse holds dispensing and sensor history. Spark on EKS builds features on schedules managed by Airflow, and the three models follow the platform's MLOps path: training Jobs, MLflow, KServe and Argo CD.",
    "Cold-chain alerts create incidents in the ITSM tool automatically, so every event has an owner, a response time and a record — exactly the evidence regulators ask for."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Dispensing system"]
    S2["Stock system"]
    S3["Fridge temperature sensors"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S1 & S2 --> K1
  S3 --> K2
  K2 -- "tokenised S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: demand, refill history, sensor history"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Demand forecast"]
    M2["Refill risk"]
    M3["Fridge anomaly"]
  end
  ML --> M1 & M2 & M3
  M1 --> ORD["Pharmacy ordering"]
  M2 --> REM["Patient reminders"]
  K2 -- "temperature readings" --> M3 --> INC["ITSM incident + on-call"]`,
  results: [
    "Patients get their medicines without waiting.",
    "More patients take long-term medicines as prescribed.",
    "Temperature-sensitive stock is protected around the clock.",
    "Every cold-chain event has a documented response."
  ],
  owners: [
    ["Application teams", "Dispensing, stock and sensor systems"],
    ["Data engineering (ops)", "Kafka, tokenisation, Spark platform"],
    ["Data engineering (apps)", "Demand, refill and sensor pipelines"],
    ["Data science", "Forecast, refill and anomaly models"],
    ["ML engineering", "Serving and alerting integration"],
    ["Platform team", "EKS, ITSM integration, Terraform, Argo CD"]
  ]
}

);
