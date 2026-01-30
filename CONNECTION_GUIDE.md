# Backend Connection Guide

## Quick Setup

Your frontend is already configured to connect to a backend API. Here's how to set it up:

### 1. Configure the API URL

Open `app.js` and find the `API` constant at the top:

```javascript
const API = "http://localhost:3000";
```

**Change this to match your backend URL:**
- **Local development**: `http://localhost:3000` (or whatever port your backend uses)
- **Production**: `https://your-api-domain.com`
- **Different port**: `http://localhost:5000` (if your backend runs on port 5000)

### 2. Backend Requirements

Your backend should have these endpoints:

#### Authentication Endpoints:
- `POST /auth/register` - Register a new user
  - Body: `{ email: string, password: string }`
  - Returns: `{ token: string }`

- `POST /auth/login` - Login user
  - Body: `{ email: string, password: string }`
  - Returns: `{ token: string }`

#### Contacts Endpoints:
- `GET /contacts` - Get all contacts
  - Headers: `Authorization: Bearer <token>`
  - Returns: `[{ id, name, phone, email }, ...]`

- `POST /contacts` - Create a contact
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ name: string, phone?: string, email?: string }`
  - Returns: Contact object

- `PATCH /contacts/:id` - Update a contact
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ name?: string, phone?: string, email?: string }`
  - Returns: Updated contact object

### 3. CORS Configuration

If you're running the frontend and backend on different ports/origins, your backend needs to allow CORS:

**Example for Express.js:**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000', // or wherever you're serving the HTML
  credentials: true
}));
```

**Example for Node.js with custom CORS:**
```javascript
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});
```

### 4. Testing the Connection

1. **Start your backend server** (make sure it's running on the port you specified)

2. **Open the HTML file** in your browser:
   - Double-click `index.html`, or
   - Open it via a local server (recommended)

3. **Check the browser console** (F12 or Cmd+Option+I):
   - If you see connection errors, verify:
     - Backend is running
     - API URL in `app.js` matches your backend URL
     - CORS is properly configured

### 5. Using a Local Server (Recommended)

Instead of opening the HTML file directly, use a local server:

**Using Python:**
```bash
python3 -m http.server 8000
```
Then open: `http://localhost:8000`

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using VS Code:**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

### 6. Troubleshooting

**"Cannot connect to server" error:**
- ✅ Check if backend is running
- ✅ Verify the API URL in `app.js` matches your backend
- ✅ Check browser console for detailed error messages

**CORS errors:**
- ✅ Configure CORS on your backend
- ✅ Make sure frontend and backend URLs match

**401 Unauthorized errors:**
- ✅ Token might be expired - try logging in again
- ✅ Check if your backend validates the Bearer token correctly

**Network errors:**
- ✅ Check if backend is accessible at the specified URL
- ✅ Try accessing the backend URL directly in your browser
- ✅ Check firewall/antivirus settings

### 7. Example Backend Structure

If you need to create a backend, here's a basic Express.js example:

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Mock data (replace with real database)
let contacts = [];
let users = [];

// Auth endpoints
app.post('/auth/register', (req, res) => {
  const { email, password } = req.body;
  // Add user validation and hashing
  const token = 'mock-token-' + Date.now();
  res.json({ token });
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  // Add user validation
  const token = 'mock-token-' + Date.now();
  res.json({ token });
});

// Contacts endpoints
app.get('/contacts', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  res.json(contacts);
});

app.post('/contacts', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  const contact = { id: Date.now(), ...req.body };
  contacts.push(contact);
  res.json(contact);
});

app.patch('/contacts/:id', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  const id = parseInt(req.params.id);
  const index = contacts.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ message: 'Not found' });
  contacts[index] = { ...contacts[index], ...req.body };
  res.json(contacts[index]);
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});
```

---

**Need help?** Check the browser console (F12) for detailed error messages that will help you debug connection issues.
