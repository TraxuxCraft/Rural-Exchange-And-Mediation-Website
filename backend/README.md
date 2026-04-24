# ⚙️ Backend API Reference (MVP v1.0)

This document provides the reference guide for the Backend API Gateway, implemented using a serverless Google Apps Script solution for rapid prototyping and stability.

## 🔗 Base URL (API Gateway)

The entire application uses a **single API URL** for all data transactions (GET and POST).

> **API URL:**
> https://script.google.com/macros/s/AKfycby9KFG3cwZ6rh9ruJGM7toz7m36z-ScnsPL05W_3cGSS8k_HrslCl0MAh8Bp_6iIrvf/exec

---

## 1. Job Feed Retrieval

Used to fetch and display open job listings on the main dashboard.

| Detail | Specification |
| :--- | :--- |
| **Method** | **GET** |
| **Route** | (Base URL) |
| **Success Response** | `200 OK` (Returns a JSON array of job objects). |
| **Data Fields** | Returns all fields from the `Jobs` data model (below). |

---

## 2. Worker Registration

Used to submit a new worker's profile upon successful registration.

| Detail | Specification |
| :--- | :--- |
| **Method** | **POST** |
| **Route** | (Base URL) |
| **Required Parameters** | Must be passed in the request body (form data): **`Name`**, **`Phone`**, **`Skill`**. |
| **Success Response** | `200 OK` with JSON: `{"status": "success", "message": "Worker registered successfully!"}` |
