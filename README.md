Excel Sheet Analysis - Data Visualization Tool
📖 Overview
Excel Sheet Analysis is a powerful web-based tool that allows users to upload Excel or CSV files, preview their data, and generate insightful charts and visualizations instantly. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and styled with Tailwind CSS, this application provides a seamless and intuitive user experience for data analysis without requiring any complex software.

The platform also includes an admin panel for effective user management and handling user queries, making it a complete solution for both end-users and administrators.

✨ Features
For Users:
🔐 Secure Authentication: A robust user registration and login system to protect user data.

📊 Dashboard: A personal dashboard is accessible after logging in.

⬆️ File Upload: Easily upload data files in .xlsx (Excel) or .csv (CSV) format.

👓 Data Preview: Instantly view the uploaded data in a clean, tabular format to verify its integrity.

🎨 Dynamic Chart Generation:

Select from various chart types (e.g., Bar, Line, Pie).

Choose columns from the dataset to map to the X and Y axes.

See the chart render in real-time on the right side of the screen.

📥 Download Visualizations: Download the generated charts in high-quality PDF or PNG formats for reports and presentations.

📞 Contact Us: A dedicated page for users to ask questions or send feedback to the admin.

📱 Fully Responsive: The user interface is designed to work flawlessly on desktops, tablets, and mobile devices.

For Admins:
⚙️ Admin Panel: A secure and comprehensive dashboard to manage the application.

👥 User Management: View the list of all registered users and manage their accounts.

❓ Query Management: Access and respond to all user inquiries submitted through the "Contact Us" page.

🛠️ Tech Stack
This project is built using a modern and scalable technology stack:

Frontend:

React.js - For building a dynamic and interactive user interface.

Tailwind CSS - A utility-first CSS framework for custom styling.

Backend:

Node.js - A JavaScript runtime for the server-side logic.

Express.js - A minimalist web framework for building APIs.

Database:

MongoDB Atlas - A flexible and scalable NoSQL cloud database.

Authentication:

JSON Web Tokens (JWT) for securing user sessions.

🚀 Getting Started
Follow these instructions to set up a local development environment.

Prerequisites
You will need the following software installed on your computer:

Node.js (which includes npm)

Git

Installation
Clone the repository:

git clone https://github.com/47Nip/excel-sheet-analysis.git
cd excel-sheet-analysis

Install Backend Dependencies:

cd server
npm install

Install Frontend Dependencies:

cd ../client
npm install

Set Up Environment Variables:

In the server directory, create a new file named .env.

Add the following configuration to your .env file, replacing the placeholder values:

MONGO_URI=your_mongodb_cluster_connection_string
JWT_SECRET=your_super_secret_key_for_jwt
PORT=5000

Run the Application:

Start the Backend Server (from the server directory):

npm start

Start the Frontend Client (from the client directory in a new terminal):

npm start

The application will be available at http://localhost:3000.

📞 Contact
Have questions or suggestions? Feel free to reach out!

Email id  - nippatel48@gmail.com

