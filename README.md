# Contact Management Frontend

A modern, responsive web application for managing contacts with user authentication. Built with vanilla JavaScript, HTML, and CSS.

![Contact Management](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📋 Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [Usage](#usage)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## ✨ Features

- **User Authentication**
  - User registration
  - Secure login with JWT tokens
  - Session management with localStorage
  - Automatic token expiration handling

- **Contact Management**
  - Create new contacts
  - View all contacts
  - Edit existing contacts
  - Responsive contact cards

- **Modern UI/UX**
  - Beautiful gradient design
  - Smooth animations and transitions
  - Responsive layout for all devices
  - Intuitive user interface
  - Loading states and error handling

- **Security**
  - XSS protection with HTML escaping
  - Secure token storage
  - Input validation

## 🛠 Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables, animations, and gradients
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **Fetch API** - For HTTP requests
- **LocalStorage** - For token persistence

## 📸 Screenshots

### Authentication Screen
- Clean login/register interface
- Email and password inputs
- Error message display

### Contacts Dashboard
- Contact list with cards
- Add new contact form
- Edit functionality
- Logout button

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A backend API server (see [API Integration](#api-integration))
- Optional: A local web server (for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/anig-alt/Content-Management-front.git
   cd Content-Management-front
   ```

2. **Open the application**
   
   **Option 1: Direct file opening**
   - Simply double-click `index.html` to open in your browser
   
   **Option 2: Using a local server (Recommended)**
   ```bash
   # Using Python
   python3 -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server -p 8000
   
   # Using PHP
   php -S localhost:8000
   ```
   Then navigate to `http://localhost:8000` in your browser

3. **Configure the backend URL**
   - Open `app.js`
   - Update the `API` constant with your backend URL:
   ```javascript
   const API = "http://localhost:3000"; // Change to your backend URL
   ```

## 📁 Project Structure

```
Contact-Management-front/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── app.js              # Application logic and API calls
├── CONNECTION_GUIDE.md  # Detailed backend connection guide
└── README.md           # This file
```

### File Descriptions

- **index.html**: Contains the HTML structure with authentication and contacts sections
- **style.css**: Modern CSS with variables, animations, and responsive design
- **app.js**: JavaScript code handling authentication, API calls, and DOM manipulation
- **CONNECTION_GUIDE.md**: Comprehensive guide for connecting to your backend

## 🔌 API Integration

This frontend requires a backend API with the following endpoints:

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login existing user |

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt-token-here"
}
```

### Contacts Endpoints

| Method | Endpoint | Headers | Description |
|--------|----------|---------|-------------|
| GET | `/contacts` | `Authorization: Bearer <token>` | Get all contacts |
| POST | `/contacts` | `Authorization: Bearer <token>` | Create a contact |
| PATCH | `/contacts/:id` | `Authorization: Bearer <token>` | Update a contact |

**Create/Update Contact Body:**
```json
{
  "name": "John Doe",
  "phone": "+1234567890",
  "email": "john@example.com"
}
```

For detailed backend setup instructions, see [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md).

## 💻 Usage

### First Time Setup

1. **Start your backend server** (make sure it's running on the configured port)

2. **Open the application** in your browser

3. **Register a new account**
   - Enter your email and password
   - Click "Register"
   - You'll be automatically logged in

4. **Or login** if you already have an account
   - Enter your credentials
   - Click "Login"

### Managing Contacts

1. **Add a Contact**
   - Fill in the contact form (Name is required)
   - Click "Add" button
   - The contact will appear in your list

2. **Edit a Contact**
   - Click the "Edit" button on any contact card
   - Update the information in the prompt dialogs
   - Changes are saved automatically

3. **Logout**
   - Click the "Logout" button in the header
   - You'll be returned to the login screen

## ⚙️ Configuration

### Changing the Backend URL

Edit `app.js` and modify the `API` constant:

```javascript
// For local development
const API = "http://localhost:3000";

// For production
const API = "https://your-api-domain.com";

// For different port
const API = "http://localhost:5000";
```

### CORS Configuration

If your backend is on a different origin, ensure CORS is enabled:

```javascript
// Express.js example
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:8000', // Your frontend URL
  credentials: true
}));
```

## 🐛 Troubleshooting

### Common Issues

**"Cannot connect to server" error**
- ✅ Verify your backend is running
- ✅ Check the API URL in `app.js` matches your backend
- ✅ Ensure CORS is properly configured on your backend

**CORS errors in browser console**
- ✅ Add CORS headers to your backend
- ✅ Check that frontend and backend URLs are correct

**401 Unauthorized errors**
- ✅ Token may be expired - try logging in again
- ✅ Verify your backend validates Bearer tokens correctly

**Styles not loading**
- ✅ Ensure `style.css` is in the same directory as `index.html`
- ✅ Check browser console for file loading errors
- ✅ Try hard refresh (Cmd+Shift+R or Ctrl+Shift+R)

**Network errors**
- ✅ Check if backend is accessible at the specified URL
- ✅ Verify firewall/antivirus isn't blocking connections
- ✅ Test backend URL directly in browser

### Browser Console

Open browser developer tools (F12 or Cmd+Option+I) to see detailed error messages that will help debug issues.

## 🎨 Customization

### Changing Colors

Edit CSS variables in `style.css`:

```css
:root {
  --primary: #667eea;        /* Primary color */
  --secondary: #764ba2;       /* Secondary color */
  --text-primary: #2d3748;    /* Main text color */
  /* ... more variables */
}
```

### Modifying Layout

- Adjust `max-width` in `.app` class for different container sizes
- Modify padding and margins in respective sections
- Update `border-radius` values for different corner styles

## 📝 Development

### Adding New Features

1. **New API endpoints**: Add functions in `app.js` following the existing pattern
2. **New UI components**: Add HTML in `index.html` and styles in `style.css`
3. **New functionality**: Extend existing functions or create new ones

### Code Style

- Use modern ES6+ JavaScript
- Follow existing code structure
- Add comments for complex logic
- Maintain consistent naming conventions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Annie Grigoryan**
- GitHub: [@anig-alt](https://github.com/anig-alt)

## 🙏 Acknowledgments

- Modern CSS techniques and animations
- Responsive design best practices
- Security best practices for frontend applications

## 📞 Support

If you encounter any issues or have questions:

1. Check the [CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md) for backend setup
2. Review the [Troubleshooting](#troubleshooting) section
3. Open an issue on GitHub
4. Check browser console for error messages

---

**Made with ❤️ using vanilla JavaScript**
