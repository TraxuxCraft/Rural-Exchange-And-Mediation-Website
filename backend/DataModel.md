# 📊 Backend Data Model (MVP Schemas)

This outlines the structure of the data persistence layer (Google Sheets) used for the MVP. This structure is designed for a direct migration to a NoSQL database in future development phases.

## 1. Workers Table (`Workers` Sheet)

Stores all registered labor profiles and their performance metrics.

| Column Name | Data Type | Purpose | Notes |
| :--- | :--- | :--- | :--- |
| **Name** | `String` | Worker's full name. | Primary identification. |
| **Phone** | `String` | Worker's contact number. | Used for communication. |
| **Skill** | `String` | Primary labor skill. | **Crucial for matching.** |
| **Village** | `String` | Worker's current location. | Used for distance-based job proximity. |
| **Rating** | `Float` | Community Trust Score. | **Key Mediation feature.** Initialized at 5.0. |
| **Status** | `String` | Availability status. | Possible values: `Available`, `Busy`. |

---

## 2. Jobs Table (`Jobs` Sheet)

Stores all active job postings and employer requests.

| Column Name | Data Type | Purpose | Notes |
| :--- | :--- | :--- | :--- |
| **JobTitle** | `String` | Brief title of the job request. | Displayed on the main feed. |
| **SkillNeeded** | `String` | The specific skill required. | Must match a worker's `Skill`. |
| **Location** | `String` | Job site location (Village/Area). | Job location details. |
| **PostedBy** | `String` | Name/ID of the employer. | For employer tracking. |
| **Status** | `String` | Current job status. | Possible values: `Open`, `Filled`. |
| **Description** | `String` | Detailed job requirements. | Longer text field for context. |
