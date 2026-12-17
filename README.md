# DataBinaries — Customer Success Stories

Industry case studies for the **AI Platform Engineering** course: data lakehouse, MLOps, DevOps and AI platform engineering, built on Kafka, Spark on EKS, Airflow, MLflow, KServe and Argo CD.

## Structure

```
index.html              the site (listing + story pages)
assets/style.css        styling
assets/brand.css        DataBinaries logos (embedded images)
assets/app.js           page logic (industry filter, story pages)
data/cases.js           industry list + Banking & Financial Services stories
data/insurance.js       Insurance stories
data/telecom.js         Telecommunications stories
data/retail.js          Retail & eCommerce stories
data/healthcare.js      Healthcare & Life Sciences stories
data/manufacturing.js   Manufacturing & Automotive stories
data/logistics.js       Logistics & Transportation stories
data/energy.js          Energy & Utilities stories
```

## Publish on GitHub Pages

1. Push these files to the root of a GitHub repository.
2. Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Add a case study

Open the data file for the industry, copy one existing story, change the fields and give it a unique `id`.
Stories can list several `useCases` (name, problem, built, result) that share one platform.
The industry must match one of the names in `INDUSTRIES` at the top of `data/cases.js`.
A new industry file must also be added as a `<script>` line in `index.html`.
