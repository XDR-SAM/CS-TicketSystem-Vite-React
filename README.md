# CS — Ticket System

A modern, responsive customer support ticket management system built with React and Tailwind CSS. This application allows support teams to efficiently track, manage, and resolve customer tickets with real-time status updates and intuitive task management.

## 🚀 Features

### Core Functionality
- **Ticket Management**: View and manage customer support tickets with detailed information
- **Real-time Status Tracking**: Monitor in-progress and resolved tickets with live counters
- **Priority System**: Color-coded priority levels (High, Medium, Low) for efficient task prioritization
- **Task Workflow**: Move tickets from open status to in-progress and finally to resolved
- **Responsive Design**: Fully responsive interface that works on desktop, tablet, and mobile devices

### User Interface
- **Modern Dashboard**: Clean, intuitive interface with gradient cards and smooth animations
- **Interactive Components**: Click-to-add functionality for moving tickets between statuses
- **Toast Notifications**: Real-time feedback using react-toastify for user actions
- **Mobile-First Design**: Responsive navigation with collapsible mobile menu

### Data Management
- **JSON Data Source**: Loads ticket data from `public/data.json`
- **State Management**: React hooks for managing ticket states and counters
- **Error Handling**: Graceful error handling with user-friendly messages

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.1
- **Styling**: Tailwind CSS 4.1.13 with DaisyUI components
- **Build Tool**: Vite 7.1.7
- **Notifications**: React Toastify 11.0.5
- **Development**: ESLint for code quality

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/XDR-SAM/CS-TicketSystem-Vite-React.git
   cd a7-csticketsystem-sami
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 🚀 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint for code quality checks

## 📁 Project Structure

```
src/
├── Components/
│   ├── Banner.jsx          # Dashboard banner with counters
│   ├── Footer.jsx          # Footer component with links
│   ├── Navbar.jsx          # Navigation header
│   └── Ticketpart.jsx      # Main ticket management component
├── assets/                 # Static assets (images, icons)
├── App.jsx                 # Main application component
├── App.css                 # Global styles
├── index.css               # Base styles
└── main.jsx                # Application entry point

public/
└── data.json               # Sample ticket data
```

## 🎯 How to Use

### For Support Agents

1. **View Tickets**: All customer tickets are displayed in the main grid
2. **Add to Progress**: Click on any ticket to move it to "In-Progress" status
3. **Complete Tasks**: Click the "Complete" button on in-progress tasks to mark them as resolved
4. **Monitor Progress**: Track your workload using the real-time counters in the banner

### Ticket Information

Each ticket includes:
- **Title**: Brief description of the issue
- **Description**: Detailed problem description
- **Customer**: Customer name
- **Priority**: High (red), Medium (yellow), or Low (green)
- **Status**: Open, In-Progress, or Resolved
- **Created Date**: When the ticket was submitted
- **Ticket ID**: Unique identifier

## 🎨 Design Features

- **Gradient Cards**: Beautiful gradient backgrounds for status indicators
- **Color Coding**: Intuitive color system for priorities and statuses
- **Responsive Grid**: Adaptive layout that works on all screen sizes
- **Smooth Animations**: Hover effects and transitions for better UX
- **Modern Typography**: Clean, readable fonts with proper hierarchy

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Adding New Tickets
Edit `public/data.json` to add new tickets with the following structure:
```json
{
  "id": 2011,
  "title": "Your Ticket Title",
  "description": "Detailed description of the issue",
  "customer": "Customer Name",
  "priority": "HIGH|MEDIUM|LOW",
  "status": "Open|In-Progress",
  "createdAt": "YYYY-MM-DD"
}
```

### Styling
The application uses Tailwind CSS classes. You can customize:
- Colors in the gradient definitions
- Spacing and layout in component classes
- Typography in text utility classes

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Sami** - CS Ticket System Developer

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Vite for the fast build tool
- All contributors and testers

---

**Note**: This is a demonstration project showcasing modern React development practices and responsive design principles for a customer support ticket management system.
