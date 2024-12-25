# Group48---Full-Stack group project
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
- **Payments**:
    - Self-pay.
    - Insurance-based payments.
- **Feedback**:
    - Rate and review dentists.

#### **Dentists**

- **Register**: Submit qualifications for verification.
- **Appointments**:
    - Manage availability:
        - Set recurring time slots.
        - Remove specific slots.
    - List and start live appointments.
    - Add treatment notes during live sessions.
- **Feedback Management**: View patient ratings and feedback.
- **Recommendations**: Suggest appointments for patients or recommend other dentists.

#### **Admin**

- **Report Generation**:
    - Stability and performance reports.
    - Usage analytics.
- **Configuration**: Customize platform settings.

### **Notifications**

#### **Patients**

- Upcoming appointment reminders.
- Notifications for recommended appointments.

#### **Dentists**

- Alerts for upcoming appointments.
- Cancellation notifications.
- New feedback updates.

#### **Admin**

- Daily usage statistics.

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
│   ├── hooks/                    # Custom hooks  
│   ├── context/                  # React Context for global state  
│   ├── components/               # Reusable components
│   ├── lib/                      # Utility functions
│   ├── ui/                       # UI components
│   ├── actions/                  # Server-side actions
│   ├── fonts/                    # Custom fonts
│   └── globals.css               # Global styles
├── public/                       # Static assets  
├── tests/                        # Unit and integration tests  
├── .env.local                    # Environment variables
├── .eslintrc.json                # ESLint configuration  
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js configuration  
├── package.json                  # Dependencies  
├── postcss.config.js             # PostCSS configuration
├── README.md                     # Documentation  
├── tailwind.config.js            # Tailwind CSS configuration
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

3. **Environment Variables**:  
   Create a `.env.local` file in the root directory with variables that appear in `app/lib/config.ts`.

   ```plaintext
    MONGODB_URI=<your-mongodb-uri>
    JWT_SECRET=<your-jwt-secret>
    ...
    ```

4. **Run the Development Server**:
   ```bash  
   npm run dev  
   ```  

5. **Access the App**:  
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 License

This project is proprietary and not licensed for public use.
"# decentralized-app" 
