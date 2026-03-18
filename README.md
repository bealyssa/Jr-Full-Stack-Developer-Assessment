# Full-Stack Task Management Application

A modern full-stack web application for managing tasks efficiently. Built with a Node.js/Express backend and a React TypeScript frontend with Vite.

## 📋 Project Overview

This application provides a task management system with a clean, intuitive interface. Users can create, read, update, and delete tasks through a responsive web interface.

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Database** - Configured via TypeORM/DataSource
- **Error Handling** - Custom error classes and middleware

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management

## 📁 Project Structure

```
.
├── backend/                    # Express.js server
│   ├── src/
│   │   ├── index.js           # Entry point
│   │   ├── config/            # Database configuration
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── models/            # Data models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Express middleware
│   │   ├── exceptions/        # Custom error classes
│   │   └── utils/             # Utility functions
│   ├── package.json
│   └── nodemon.json
│
└── frontend/                   # React/Vite application
    ├── src/
    │   ├── main.tsx           # Entry point
    │   ├── App.tsx            # Root component
    │   ├── api/               # API client functions
    │   ├── components/        # React components
    │   │   ├── tasks/         # Task-related components
    │   │   └── ui/            # Reusable UI components
    │   ├── context/           # React Context
    │   ├── hooks/             # Custom hooks
    │   ├── types/             # TypeScript types
    │   └── utils/             # Utility functions
    ├── package.json
    ├── vite.config.ts
    └── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project:**
   ```bash
   cd "Jr Full-Stack Developer Applicaiton"
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Setup

1. **Backend configuration:**
   - Create a `.env` file in the `backend/` directory (if not already present)
   - Configure database connection and other environment variables

2. **Frontend configuration:**
   - Check `frontend/src/api/tasks.ts` for API endpoint configuration

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm start
```
The backend will run at `http://localhost:3000` (or configured port)

**Terminal 2 - Start Frontend Dev Server:**
```bash
cd frontend
npm run dev
```
The frontend will run at `http://localhost:5173` (default Vite port)

### Production Build

**Backend:**
```bash
cd backend
npm run build
```

**Frontend:**
```bash
cd frontend
npm run build
```

## 📚 API Endpoints

The application provides the following task management endpoints:

- `GET /api/tasks` - Retrieve all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a specific task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## 🎯 Features

- ✅ Create new tasks
- ✅ View all tasks
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ Task management with dialog interface
- ✅ Responsive design with Tailwind CSS
- ✅ Type-safe development with TypeScript
- ✅ Error handling and validation

## 📝 Available Scripts

### Backend
- `npm start` - Start the development server with nodemon
- `npm run build` - Build for production

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Customization

- **Database**: Update `backend/src/config/dataSource.js` to configure your database
- **API Base URL**: Modify `frontend/src/api/tasks.ts` for API configuration
- **UI Components**: Reusable components are in `frontend/src/components/ui/`
- **Styling**: Tailwind CSS config in `frontend/tailwind.config.js`

## 📦 Dependencies

See `backend/package.json` and `frontend/package.json` for complete dependency lists.

## 🐛 Error Handling

The application includes custom error handling:
- `AppError` - Base error class
- `BadRequestError` - 400 errors
- `NotFoundError` - 404 errors
- Global error middleware for consistent error responses

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

- Use the add task dialog to create new tasks
- Click on task cards to edit or view details
- The application includes a task summary component
- Nodemon will automatically restart the backend on file changes

---

**Happy task managing! 🎉**
