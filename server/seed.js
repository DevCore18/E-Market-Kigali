const { sequelize } = require('./config/database');
const Product = require('./models/Product');
const sampleProducts = require('./sample-products');

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database with sample products...');

    // Sync database
    await sequelize.sync({ force: false }); // Don't force recreate tables
    console.log('✓ Database synced');

    // Check if products already exist
    const existingProducts = await Product.count();
    if (existingProducts > 0) {
      console.log('⚠️  Products already exist in database. Skipping seed.');
      return;
    }

    // Add sample products
    await Product.bulkCreate(sampleProducts);
    console.log(`✅ Successfully added ${sampleProducts.length} products to database`);

    // Close connection
    await sequelize.close();
    console.log('🎉 Database seeding completed!');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;