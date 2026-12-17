# DataBinaries — Customer Success Stories

Industry case studies for the **AI Platform Engineering** course: data lakehouse, MLOps, DevOps and AI platform engineering, built on Kafka, Spark on EKS, Airflow, MLflow, KServe and Argo CD.

## Structure

```
index.html          the site (listing + story pages)
assets/style.css    styling
assets/app.js       page logic (industry filter, story pages)
data/cases.js       all case studies — edit this file to add or change stories
```

## Publish on GitHub Pages

1. Push these files to the root of a GitHub repository.
2. Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Add a case study

Open `data/cases.js`, copy one existing object, change the fields and give it a unique `id`.
The industry must match one of the names in `INDUSTRIES` at the top of the file.
