# 📄 AI Document Intelligence System – Backend

Backend service for processing invoice PDFs, extracting structured data using AI, validating results, and exposing APIs.

---

## 🚀 Overview

This service handles:

- PDF ingestion (single & bulk upload)
- Document parsing and text extraction
- AI-powered field extraction (LLM-based)
- Data normalization and validation
- Storage of structured results and metadata
- RESTful APIs for document management

---

## 🧠 Features

- Extract key invoice fields:
  - vendor_name
  - invoice_number
  - invoice_date
  - currency
  - total_amount
  - tax_amount
  - line_items

- Validation layer:
  - Line item total vs invoice total check
  - Missing field detection
  - Date normalization
  - Confidence scoring

- Prompt versioning support
- AWS S3 file storage
- Structured JSON storage in DB

---

## 🛠️ Tech Stack

- Node.js + Express
- MongoDB (Mongoose)
- Redis
- AWS S3
- LLM Integration (Groq / Gemini)

---

## 📂 Project Structure

```
backend/
├── controllers/
├── routes/
├── models/
├── services/
├── utils/
├── middleware/
├── config/
└── app.js
```

---

## ⚙️ Environment Variables

Create a `.env` file:

```
NODE_ENV=development
PORT=5000

DB_URI=your_mongodb_connection_string
REDIS_URL=your_redis_url

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET_NAME=your_bucket_name

GROQ_API_KEY=your_groq_api_key
```

---

## 📡 API Endpoints

### Upload Document
```
POST /documents
```

### Get All Documents
```
GET /documents
```

### Get Document by ID
```
GET /documents/:id
```

### Reprocess Document
```
POST /reprocess/:id
```

---

## 🔍 Processing Flow

1. Upload PDF → stored in S3  
2. Extract raw text  
3. Send to LLM for structured extraction  
4. Normalize fields  
5. Run validation checks  
6. Store results + metadata  
7. Return response with confidence score  

---

## 🧪 Example Output

```json
{
  "vendor_name": "ABC Pvt Ltd",
  "invoice_number": "INV-1023",
  "invoice_date": "2024-03-10",
  "currency": "INR",
  "total_amount": 1180,
  "tax_amount": 180,
  "line_items": [
    {
      "description": "Product A",
      "quantity": 2,
      "unit_price": 500,
      "line_total": 1000
    }
  ],
  "confidence_score": 0.92,
  "validation_errors": []
}
```

---

## ▶️ Getting Started

### 1. Clone the repo
```
git clone <repo_url>
cd backend
```

### 2. Install dependencies
```
npm install
```

### 3. Setup environment variables
Create `.env` file

### 4. Run server
```
npm run dev
```

---

## 📊 Future Improvements

- Async job queue (BullMQ)
- OCR for scanned PDFs
- Multi-model fallback (Gemini / Groq / OpenAI)
- Advanced table parsing

---

## 🧠 Notes

- Handles semi-structured invoices with varying layouts  
- Accuracy depends on prompt tuning and document quality  
- Validation layer improves reliability over raw LLM output  

---

## 📬 Submission

- Backend API implemented  
- Frontend deployed via Vercel  
- Designed for scalable document processing  
