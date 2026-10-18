# Kadence

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Data analysts and pipeline engineers doing daily desktop work: importing, cleaning,
joining, querying, and inspecting datasets. Both analysis and reusable pipeline
engineering are priorities, confirmed by the user on 2026-10-18.

## Product Purpose

Provide a shared workspace for turning files and database tables into versioned,
usable datasets. Users inspect real rows, apply transformations, build derived
models, query with SQL, and chart results.

## Operating Context

The current work is a desktop visual redesign. Tables, results, transformation
steps, and lineage are the primary working content. The user requested image
mockups before implementation; approve a visual direction before changing UI code.

## Capabilities and Constraints

- React, TypeScript, TailwindCSS, native fetch, and React Context remain the stack.
- Preserve existing authentication, workspaces, dataset versions, import review,
  joins, pipelines, data models, SQL queries, and chart workflows.
- Storage, compute, and control planes remain separate. Dataset rows are stored in
  MinIO as Parquet; PostgreSQL contains metadata.
- Machine learning screens use sample results and must remain clearly identified
  as previews until a real model service exists.
- Do not invent datasets, integrations, job states, metrics, or product claims.
- Mobile redesign is outside this request.

## Brand Commitments

The product name is Kadence. Retain the existing name and logo asset unless the
user requests a brand change. The existing visual treatment has been rejected;
its colors, typography, spacing, and composition are not binding.

## Evidence on Hand

The running app and frontend source provide real screens and interactions.
The current workspace includes Churn_Modelling (10,000 rows) and melb_data
(13,580 rows), both CSV datasets. Root, backend, and frontend READMEs document
the architecture and implemented capabilities.

## Product Principles

- Give working data and results priority over surrounding navigation.
- Make dataset, version, and transformation context clear.
- Serve exploratory analysis and pipeline engineering within a coherent workspace.
- Preserve the distinction between saved results, drafts, and sample demonstrations.

## Confirmed Desktop Direction

The user approved the compact-workspace mockup on 2026-10-18. Its implemented
compact dataset selector and expansive table retain the existing
Home, Data, Analyze, and Machine learning navigation groups. The initial mockups
were rejected for oversized secondary panes. Keep control sizes restrained and
working data dominant.
