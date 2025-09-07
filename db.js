const mongoose = require('mongoose');

const mongoURI = "mongodb+srv://mallikrajanna83_db:MySecurePass123@hybridlearningcluster.q6gyttq.mongodb.net/hybridlearningdb?retryWrites=true&w=majority";

mongoose.connect(mongoURI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));
