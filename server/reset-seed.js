const { sequelize } = require('./config/database');
const Product = require('./models/Product');
const sampleProducts = require('./sample-products');

async function resetAndSeedDatabase() {
  try {
    console.log('🌱 Resetting and seeding database with sample products...');

    // Sync database
    await sequelize.sync({ force: false });
    console.log('✓ Database synced');

    // Delete existing products
    const deletedCount = await Product.destroy({ where: {} });
    console.log(`✓ Deleted ${deletedCount} existing products`);

    // Add sample products
    const createdProducts = await Product.bulkCreate(sampleProducts);
    console.log(`✅ Successfully added ${createdProducts.length} products with images to database`);

    // Close connection
    await sequelize.close();
    console.log('🎉 Database reset and seeding completed!');

  } catch (error) {
    console.error('❌ Error resetting and seeding database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  resetAndSeedDatabase();
}

module.exports = resetAndSeedDatabase;