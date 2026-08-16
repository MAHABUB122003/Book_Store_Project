/**
 * Admin credential helper.
 *
 * Usage (from the backend folder):
 *   node scripts/reset-admin.js                       -> list existing admins
 *   node scripts/reset-admin.js <username> <password> -> create/update an admin
 *
 * Examples:
 *   node scripts/reset-admin.js admin secret123
 *   node scripts/reset-admin.js admin123 admin123
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/users/user.model');

const [username, password] = process.argv.slice(2);

async function listAdmins() {
    const admins = await User.find({ role: 'admin' })
        .select('username email createdAt')
        .sort({ createdAt: 1 })
        .lean();
    if (admins.length === 0) {
        console.log('No admin users found. Create one with:');
        console.log('  node scripts/reset-admin.js <username> <password>');
        return;
    }
    console.log('Existing admins:');
    admins.forEach((a) => {
        console.log(`  - ${a.username}  (${a.email || 'no email'})  created ${a.createdAt?.toISOString?.() || a.createdAt}`);
    });
}

async function upsertAdmin() {
    let admin = await User.findOne({ username });
    if (admin) {
        admin.password = password;
        await admin.save();
        console.log(`Updated password for admin "${username}".`);
    } else {
        admin = new User({ username, password, role: 'admin' });
        await admin.save();
        console.log(`Created admin "${username}".`);
    }
    console.log('You can now log in at the admin panel with:');
    console.log(`  Username: ${username}`);
    console.log(`  Password: ${password}`);
}

async function main() {
    await mongoose.connect(process.env.DB_URL);
    console.log('Connected to MongoDB.');
    if (!username || !password) {
        await listAdmins();
    } else {
        await upsertAdmin();
    }
    await mongoose.disconnect();
    console.log('Done.');
}

main().catch((err) => {
    console.error('Failed:', err.message);
    process.exit(1);
});
