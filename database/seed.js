require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User } = require('../models');

async function seedAdmin() {
  try {
    await sequelize.authenticate();
    const email = 'admin@pasjahit.id';
    const passwordHash = await bcrypt.hash('Admin123!', 10);

    const [user, created] = await User.findOrCreate({
      where: { email },
      defaults: {
        name: 'Admin PasJahit',
        email,
        password_hash: passwordHash,
        role: 'admin'
      }
    });

    if (created) {
      console.log(`Seeding admin selesai: ${user.email} / Admin123!`);
    } else {
      console.log(`Akun admin sudah ada: ${user.email}`);
    }
  } catch (err) {
    console.error('Gagal melakukan seeding:', err);
  } finally {
    await sequelize.close();
  }
}

seedAdmin();