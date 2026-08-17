const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const db = require('./models');

const CATEGORIES = ['Objets', 'Appartements', 'Hotels & restaurants'];

const WORKS = [
	{ title: 'Abajour Tahina', category: 'Objets', file: 'abajour-tahina.png' },
	{ title: 'Structures Thermopolis', category: 'Objets', file: 'structures-thermopolis.png' },
	{ title: 'Appartement Paris V', category: 'Appartements', file: 'appartement-paris-v.png' },
	{ title: 'Villa "La Balisiere" - Port Louis', category: 'Appartements', file: 'la-balisiere.png' },
	{ title: 'Appartement Paris X', category: 'Appartements', file: 'appartement-paris-x.png' },
	{ title: 'Pavillon "Le coteau" - Cassis', category: 'Appartements', file: 'le-coteau-cassis.png' },
	{ title: 'Villa Ferneze - Isola d\'Elba', category: 'Appartements', file: 'villa-ferneze.png' },
	{ title: 'Appartement Paris XVIII', category: 'Appartements', file: 'appartement-paris-xviii.png' },
	{ title: 'Restaurant Sushisen - Londres', category: 'Hotels & restaurants', file: 'restaurant-sushisen-londres.png' },
	{ title: 'Bar "Lullaby" - Paris', category: 'Hotels & restaurants', file: 'bar-lullaby-paris.png' },
	{ title: 'Hotel First Arte - New Delhi', category: 'Hotels & restaurants', file: 'hotel-first-arte-new-delhi.png' },
];

const getBaseUrl = () => process.env.RENDER_EXTERNAL_URL || process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5678}`;

async function seed() {
	const categoriesByName = {};
	for (const name of CATEGORIES) {
		const [category] = await db.categories.findOrCreate({ where: { name } });
		categoriesByName[name] = category;
	}

	const adminEmail = process.env.ADMIN_EMAIL || 'sophie.bluel@test.tld';
	const [admin] = await db.users.findOrCreate({
		where: { email: adminEmail },
		defaults: { password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'S0phie', 10) },
	});

	const worksCount = await db.works.count();
	if (worksCount > 0) return;

	const baseUrl = getBaseUrl();
	const seedImagesDir = path.join(__dirname, 'seed-images');
	const imagesDir = path.join(__dirname, 'images');

	for (const work of WORKS) {
		const source = path.join(seedImagesDir, work.file);
		const destination = path.join(imagesDir, work.file);
		if (!fs.existsSync(destination)) {
			fs.copyFileSync(source, destination);
		}

		await db.works.create({
			title: work.title,
			imageUrl: `${baseUrl}/images/${work.file}`,
			categoryId: categoriesByName[work.category].id,
			userId: admin.id,
		});
	}

	console.log(`Seed: ${WORKS.length} projets de démonstration créés.`);
}

module.exports = seed;
