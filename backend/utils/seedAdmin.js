import Admin from '../models/Admin.js';

const seedAdmin = async () => {
    try {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;
        if (!email || !password) return;

        let admin = await Admin.findOne({ email });
        if (!admin) {
            await Admin.create({ email, password });
            console.log(`Admin account created for ${email}`);
        } else {
            admin.password = password;
            await admin.save();
            console.log(`Admin credentials updated for ${email}`);
        }
    } catch (error) {
        console.error('Admin seed error:', error.message);
    }
};

export default seedAdmin;
