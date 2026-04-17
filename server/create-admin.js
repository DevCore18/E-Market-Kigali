// Create admin user script
const User = require('./models/User');
const { hashPassword } = require('./utils/helpers');
const { sequelize } = require('./config/database');

async function createAdminUser() {
  try {
    await sequelize.sync();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ where: { email: 'admin@emarketkigali.com' } });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Email: admin@emarketkigali.com');
      console.log('Password: admin123');
      return;
    }

    // Create admin user
    const passwordHash = await hashPassword('admin123');

    const adminUser = await User.create({
      email: 'admin@emarketkigali.com',
      phone: '+250788123456',
      firstName: 'Admin',
      lastName: 'User',
      passwordHash,
      role: 'admin',
      loyaltyPoints: 0,
      isActive: true
    });

    console.log('✅ Admin user created successfully!');
    console.log('Email: admin@emarketkigali.com');
    console.log('Password: admin123');
    console.log('Role: admin');

  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await sequelize.close();
  }
}

createAdminUser();