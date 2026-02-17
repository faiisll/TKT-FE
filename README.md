# Ticketing App - Frontend Documentation

## Overview

Ticketing system frontend built with React and Vite. Provides a clean interface for customers to create and track tickets, and for admin/technicians to manage them.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **React Toastify** - Toast notifications
- **CSS** - Custom styling with CSS variables

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx        # Reusable button component
│   │   │   ├── Input.jsx         # Reusable input component
│   │   │   ├── TextArea.jsx      # Reusable textarea component
│   │   │   └── Select.jsx        # Reusable select component
│   │   ├── public/
│   │   │   ├── CreateTicketForm.jsx    # Public ticket creation
│   │   │   ├── TrackTicket.jsx         # Public ticket search
│   │   │   └── TicketStatus.jsx        # Public ticket status display
│   │   └── admin/
│   │       └── LoginForm.jsx           # Admin login form
│   ├── pages/
│   │   ├── Home.jsx               # Landing page
│   │   ├── CreateTicket.jsx       # Create ticket page
│   │   ├── Track.jsx              # Track ticket page
│   │   ├── TicketStatusPage.jsx   # Ticket status display page
│   │   ├── Login.jsx              # Admin login page
│   │   ├── Dashboard.jsx          # Admin dashboard
│   │   └── TicketDetail.jsx       # Admin ticket detail page
│   ├── services/
│   │   ├── api.js                 # Axios API client
│   │   └── auth.js                # Auth helper functions
│   ├── App.jsx                    # Main app with routing
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── .env                           # Environment variables
├── index.html                     # HTML template
└── package.json
```

## Features

### Public Features (No Login Required)

1. **Create Ticket**
   - Simple form with validation
   - Fields: subject, description, category, priority, customer name, email
   - Auto-generated ticket number shown after submission
   - Success toast notification

2. **Track Ticket**
   - Search by ticket number
   - View ticket details and status
   - See all updates/notes from support team
   - Refresh button with 20-second cooldown
   - Auto-hides refresh button for closed tickets

### Admin/Technician Features (Login Required)

1. **Login**
   - Email/password authentication
   - JWT token stored in localStorage
   - Role-based access (Admin/Technician)

2. **Dashboard**
   - View all tickets in a table
   - Filter by status, priority, category
   - Pagination support
   - Quick access to ticket details

3. **Ticket Management**
   - View full ticket details
   - Update ticket status
   - Change priority level
   - Assign to technician
   - Add updates/notes
   - View update history

## Pages & Routes

| Route | Page | Access | Description |
|-------|------|--------|-------------|
| `/` | Home | Public | Landing page with navigation options |
| `/create-ticket` | Create Ticket | Public | Form to create new support ticket |
| `/track` | Track Ticket | Public | Search page to find tickets |
| `/track/:ticketNumber` | Ticket Status | Public | View ticket details and updates |
| `/login` | Login | Public | Admin/Technician login |
| `/dashboard` | Dashboard | Protected | List and filter all tickets |
| `/ticket/:id` | Ticket Detail | Protected | Manage specific ticket |

## Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL="http://localhost:5000/api"
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Backend API running on port 5000

### Installation

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Configure environment:**
```bash
# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

3. **Start development server:**
```bash
npm run dev
```

The app will run on `http://localhost:5173`

### Build for Production

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Component Usage

### Button Component

```jsx
import Button from './components/common/Button';

// Primary button
<Button onClick={handleClick}>Submit</Button>

// Secondary button
<Button variant="secondary" onClick={handleCancel}>Cancel</Button>

// Loading state
<Button isLoading={loading}>Loading...</Button>

// Disabled
<Button disabled>Disabled</Button>
```

### Input Component

```jsx
import Input from './components/common/Input';

<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
  placeholder="Enter your email"
/>
```

### API Service

```jsx
import { ticketsAPI, authAPI } from '../services/api';

// Create ticket
await ticketsAPI.create({
  subject: 'Issue',
  description: 'Details',
  category: 'Technical Support',
  priority: 'High',
  customerName: 'John Doe',
  customerEmail: 'john@example.com'
});

// Get ticket by number
const response = await ticketsAPI.getByNumber('TKT-2026-0001');

// List tickets (authenticated)
await ticketsAPI.list({ status: 'Open', page: 1 });

// Login
await authAPI.login('admin@ticketing.com', 'admin123');
```

## Authentication

### Login Flow

```jsx
import { authAPI } from '../services/api';
import { setAuth, getUser } from '../services/auth';

// Login
const response = await authAPI.login(email, password);
setAuth(response.data.token, response.data.user);

// Check if authenticated
if (isAuthenticated()) {
  const user = getUser();
  console.log(user.name); // "Admin User"
}

// Logout
clearAuth();
```

### Protected Routes

Protected routes check authentication and redirect to login if not authenticated:

```jsx
const Dashboard = () => {
  const user = getUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // ... rest of component
};
```

## Styling

### CSS Variables

The app uses CSS variables for theming:

```css
:root {
  --primary: #2563eb;
  --primary-dark: #1d4ed8;
  --secondary: #64748b;
  --success: #22c55e;
  --warning: #f59e0b;
  --danger: #ef4444;
  --light: #f1f5f9;
  --dark: #1e293b;
  --border: #e2e8f0;
}
```

### Status Colors

- **Open** - Blue (`#dbeafe` bg, `#1d4ed8` text)
- **In Progress** - Yellow (`#fef3c7` bg, `#b45309` text)
- **Resolved** - Green (`#dcfce7` bg, `#16a34a` text)
- **Closed** - Gray (`#f1f5f9` bg, `#64748b` text)

### Priority Colors

- **High** - Red (`#fecaca` bg, `#dc2626` text)
- **Medium** - Yellow (`#fef3c7` bg, `#b45309` text)
- **Low** - Gray (`#f1f5f9` bg, `#64748b` text)

## Form Validation

Forms use client-side validation:

### Create Ticket Form
- Subject: Required, min 1 character
- Description: Required, min 1 character
- Category: Required
- Customer Name: Required, min 1 character
- Customer Email: Required, valid email format
- Priority: Optional (default: "Medium")

### Login Form
- Email: Required, valid email format
- Password: Required, min 1 character

Error messages display below each field.

## Toast Notifications

The app uses React Toastify for notifications:

```jsx
import { toast } from 'react-toastify';

// Success
toast.success('Ticket created successfully!');

// Error
toast.error('Failed to create ticket');

// Info
toast.info('Logged out successfully');
```

## Refresh Button (Ticket Tracking)

The ticket tracking page has a refresh button with cooldown:

- **Ready**: "Check status" - Button is enabled
- **Loading**: "Checking..." - Shows spinner while fetching
- **Cooldown**: Button disabled, shows countdown text below
- **Hidden**: Not shown for closed tickets

Cooldown timer: 20 seconds

## Responsive Design

The app is fully responsive:

- **Desktop** (>768px): Full layout with side-by-side elements
- **Mobile** (≤768px): Stacked layout, collapsible navigation

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link if needed

Example:
```jsx
// src/pages/NewPage.jsx
const NewPage = () => {
  return <div className="page"><h1>New Page</h1></div>;
};
export default NewPage;

// src/App.jsx
import NewPage from './pages/NewPage';

// In Routes component
<Route path="/new-page" element={<NewPage />} />
```

### Adding New Components

1. Create component file in appropriate folder
2. Export as default
3. Import where needed

Example:
```jsx
// src/components/common/MyComponent.jsx
const MyComponent = ({ prop1, prop2 }) => {
  return <div className="my-component">{prop1}</div>;
};
export default MyComponent;
```

## Troubleshooting

### API Connection Issues
- Verify backend is running on port 5000
- Check `VITE_API_URL` in `.env`
- Open browser DevTools Network tab to see requests

### CORS Issues
If you see CORS errors:
1. Check backend CORS configuration
2. Ensure `VITE_API_URL` is correct
3. Verify backend is running

### Hot Module Replacement Not Working
```bash
# Restart dev server
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run build
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting via React Router lazy loading
- Vite's optimized build process
- Minimal bundle size
- Fast page loads with HMR in development

## Accessibility

- Semantic HTML
- Proper form labels
- Keyboard navigation support
- ARIA labels where needed
- Focus management

## Future Enhancements

Potential features to add:
- File attachments to tickets
- Email notifications
- Dark mode toggle
- Ticket search functionality
- Export tickets to CSV
- Real-time updates with WebSockets
- Advanced filtering and sorting

## License

ISC
