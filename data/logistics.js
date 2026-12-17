// Logistics & Transportation case studies — each company runs several use cases on one shared platform.
window.CASES.push(

/* ------------------------------------------------------------------ */
{
  id: "trailmark-freight-fleet-platform",
  name: "Trailmark Freight",
  industry: "Logistics & Transportation",
  region: "AMER",
  title: "Trailmark Freight predicts arrival times, keeps trucks on the road and coaches safer driving",
  summary: "A trucking company's ETA, fleet maintenance and driver safety use cases on one telematics platform.",
  snapshot: {
    "Type": "Truckload and less-than-truckload carrier",
    "Fleet": "7,500 tractors, 22,000 trailers",
    "Drivers": "8,000",
    "Region": "United States (AMER)",
    "Shipments": "~15,000 per day"
  },
  stats: [
    { value: "±25 min", label: "ETA accuracy (was ±3 hours)" },
    { value: "33%", label: "fewer roadside breakdowns" },
    { value: "22%", label: "fewer preventable accidents" }
  ],
  topics: ["ETA Prediction", "Fleet Predictive Maintenance", "Driver Safety", "IoT Telemetry", "Real-Time Analytics"],
  challenge: [
    "Trailmark's customers wanted to know exactly when their freight would arrive, but dispatchers gave estimates based on distance and experience. Warehouses booked dock staff for trucks that arrived hours late.",
    "Roadside breakdowns were expensive and dangerous, and the safety team reviewed only a small sample of risky driving events. Every truck sent telematics data, but it was used for location tracking only."
  ],
  challengePoints: [
    "Unreliable delivery time estimates",
    "Costly and dangerous roadside breakdowns",
    "Risky driving reviewed only by sampling",
    "Telematics data used only for location"
  ],
  useCases: [
    {
      name: "Shipment ETA prediction",
      problem: "Arrival estimates ignored traffic, weather, hours-of-service rules and dock times.",
      built: "GPS pings, traffic and weather feeds stream into Kafka; a KServe model updates every shipment's ETA continuously and pushes changes to customers.",
      result: "ETA accuracy improved from about three hours to about 25 minutes."
    },
    {
      name: "Fleet predictive maintenance",
      problem: "Trucks were serviced on fixed mileage regardless of condition.",
      built: "Engine fault codes and sensor data feed a failure model that schedules repairs at the next terminal stop.",
      result: "Roadside breakdowns fell by 33%."
    },
    {
      name: "Driver safety scoring",
      problem: "Harsh braking and speeding events were reviewed by sampling.",
      built: "Spark on EKS builds daily driver behaviour features, and a risk model ranks drivers for coaching by the safety team.",
      result: "Preventable accidents fell by 22%."
    }
  ],
  solution: [
    "Truck telematics, traffic and weather feeds publish to Kafka, while the transport management and maintenance systems are captured with Kafka Connect. Schema Registry versions the telematics format across device vendors.",
    "The S3 lakehouse stores years of trips, faults and driving events. Spark on EKS builds features under Airflow, and Karpenter scales compute for daily batch jobs.",
    "Each use case follows the shared MLOps path — training Jobs, MLflow registry, KServe serving and Argo CD deployment. The ETA endpoint runs continuously with autoscaling, while maintenance and safety models run on schedules."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Truck telematics"]
    S2["Traffic + weather feeds"]
    S3["Transport management system"]
    S4["Maintenance system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 & S4 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: trips, faults, driver behaviour"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["ETA model (autoscaling)"]
    M2["Failure model"]
    M3["Driver risk model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "GPS pings" --> M1 --> CU["Customer portal + dispatch"]
  M2 --> SH["Terminal repair shops"]
  M3 --> SF["Safety coaching"]`,
  results: [
    "Customers plan their docks around accurate arrival times.",
    "Trucks break down on the road far less often.",
    "Drivers receive targeted coaching, and accidents fell.",
    "Telematics data now drives operations, maintenance and safety."
  ],
  owners: [
    ["Application teams", "Telematics, TMS, maintenance systems"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Trip, fault and behaviour pipelines"],
    ["Data science", "ETA, failure and risk models"],
    ["ML engineering", "Real-time ETA serving, retraining"],
    ["Platform team", "EKS, autoscaling, Terraform, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "portavia-terminals-port-operations",
  name: "Portavia Terminals",
  industry: "Logistics & Transportation",
  region: "EMEA",
  title: "Portavia Terminals plans berths better, keeps cranes running and shortens truck queues",
  summary: "A container terminal's vessel arrival, crane maintenance and gate use cases on one platform.",
  snapshot: {
    "Type": "Container terminal operator",
    "Terminals": "3 deep-sea terminals",
    "Volume": "~7 million containers (TEU) per year",
    "Region": "Mediterranean (EMEA)",
    "Equipment": "60 ship-to-shore cranes, 300 yard machines"
  },
  stats: [
    { value: "18%", label: "less berth idle time" },
    { value: "29%", label: "fewer crane breakdowns" },
    { value: "35%", label: "shorter average truck turnaround" }
  ],
  topics: ["Vessel Arrival Prediction", "Crane Predictive Maintenance", "Gate Optimisation", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Ships often arrived earlier or later than their published schedule, leaving berths and crane crews either idle or overloaded. Planners rebuilt the berth plan by hand several times a day.",
    "Crane breakdowns stopped ship operations at great cost, and trucks collecting containers queued for hours at the gate, frustrating hauliers and congesting nearby roads."
  ],
  challengePoints: [
    "Unreliable vessel arrival times",
    "Crane breakdowns halting ship operations",
    "Long truck queues at terminal gates",
    "Vessel, equipment and gate data in separate systems"
  ],
  useCases: [
    {
      name: "Vessel arrival prediction",
      problem: "Berth plans relied on schedules that ships rarely kept.",
      built: "Ship position feeds stream into Kafka; a model predicts the actual arrival time of each vessel using position, speed, weather and port congestion.",
      result: "Berth idle time fell by 18%."
    },
    {
      name: "Crane predictive maintenance",
      problem: "Crane faults were repaired after they stopped operations.",
      built: "Crane drive, hoist and spreader sensor data feed a failure model; maintenance is planned between vessel calls.",
      result: "Crane breakdowns fell by 29%."
    },
    {
      name: "Truck appointment and gate forecasting",
      problem: "Truck arrivals bunched at the same hours.",
      built: "A model forecasts gate demand per hour and recommends appointment slots and lane staffing to the gate team.",
      result: "Average truck turnaround dropped by 35%."
    }
  ],
  solution: [
    "Vessel positions, crane sensors and gate events stream into Kafka, while the terminal operating system and maintenance databases are captured with Kafka Connect. Schema Registry keeps formats consistent across the three terminals.",
    "The S3 lakehouse holds vessel, equipment and gate history. Spark on EKS builds features on Airflow schedules, and the three models share the MLOps path: training Jobs, MLflow, KServe and Argo CD.",
    "The platform is built with Terraform as one module per terminal, so a new terminal can join with the same data contracts, pipelines and models."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Vessel position feeds"]
    S2["Crane sensors"]
    S3["Gate cameras + events"]
    S4["Terminal operating system"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S4 --> K1
  S1 & S2 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: vessels, equipment health, gate flows"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Arrival prediction"]
    M2["Crane failure model"]
    M3["Gate demand forecast"]
  end
  ML --> M1 & M2 & M3
  K2 -- "positions" --> M1 --> BP["Berth planning"]
  M2 --> MT["Maintenance planning"]
  M3 --> GT["Appointments + gate staffing"]`,
  results: [
    "Berths and crews are planned around when ships actually arrive.",
    "Crane outages during ship operations are much rarer.",
    "Trucks spend far less time queuing at the gate.",
    "New terminals can join the platform from the same Terraform module."
  ],
  owners: [
    ["Application teams", "Terminal operating system, equipment and gate systems"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Vessel, equipment and gate pipelines"],
    ["Data science", "Arrival, failure and demand models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, Terraform terminal modules, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "skylane-airways-operations",
  name: "Skylane Airways",
  industry: "Logistics & Transportation",
  region: "APAC",
  title: "Skylane Airways predicts delays, prevents technical faults and sets smarter overbooking",
  summary: "An airline's delay, maintenance and no-show use cases on one operations data platform.",
  snapshot: {
    "Type": "Full-service and regional airline",
    "Fleet": "140 aircraft",
    "Flights": "~900 per day",
    "Region": "Southeast Asia (APAC)",
    "Passengers": "28 million per year"
  },
  stats: [
    { value: "11%", label: "fewer delay minutes passed on to later flights" },
    { value: "24%", label: "fewer technical delays" },
    { value: "$19M", label: "extra revenue from better overbooking per year" }
  ],
  topics: ["Delay Prediction", "Aircraft Predictive Maintenance", "No-Show Forecasting", "Real-Time Analytics", "AI Platform Engineering"],
  challenge: [
    "A late inbound flight at Skylane often caused a chain of delays across the network. The operations centre reacted to delays rather than anticipating them.",
    "Technical faults grounded aircraft at short notice, and overbooking was set with simple rules — sometimes leaving seats empty, sometimes denying boarding to passengers."
  ],
  challengePoints: [
    "Delays spreading across the network",
    "Aircraft grounded by unexpected technical faults",
    "Overbooking set with simple rules",
    "Operations, engineering and commercial data in silos"
  ],
  useCases: [
    {
      name: "Delay prediction",
      problem: "Controllers learned about knock-on delays too late to act.",
      built: "Flight movements, weather and turnaround events stream into Kafka; a model predicts which upcoming flights will be delayed so controllers can swap aircraft or crews early.",
      result: "Delay minutes passed on to later flights fell by 11%."
    },
    {
      name: "Aircraft component maintenance",
      problem: "Components failed between scheduled checks.",
      built: "Aircraft health messages and maintenance records feed a model that predicts component failures; replacements are planned during overnight checks.",
      result: "Technical delays fell by 24%."
    },
    {
      name: "No-show forecasting for overbooking",
      problem: "Overbooking levels were the same for every flight.",
      built: "A model predicts no-shows per flight from booking, route and passenger mix; revenue management sets overbooking within strict limits.",
      result: "About $19M a year in extra revenue, with fewer denied boardings."
    }
  ],
  solution: [
    "Flight operations, aircraft health and booking events flow into Kafka; maintenance and reservation systems are captured through Kafka Connect. Schema Registry governs the many operational message types.",
    "The S3 lakehouse brings operations, engineering and commercial data together for the first time. Spark on EKS builds features on Airflow schedules, and models are trained as Kubernetes Jobs and tracked in MLflow.",
    "The delay model must stay available during disruption, so its KServe endpoint runs with several replicas and autoscaling. Every model change passes through Argo CD from Git and is recorded as a change in the ITSM tool."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Flight movements + weather"]
    S2["Aircraft health messages"]
    S3["Maintenance system"]
    S4["Reservations"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 & S4 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: flights, components, bookings"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Delay model (HA)"]
    M2["Component failure model"]
    M3["No-show model"]
  end
  ML --> M1 & M2 & M3
  K2 -- "live movements" --> M1 --> OC["Operations control centre"]
  M2 --> EN["Engineering planning"]
  M3 --> RM["Revenue management"]`,
  results: [
    "Controllers act on delays before they spread.",
    "Fewer aircraft are grounded by surprise faults.",
    "Overbooking earns more while treating passengers better.",
    "Operations, engineering and commercial teams share one platform."
  ],
  owners: [
    ["Application teams", "Flight ops, engineering and reservation systems"],
    ["Data engineering (ops)", "Kafka, connectors, Spark platform"],
    ["Data engineering (apps)", "Flight, component and booking pipelines"],
    ["Data science", "Delay, failure and no-show models"],
    ["ML engineering", "High-availability serving, retraining"],
    ["Platform team", "EKS, HA configuration, Argo CD, ITSM"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "parcelo-express-last-mile",
  name: "Parcelo Express",
  industry: "Logistics & Transportation",
  region: "EMEA",
  title: "Parcelo Express forecasts parcel volumes, avoids failed deliveries and plans routes with real stop times",
  summary: "A parcel carrier's volume, delivery success and route planning use cases on one platform.",
  snapshot: {
    "Type": "Parcel and express delivery company",
    "Parcels": "~2 million per day",
    "Depots": "210",
    "Region": "Germany, Benelux & France (EMEA)",
    "Couriers": "18,000"
  },
  stats: [
    { value: "6%", label: "forecast error for next-day depot volumes" },
    { value: "27%", label: "fewer failed first delivery attempts" },
    { value: "9%", label: "more stops per courier per day" }
  ],
  topics: ["Volume Forecasting", "Delivery Success Prediction", "Route Planning", "Real-Time Analytics", "Data Lakehouse"],
  challenge: [
    "Parcel volumes at each depot changed sharply with online sales events, and depot managers planned staff and vans a day ahead with little information.",
    "Around one in eight first delivery attempts failed because nobody was home, and route plans used average stop times that did not match reality — a flat in a city centre takes far longer than a house with a driveway."
  ],
  challengePoints: [
    "Depot staffing planned without reliable forecasts",
    "Many failed first delivery attempts",
    "Route plans built on unrealistic stop times",
    "Scan, route and customer data in separate systems"
  ],
  useCases: [
    {
      name: "Depot volume forecasting",
      problem: "Next-day volumes were guessed from the same day last week.",
      built: "Shipper pre-advice and scan events flow into Kafka; a forecasting model predicts next-day volumes per depot and van route.",
      result: "Forecast error fell to about 6%, so staff and vans match demand."
    },
    {
      name: "Delivery success prediction",
      problem: "Couriers went to addresses where nobody was home.",
      built: "A model predicts the chance of a successful delivery per address and time window; the app offers the recipient a better slot or a pick-up point before dispatch.",
      result: "Failed first attempts fell by 27%."
    },
    {
      name: "Stop-time prediction for route planning",
      problem: "Route plans assumed the same time for every stop.",
      built: "A model predicts how long each stop will take from building type, parcel count and history; the routing tool uses these times.",
      result: "Couriers complete 9% more stops per day with less overtime."
    }
  ],
  solution: [
    "Every scan, courier app event and shipper pre-advice is published to Kafka; customer preferences and depot systems are captured through Kafka Connect. Schema Registry keeps all scan formats aligned across countries.",
    "The S3 lakehouse stores the full delivery history. Spark on EKS builds features under Airflow each evening, and Karpenter adds the capacity needed for the nightly planning run.",
    "All three models share the MLOps path — training Jobs, MLflow registry, KServe and Argo CD. Before peak season, the platform team load-tests the endpoints in a staging environment built from the same Terraform code."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Shipper pre-advice"]
    S2["Depot + courier scans"]
    S3["Recipient app preferences"]
    S4["Depot systems"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S3 & S4 --> K1
  S1 & S2 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: volumes, addresses, stop history"]
  end
  AF["Airflow nightly"] -.-> SP["Spark on EKS (Karpenter)"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  subgraph KS["KServe on EKS"]
    M1["Volume forecast"]
    M2["Delivery success model"]
    M3["Stop-time model"]
  end
  ML --> M1 & M2 & M3
  M1 --> DPT["Depot staffing + vans"]
  M2 --> RA["Recipient app (slot offers)"]
  M3 --> RT["Route planning tool"]`,
  results: [
    "Depots are staffed for the parcels that actually arrive.",
    "Far more parcels are delivered at the first attempt.",
    "Routes are realistic, so couriers finish on time.",
    "Peak-season readiness is tested on identical infrastructure."
  ],
  owners: [
    ["Application teams", "Scanning, courier app, recipient app, depot systems"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Volume, address and stop pipelines"],
    ["Data science", "Forecast, success and stop-time models"],
    ["ML engineering", "Serving and nightly retraining"],
    ["Platform team", "EKS, Karpenter, Terraform staging, Argo CD"]
  ]
},

/* ------------------------------------------------------------------ */
{
  id: "coastline-rail-network",
  name: "Coastline Rail",
  industry: "Logistics & Transportation",
  region: "APAC",
  title: "Coastline Rail forecasts passenger demand, maintains trains before they fail and limits delay knock-on",
  summary: "A rail operator's demand, rolling-stock and delay use cases on one data platform.",
  snapshot: {
    "Type": "Passenger rail operator",
    "Network": "1,100 km, 180 stations",
    "Trains": "220 train sets",
    "Region": "Australia (APAC)",
    "Journeys": "~450,000 per weekday"
  },
  stats: [
    { value: "15%", label: "fewer overcrowded services" },
    { value: "31%", label: "fewer in-service train failures" },
    { value: "2.4 pts", label: "better on-time performance" }
  ],
  topics: ["Passenger Demand Forecasting", "Rolling-Stock Maintenance", "Delay Propagation", "IoT Telemetry", "Data Lakehouse"],
  challenge: [
    "Some Coastline trains were packed while others ran nearly empty, because capacity was planned from annual surveys rather than daily data.",
    "Train faults during service caused major disruption, and a single delay in the morning peak could ripple across the network for hours. Ticketing, train and signalling data had never been combined."
  ],
  challengePoints: [
    "Capacity planned from annual surveys",
    "In-service train failures causing disruption",
    "Delays spreading across the network",
    "Ticketing, train and signalling data never combined"
  ],
  useCases: [
    {
      name: "Passenger demand forecasting",
      problem: "Train lengths and frequencies did not match daily demand.",
      built: "Ticket tap-on events stream into Kafka; a forecasting model predicts loads per service, including events and school holidays, and planners adjust train lengths.",
      result: "Overcrowded services fell by 15%."
    },
    {
      name: "Rolling-stock predictive maintenance",
      problem: "Doors, brakes and air-conditioning failed during service.",
      built: "Onboard monitoring data feeds a failure model that schedules repairs at the depot before the train goes out.",
      result: "In-service failures fell by 31%."
    },
    {
      name: "Delay propagation prediction",
      problem: "Controllers could not see how far a delay would spread.",
      built: "Signalling and train movement events feed a model that predicts knock-on delays, helping controllers choose the best recovery action.",
      result: "On-time performance improved by 2.4 percentage points."
    }
  ],
  solution: [
    "Ticketing, onboard monitoring and signalling events publish to Kafka; timetable and maintenance systems are captured with Kafka Connect. Schema Registry governs every message type across suppliers.",
    "The S3 lakehouse combines passenger, train and network data. Spark on EKS builds features on Airflow schedules; the three models are trained as Kubernetes Jobs, tracked in MLflow and served by KServe.",
    "Safety comes first: model outputs are advice to controllers and planners, never direct control of trains, and every model change follows the ITSM change process with operations sign-off."
  ],
  diagram: `flowchart TB
  subgraph SRC["Sources"]
    S1["Ticket tap-ons"]
    S2["Onboard train monitoring"]
    S3["Signalling + movements"]
    S4["Timetable + maintenance systems"]
  end
  subgraph K["Kafka (Confluent)"]
    K1["Connect CDC"] --> K2["Topics + Schema Registry"]
  end
  S4 --> K1
  S1 & S2 & S3 --> K2
  K2 -- "S3 sink" --> LH
  subgraph LH["S3 Data Lakehouse"]
    L1["Bronze"] --> L2["Silver"] --> L3["Gold: loads, train health, movements"]
  end
  AF["Airflow"] -.-> SP["Spark on EKS"]
  SP -.-> L3
  L3 --> TR["Training Jobs"] --> ML["MLflow registry"]
  ML -- "ops sign-off (ITSM)" --> KS
  subgraph KS["KServe on EKS"]
    M1["Demand forecast"]
    M2["Train failure model"]
    M3["Delay propagation model"]
  end
  M1 --> PL["Service planners"]
  M2 --> DP["Depot maintenance"]
  K2 -- "live movements" --> M3 --> CT["Network controllers (advice)"]`,
  results: [
    "Passengers travel on less crowded trains.",
    "Fewer trains fail in service.",
    "Disruption is contained faster and punctuality improved.",
    "Passenger, train and network data share one governed platform."
  ],
  owners: [
    ["Application teams", "Ticketing, onboard systems, signalling, timetable"],
    ["Data engineering (ops)", "Kafka, Spark platform"],
    ["Data engineering (apps)", "Load, health and movement pipelines"],
    ["Data science", "Demand, failure and delay models"],
    ["ML engineering", "Serving and retraining"],
    ["Platform team", "EKS, ITSM change control, Argo CD"]
  ]
}

);
