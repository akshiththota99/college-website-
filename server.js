const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from current directory

// Mock Database (In-memory)
const users = [];

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html')); // Default to login page
});

// Registration Endpoint
app.post('/register', (req, res) => {
    const { fullname, email, department, password, confirm_password } = req.body;

    // Basic Validation
    if (password !== confirm_password) {
        return res.send(`
            <script>
                alert('Passwords do not match!');
                window.location.href = '/register.html';
            </script>
        `);
    }

    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.send(`
            <script>
                alert('User already exists! Please login.');
                window.location.href = '/login.html';
            </script>
        `);
    }

    // Save User
    users.push({ fullname, email, department, password });
    console.log(`User Registered: ${email}`);

    res.send(`
        <script>
            alert('Registration Successful! Please login.');
            window.location.href = '/login.html';
        </script>
    `);
});

// Login Endpoint
app.post('/login', (req, res) => {
    const { username, password } = req.body; // 'username' field in login.html carries the email

    const user = users.find(u => u.email === username && u.password === password);

    // Hardcoded Admin for testing (optional, based on previous context)
    if ((username === 'admin@gmail.com' && password === '123') || user) {
        // Redirect to Home Page
        res.redirect('/basic.html');
    } else {
        res.send(`
            <script>
                alert('Invalid Credentials! Please try again.');
                window.location.href = '/login.html';
            </script>
        `);
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
