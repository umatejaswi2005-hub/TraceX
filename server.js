const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'tracex-secret-key-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Database setup
const db = new sqlite3.Database('./tracex.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  // Create users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Create contacts table for contact form submissions
  db.run(`CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    phone TEXT,
    subject TEXT,
    message TEXT,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Create mentors table for the platform
  db.run(`CREATE TABLE IF NOT EXISTS mentors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    university TEXT,
    stream TEXT,
    location TEXT,
    tags TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Create blogs table for admin-managed blog posts
  db.run(`CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Create sessions table
  db.run(`CREATE TABLE IF NOT EXISTS mentorship_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    mentor_name TEXT,
    topic TEXT,
    date_time DATETIME,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Create saved mentors table
  db.run(`CREATE TABLE IF NOT EXISTS saved_mentors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    mentor_name TEXT,
    expertise TEXT,
    rating REAL,
    price REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Create downloads table
  db.run(`CREATE TABLE IF NOT EXISTS downloads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    resource_name TEXT,
    download_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);
}

// Insert sample user data for testing
function insertSampleUser() {
  const sampleEmail = 'testuser@example.com';
  const samplePassword = 'password123'; // Plain text password for hashing

  bcrypt.hash(samplePassword, 10, (err, hashedPassword) => {
    if (err) {
      console.error('Error hashing password:', err);
      return;
    }

    db.run(
      `INSERT INTO users (email, password, first_name, last_name) VALUES (?, ?, ?, ?)`,
      [sampleEmail, hashedPassword, 'Test', 'User'],
      (err) => {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            console.log('Sample user already exists.');
          } else {
            console.error('Error inserting sample user:', err);
          }
        } else {
          console.log('Sample user inserted successfully.');
        }
      }
    );
  });
}

function insertAdminUser() {
  const adminEmail = 'admin@tracex.com';
  const adminPassword = 'adminpass';

  bcrypt.hash(adminPassword, 10, (err, hashedPassword) => {
    if (err) {
      console.error('Error hashing admin password:', err);
      return;
    }
    db.run(
      `INSERT INTO users (email, password, first_name, last_name, role) VALUES (?, ?, ?, ?, ?)`,
      [adminEmail, hashedPassword, 'Admin', 'User', 'admin'],
      (err) => {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            console.log('Admin user already exists.');
          } else {
            console.error('Error inserting admin user:', err);
          }
        } else {
          console.log('Admin user inserted successfully.');
        }
      }
    );
  });
}

function insertSampleMentors() {
  db.get('SELECT COUNT(*) as count FROM mentors', (err, row) => {
    if (err || (row && row.count > 0)) return;

    const mentors = [
      ['Rahul Verma', 'IIT Madras', 'Computer Science', 'Tamil Nadu', 'JEE Advanced, B.Tech, Programming'],
      ['Dr. Kavya Sharma', 'AIIMS Delhi', 'MBBS', 'Delhi', 'NEET UG, Medical, Biology'],
      ['Arjun Nair', 'IISER Kolkata', 'Statistics', 'Kolkata', 'IAT, Research, Mathematics']
    ];

    const stmt = db.prepare('INSERT INTO mentors (name, university, stream, location, tags) VALUES (?, ?, ?, ?, ?)');
    mentors.forEach(m => stmt.run(m));
    stmt.finalize();
    console.log('Sample mentors inserted successfully.');
  });
}

function insertSampleBlogs() {
  db.get('SELECT COUNT(*) as count FROM blogs', (err, row) => {
    if (err || (row && row.count > 0)) return;

    const blogs = [
      ['How to Crack JEE Advanced in 6 Months', 'A comprehensive study plan and roadmap for engineering aspirants...', 'Admin', 'JEE Preparation'],
      ['Understanding the CUET Exam Pattern', 'Everything you need to know to secure admission in top central universities...', 'Admin', 'Admissions'],
      ['Why Choose IISER?', 'A look into the premier pure sciences research institutes of India...', 'Admin', 'Research']
    ];

    const stmt = db.prepare('INSERT INTO blogs (title, content, author, category) VALUES (?, ?, ?, ?)');
    blogs.forEach(b => stmt.run(b));
    stmt.finalize();
    console.log('Sample blogs inserted successfully.');
  });
}

insertSampleUser();
insertAdminUser();
insertSampleMentors();
insertSampleBlogs();

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'blog.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'services.html'));
});

app.get('/mentors', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'mentors.html'));
});

function ensureLoggedIn(req, res, next) {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
}

// Protect book page
app.get('/book', ensureLoggedIn, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'book.html'));
});

app.get('/testimonials', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'testimonials.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/account', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  res.sendFile(path.join(__dirname, 'public', 'account.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/admin/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-dashboard.html'));
});

// Admin panel is fully dynamic now.

app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

// Authentication routes
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;
    
    // Check if user already exists
    db.get('SELECT id FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (user) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert user
      db.run(
        'INSERT INTO users (email, password, first_name, last_name, phone) VALUES (?, ?, ?, ?, ?)',
        [email, hashedPassword, firstName, lastName, phone],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Registration failed' });
          }
          req.session.userId = this.lastID;
          req.session.firstName = firstName;
          res.json({ success: true, message: 'Registration successful' });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      req.session.userId = user.id;
      req.session.firstName = user.first_name;
      res.json({ success: true, message: 'Login successful', firstName: user.first_name });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true, message: 'Logged out successfully' });
});

app.get('/api/user', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json({
    authenticated: true,
    userId: req.session.userId,
    firstName: req.session.firstName,
    role: req.session.role
  });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { firstName, lastName, email, phone, subject, message } = req.body;
  db.run(
    'INSERT INTO contacts (first_name, last_name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?, ?)',
    [firstName, lastName, email, phone, subject, message],
    function(err) {
      if (err) {
        console.error('Error inserting contact submission:', err);
        return res.status(500).json({ error: 'Failed to submit contact request' });
      }
      res.json({ success: true, message: 'Message sent successfully' });
    }
  );
});

// Public GET routes for dynamic pages
app.get('/api/mentors', (req, res) => {
  db.all('SELECT * FROM mentors ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.get('/api/blogs', (req, res) => {
  db.all('SELECT * FROM blogs ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Mentorship booking
app.post('/api/book-session', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const { mentorName, exam_interest, dateTime, education_level, course_interest, questions } = req.body;
  const topic = `Exam: ${exam_interest || 'N/A'}, Level: ${education_level || 'N/A'}, Course: ${course_interest || 'N/A'}${questions ? ' | Qs: ' + questions : ''}`;

  db.run(
    'INSERT INTO mentorship_sessions (user_id, mentor_name, topic, date_time) VALUES (?, ?, ?, ?)',
    [req.session.userId, mentorName || 'Any Available Mentor', topic, dateTime],
    function(err) {
      if (err) {
        console.error('Booking insertion failed:', err);
        return res.status(500).json({ error: 'Booking failed' });
      }
      res.json({ success: true, message: 'Session booked successfully' });
    }
  );
});

// Save mentor
app.post('/api/save-mentor', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const { mentorName, expertise, rating, price } = req.body;
  db.run(
    'INSERT INTO saved_mentors (user_id, mentor_name, expertise, rating, price) VALUES (?, ?, ?, ?, ?)',
    [req.session.userId, mentorName, expertise, rating, price],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to save mentor' });
      }
      res.json({ success: true, message: 'Mentor saved successfully' });
    }
  );
});

// Get user data for account page
app.get('/api/account-data', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const userId = req.session.userId;
  
  db.all('SELECT * FROM mentorship_sessions WHERE user_id = ? ORDER BY date_time DESC LIMIT 3', [userId], (err, sessions) => {
    if (err) sessions = [];
    
    db.all('SELECT * FROM saved_mentors WHERE user_id = ? LIMIT 3', [userId], (err, mentors) => {
      if (err) mentors = [];
      
      db.all('SELECT * FROM downloads WHERE user_id = ? ORDER BY download_date DESC LIMIT 3', [userId], (err, downloads) => {
        if (err) downloads = [];
        
        res.json({
          firstName: req.session.firstName,
          sessions: sessions,
          savedMentors: mentors,
          downloads: downloads
        });
      });
    });
  });
});

// Login route
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send('Email and password are required');
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!user) {
      return res.status(401).send('Invalid email or password');
    }

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.error('Bcrypt error:', err);
        return res.status(500).send('Internal server error');
      }

      if (!isMatch) {
        return res.status(401).send('Invalid email or password');
      }

      req.session.userId = user.id;
      req.session.firstName = user.first_name;
      req.session.role = user.role;
      if (user.role === 'admin') {
        res.redirect('/admin/dashboard');
      } else {
        res.redirect('/account');
      }
    });
  });
});

// Logout route
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Session destruction error:', err);
      return res.status(500).send('Internal server error');
    }
    res.redirect('/login');
  });
});

// Admin middleware
function isAdmin(req, res, next) {
  if (req.session && req.session.userId && req.session.role === 'admin') {
    return next();
  }
  return res.status(403).send('Forbidden: Admins only');
}

// Admin routes
app.get('/admin/dashboard', isAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-dashboard.html'));
});

// CRUD for mentors (admin)
app.get('/api/admin/mentors', isAdmin, (req, res) => {
  db.all('SELECT * FROM mentors ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
app.post('/api/admin/add-mentor', isAdmin, (req, res) => {
  const { name, university, stream, location, tags } = req.body;
  db.run(`INSERT INTO mentors (name, university, stream, location, tags) VALUES (?, ?, ?, ?, ?)`,
    [name, university, stream, location, tags], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id: this.lastID });
    });
});
app.delete('/api/admin/mentor/:id', isAdmin, (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM mentors WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, changes: this.changes });
  });
});

// CRUD for blogs (admin)
app.get('/api/admin/blogs', isAdmin, (req, res) => {
  db.all('SELECT * FROM blogs ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
app.post('/api/admin/add-blog', isAdmin, (req, res) => {
  const { title, content, category } = req.body;
  const author = req.session.firstName || 'Admin';
  db.run(`INSERT INTO blogs (title, content, author, category) VALUES (?, ?, ?, ?)`,
    [title, content, author, category], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id: this.lastID });
    });
});
app.delete('/api/admin/blog/:id', isAdmin, (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM blogs WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, changes: this.changes });
  });
});

// Endpoint to fetch booking appointments with user details
app.get('/api/admin/bookings', isAdmin, (req, res) => {
  db.all(`
    SELECT ms.*, u.email as user_email, u.first_name as user_first, u.last_name as user_last 
    FROM mentorship_sessions ms
    LEFT JOIN users u ON ms.user_id = u.id
    ORDER BY ms.date_time DESC
  `, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Endpoint to fetch contact form submissions
app.get('/api/admin/contacts', isAdmin, (req, res) => {
  db.all('SELECT * FROM contacts ORDER BY submitted_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
