const fs = require('fs');
const mongoose = require('mongoose');
const Trip = require('./app_server/models/travlr');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

mongoose.connect(dbURI);

const seedDB = async () => {
    try {
        const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

        await Trip.deleteMany({});
        await Trip.insertMany(trips);

        console.log('Database seeded successfully!');
        console.log(`${trips.length} trips inserted.`);
    } catch (err) {
        console.error('Error seeding database:', err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();