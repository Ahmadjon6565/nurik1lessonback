const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const User = require('./user.model');

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 MongoDB bilan ulanish
mongoose.connect('mongodb+srv://nurmuxammadbekp_db_user:Xe3bvCzqUiTooCnv@cluster0.tcolvb9.mongodb.net/')
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ Mongo error:", err));

/**s
 * 📌 Register yoki Login API
 * Agar fullname bo'yicha user mavjud bo'lsa — login tasdiqlanadi
 * Agar yo'q bo'lsa — yangi user yaratiladi
 */
app.post('/auth', async (req, res) => {
  const { fullname, age, isMarried } = req.body;

  try {
    let user = await User.findOne({ fullname });

    if (user) {
      // 🔑 User mavjud — login
      return res.status(200).json({
        message: `Xush kelibsiz, ${user.fullname}!`,
        user
      });
    }

    // 🆕 Yangi foydalanuvchini yaratish
    user = await User.create({ fullname, age, isMarried });
    return res.status(201).json({
      message: 'Yangi foydalanuvchi yaratildi!',
      user
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server ${PORT}-portda ishlayapti`));
