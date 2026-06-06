# Lendsqr Admin — Mock API Setup

## How to wire up the mock API in 2 minutes

### 1 · Host the JSON payload

Pick **any** of these free services:

| Service | Steps |
|---------|-------|
| **npoint.io** (recommended) | Go to https://www.npoint.io → "Create a new JSON bin" → paste `users_mock_payload.json` → Save → copy the URL |
| **mocky.io** | Go to https://designer.mocky.io → paste JSON body → Generate → copy the URL |
| **jsonbin.io** | Go to https://jsonbin.io → New Bin → paste JSON → Save → copy the API URL |

The payload file to upload is **`users_mock_payload.json`** (included in this repo root).  
It contains 100 fully-typed users matching the `User` interface.

### 2 · Set the env variable

```bash
cp .env.example .env.local
# Edit .env.local and replace the placeholder:
REACT_APP_MOCK_API_URL=https://api.npoint.io/1db5ea4ae1ce36690396
```

### 3 · Start the app

```bash
npm install
npm start
```

---

## How the API layer works

```
src/
├── services/
│   └── api.ts          ← fetchUsers() / fetchUserById() — central fetch logic
├── hooks/
│   ├── useUsers.ts     ← loading / error / data state for the Users list page
│   └── useUser.ts      ← loading / error / data state for the User detail page
└── pages/
    ├── Users.tsx       ← consumes useUsers()
    └── UserDetails.tsx ← consumes useUser(id)
```

`mockUsers.ts` is kept as a local reference but **no longer imported by any page**.  
All data flows through `api.ts` → custom hook → component.

### API response shape

```json
{
  "users": [
    {
      "id": "user-1",
      "organization": "Lendsqr",
      "username": "Grace Effiom",
      "email": "grace@lendsqr.com",
      "phoneNumber": "08012345678",
      "dateJoined": "May 15, 2020 10:00 AM",
      "status": "Active",
      "tier": 2,
      "accountBalance": "₦200,000.00",
      "bankAccount": "1234567890/GTBank",
      "personalInfo": { ... },
      "education": { ... },
      "socials": { ... },
      "guarantors": [ ... ]
    }
  ]
}
```
