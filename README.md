# Smart Crop Advisor & Disease Detector

A full-stack DBMS mini project designed to help farmers select suitable crops and detect plant diseases using environmental inputs and image upload.

## 🛠️ Technologies Used
- **Frontend:** React (Vite), CSS (Vanilla Glassmorphism UI)
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Other:** JWT for Authentication, Multer for Image Upload.

## 🚀 How to Run Locally

### 1. Database Setup
Ensure you have MySQL installed (e.g., via XAMPP) and running.
- Import `backend/schema.sql` into your database tool (like phpMyAdmin or MySQL CLI):
  - Or manually run: `mysql -u root -p < backend/schema.sql`
- This will initialize the `crop_advisor_db` and insert seed mock data.
- Note: A default **Admin** account is created. Email: `admin@example.com`, Password: `admin123`.

### 2. Backend Setup
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` root:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=crop_advisor_db
   JWT_SECRET=super_secret_key_123
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL in your browser (usually `http://localhost:5173`).

## 🌟 Key Features
- **Crop Suggestor**: Returns matching crops from DB based on soil type, temp, and humidity.
- **Disease Detector**: Simulates an AI image processor mapped to our disease SQL database. Results are saved as historical reports.
- **User Dashboard**: History tracking of user's uploaded reports.
- **Admin Panel**: Manage registered users, view all system reports, and add new crops to the database.
