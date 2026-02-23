const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Routes
const authRoutes = require('./modules/auth/auth.routes');
app.use('/auth', authRoutes);

// Swagger (optional)
try {
  const setupSwagger = require('./config/swegger');
  setupSwagger(app);
} catch (e) {
  // ignore if swagger not configured
}

app.get('/', (req, res) => res.json({ ok: true }));

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

module.exports = app;
