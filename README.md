# Dental Connect 🦷

**Dental Connect** is a comprehensive web application that streamlines dental care management for patients, dentists,
and administrators. Built using **Next.js**, **MongoDB**, and **Socket.IO**, it features real-time functionality, robust
database integration, and a modern, scalable architecture.

---

## 🚀 Features

### **Users and Roles**

#### **Patients**

- **Register**: Provide personal and medical details.
- **Appointments**:
  - Book and cancel appointments.
  - View treatment history.
- **Feedback**:
  - Rate and review dentists.

#### **Dentists**

- **Register**: Submit specialities and available clinics.
- **Appointments**:
  - Manage availability:
    - Set recurring time slots.
    - Remove specific slots.
  - List and start live appointments.
  - Add treatment notes during live sessions.
- **Feedback Management**: View patient ratings and feedback.

#### **Admin**

- **Profile Management**:
  - Update personal details.
- **Report Generation**:
  - Usage analytics.
  - Platform statistics.

---

## 🛠️ Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **Real-time Communication**: [Socket.IO](https://socket.io/)

---

## 🗂️ Project Structure

```plaintext
project-root/
├── app/                          # App routing and UI
│   ├── layout.ts                 # Root layout
│   ├── page.ts                   # Homepage
│   ├── (auth)/                   # Authentication pages
│   ├── patient/                  # Patient-related pages
│   ├── dentist/                  # Dentist-related pages
│   ├── admin/                    # Admin-related pages
│   ├── meet/                     # Live appointment pages
│   ├── hooks/                    # Custom hooks
│   ├── context/                  # React Context for global state
│   ├── components/               # Reusable components
│   ├── lib/                      # Utility functions
│   ├── ui/                       # UI components
│   ├── actions/                  # Server-side actions
│   ├── fonts/                    # Custom fonts
│   └── globals.css               # Global styles
├── public/                       # Static assets
├── server/                       # Server initialization code
│   └── index.ts                  # Server entry point
├── tests/                        # Unit and integration tests
├── .env.local                    # Environment variables
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS configuration
├── README.md                     # Documentation
├── tailwind.config.js            # Tailwind CSS configuration
├── Dockerfile                    # Docker configuration
├── vitest.config.js              # Vitest configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## 🔧 Setup and Installation

1. **Clone the Repository**:

   ```bash
   git clone <repository-url>
   cd dental-connect
   ```

2. **Install Dependencies**:

   ```bash
   npm install
   ```

## 🚀 Running the App in Development Mode

1. **Start the containers**:

   ```bash
   ./up.sh
   ```

2. **Access the App**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Stop the containers**:

   ```bash
   ./down.sh
   ```

## 🏭 Building and Running the App in Production Mode

1. **Build the docker image**:

   ```bash
   docker build -t dental-connect .
   ```

2. **Run the docker container**:

   ```bash
    docker run -p 3000:3000 dental-connect
   ```

   > **Note**: Make sure to define the required environment variables or pass them as arguments.
   > Refer to the `config.ts` file for the list of environment variables.
   >
   > **Example**:
   >
   > ```bash
   > docker run -p 3000:3000 -e MONGO_URI=<mongo-uri> -e JWT_SECRET=<jwt-secret> dental-connect
   > ```

---

## 📜 License

This project is proprietary and not licensed for public use.
