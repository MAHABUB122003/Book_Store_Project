/**
 * Seed the full book catalog (56 books) into MongoDB.
 *
 * Usage (from the backend folder):
 *   node scripts/seed-books.js
 *
 * Skips any book whose title already exists, so it is safe to re-run.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('../src/books/book.model');

const newBooks = [
    // ===== Original catalog =====
    {
        title: "How to Grow Your Online Store",
        description: "Learn the best strategies to grow your online store in today's competitive market.",
        category: "business", trending: true,
        coverImage: "book-1.png", oldPrice: 29.99, newPrice: 19.99,
    },
    {
        title: "Top 10 Fiction Books This Year",
        description: "A curated list of the best fiction books that are trending this year.",
        category: "fiction", trending: true,
        coverImage: "book-2.png", oldPrice: 24.99, newPrice: 14.99,
    },
    {
        title: "Mastering SEO in 2024",
        description: "Tips and tricks to boost your SEO and rank higher on search engines.",
        category: "marketing", trending: true,
        coverImage: "book-3.png", oldPrice: 39.99, newPrice: 29.99,
    },
    {
        title: "Best eCommerce Platforms",
        description: "A comprehensive guide on choosing the best eCommerce platforms for 2024.",
        category: "business", trending: false,
        coverImage: "book-4.png", oldPrice: 49.99, newPrice: 39.99,
    },
    {
        title: "Non-Fiction Reads You Must Try",
        description: "Our top picks for non-fiction books to add to your reading list.",
        category: "fiction", trending: true,
        coverImage: "book-5.png", oldPrice: 19.99, newPrice: 9.99,
    },
    {
        title: "Ultimate Guide to Digital Marketing",
        description: "A complete guide to digital marketing strategies for 2024.",
        category: "marketing", trending: false,
        coverImage: "book-6.png", oldPrice: 44.99, newPrice: 34.99,
    },
    {
        title: "The First Days",
        description: "Katie is driving to work one beautiful day when a dead man jumps into her car and tries to eat her. That same morning, Jenni opens a bedroom door to find her husband devouring their toddler son.",
        category: "horror", trending: true,
        coverImage: "book-7.png", oldPrice: 59.99, newPrice: 49.99,
    },
    {
        title: "The Hunger Games",
        description: "Could you survive on your own in the wild, with everyone out to make sure you don't live to see the morning?",
        category: "fiction", trending: true,
        coverImage: "book-8.png", oldPrice: 21.99, newPrice: 16.99,
    },
    {
        title: "Harry Potter and the Order of the Phoenix",
        description: "Harry Potter is about to start his fifth year at Hogwarts School of Witchcraft and Wizardry. Unlike most schoolboys, Harry never enjoys his summer holidays.",
        category: "adventure", trending: false,
        coverImage: "book-9.png", oldPrice: 27.99, newPrice: 18.99,
    },
    {
        title: "Pride and Prejudice",
        description: "The romantic clash between the opinionated Elizabeth and her proud beau, Mr. Darcy, is a splendid performance of civilized sparring.",
        category: "fiction", trending: true,
        coverImage: "book-10.png", oldPrice: 14.99, newPrice: 10.99,
    },
    {
        title: "To Kill a Mockingbird",
        description: "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it. It became both an instant bestseller and a critical success.",
        category: "fiction", trending: true,
        coverImage: "book-11.png", oldPrice: 32.99, newPrice: 25.99,
    },
    {
        title: "The Fault in Our Stars",
        description: "Despite the tumor-shrinking medical miracle that has bought her a few years, Hazel has never been anything but terminal, her final chapter inscribed upon diagnosis.",
        category: "fiction", trending: true,
        coverImage: "book-12.png", oldPrice: 19.99, newPrice: 9.99,
    },
    {
        title: "The Picture of Dorian Gray",
        description: "Oscar Wilde's only novel is the dreamlike story of a young man who sells his soul for eternal youth and beauty.",
        category: "horror", trending: true,
        coverImage: "book-13.png", oldPrice: 26.99, newPrice: 21.99,
    },
    {
        title: "The Giving Tree",
        description: "'Once there was a tree...and she loved a little boy.' So begins a story of unforgettable perception, beautifully written and illustrated by the gifted and versatile Shel Silverstein.",
        category: "fiction", trending: false,
        coverImage: "book-14.png", oldPrice: 34.99, newPrice: 24.99,
    },
    {
        title: "Gone with the Wind",
        description: "Scarlett O'Hara, the beautiful, spoiled daughter of a well-to-do Georgia plantation owner, must use every means at her disposal to claw her way out of the poverty she finds herself in after Sherman's March to the Sea.",
        category: "fiction", trending: false,
        coverImage: "book-15.png", oldPrice: 22.99, newPrice: 12.99,
    },
    {
        title: "The Lightning Thief",
        description: "Percy Jackson is a good kid, but he can't seem to focus on his schoolwork or control his temper. And lately, being away at boarding school is only getting worse.",
        category: "fiction", trending: false,
        coverImage: "book-16.png", oldPrice: 24.99, newPrice: 19.99,
    },
    {
        title: "Alice's Adventures in Wonderland",
        description: "When Alice sees a white rabbit take a watch out of its waistcoat pocket she decides to follow it, and a sequence of most unusual events is set in motion.",
        category: "adventure", trending: true,
        coverImage: "book-17.png", oldPrice: 49.99, newPrice: 39.99,
    },
    {
        title: "Divergent",
        description: "On an appointed day of every year, all sixteen-year-olds must select the faction to which they will devote the rest of their lives. For Beatrice, the decision is between staying with her family and being who she really is.",
        category: "fiction", trending: true,
        coverImage: "book-18.png", oldPrice: 18.99, newPrice: 12.99,
    },
    {
        title: "The Alchemist",
        description: "Paulo Coelho's masterpiece tells the mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.",
        category: "adventure", trending: true,
        coverImage: "book-19.png", oldPrice: 35.99, newPrice: 27.99,
    },
    {
        title: "Four Thousand Weeks",
        description: "Nobody needs to be told there isn't enough time. We're obsessed with our lengthening to-do lists, overfilled inboxes, work-life balance, and ceaseless battle against distraction.",
        category: "business", trending: false,
        coverImage: "book-20.png", oldPrice: 24.99, newPrice: 14.99,
    },

    // ===== Technology =====
    {
        title: "Clean Architecture",
        description: "Martin's landmark guide to software design explains how to keep your codebase independent of frameworks, UI, and databases so that every layer of your application stays maintainable and testable.",
        category: "technology", trending: true,
        coverImage: "book-21.png", oldPrice: 44.99, newPrice: 34.99,
    },
    {
        title: "Refactoring",
        description: "Improving the Design of Existing Code teaches you how to safely restructure your software — one behavior-preserving step at a time — so your systems stay clean and easy to change.",
        category: "technology", trending: true,
        coverImage: "book-22.png", oldPrice: 39.99, newPrice: 29.99,
    },
    {
        title: "Cracking the Coding Interview",
        description: "The definitive prep guide for software engineering interviews, packed with 189 real questions and answers plus insider tips on strategy, resumes, and negotiation.",
        category: "technology", trending: true,
        coverImage: "book-23.png", oldPrice: 35.99, newPrice: 26.99,
    },
    {
        title: "Designing Data-Intensive Applications",
        description: "Kleppmann's deep dive into the principles that underpin reliable, scalable, and maintainable data systems — from replication and partitioning to stream processing.",
        category: "technology", trending: false,
        coverImage: "book-24.png", oldPrice: 49.99, newPrice: 39.99,
    },
    {
        title: "The Phoenix Project",
        description: "A business novel about IT, DevOps, and helping your company win — the story of an overwhelmed IT manager who must rescue a failing project from disaster.",
        category: "technology", trending: true,
        coverImage: "book-25.png", oldPrice: 24.99, newPrice: 17.99,
    },
    {
        title: "JavaScript: The Good Parts",
        description: "Douglas Crockford distills JavaScript down to its essential, most robust features — the definitive guide for writing clean, effective code in the world's most popular language.",
        category: "technology", trending: false,
        coverImage: "book-26.png", oldPrice: 19.99, newPrice: 13.99,
    },
    {
        title: "Design Patterns",
        description: "The classic Gang of Four reference cataloging reusable solutions to recurring software design problems — the foundation of modern object-oriented programming.",
        category: "technology", trending: false,
        coverImage: "book-27.png", oldPrice: 42.99, newPrice: 33.99,
    },
    {
        title: "Site Reliability Engineering",
        description: "The Google SRE book reveals how the world's largest internet service runs production systems at scale — a must-read for anyone who runs or builds reliable software.",
        category: "technology", trending: true,
        coverImage: "book-28.png", oldPrice: 47.99, newPrice: 37.99,
    },

    // ===== Business =====
    {
        title: "The 7 Habits of Highly Effective People",
        description: "Stephen Covey's timeless framework for personal and professional effectiveness — align your life around principles and learn the habits that drive lasting success.",
        category: "business", trending: true,
        coverImage: "book-29.png", oldPrice: 28.99, newPrice: 21.99,
    },
    {
        title: "Think and Grow Rich",
        description: "Napoleon Hill's all-time bestseller distills the philosophy of wealth creation into thirteen steps — the foundational text of modern personal success literature.",
        category: "business", trending: true,
        coverImage: "book-30.png", oldPrice: 16.99, newPrice: 11.99,
    },
    {
        title: "The E-Myth Revisited",
        description: "Michael Gerber explains why most small businesses don't work and what to do about it — a practical guide to working on your business, not just in it.",
        category: "business", trending: false,
        coverImage: "book-31.png", oldPrice: 25.99, newPrice: 18.99,
    },
    {
        title: "Influence: The Psychology of Persuasion",
        description: "Robert Cialdini reveals the six universal principles of persuasion and how to use them honestly — and defend yourself against those who abuse them.",
        category: "business", trending: true,
        coverImage: "book-32.png", oldPrice: 30.99, newPrice: 22.99,
    },
    {
        title: "The Richest Man in Babylon",
        description: "Ancient parables that teach the timeless laws of money — save a portion of what you earn, invest wisely, and grow your wealth through disciplined habits.",
        category: "business", trending: false,
        coverImage: "book-33.png", oldPrice: 14.99, newPrice: 9.99,
    },
    {
        title: "The Power of Habit",
        description: "Charles Duhigg explores the science behind why habits exist and how they can be changed — a fascinating journey into the brain's routines and how to master them.",
        category: "business", trending: true,
        coverImage: "book-34.png", oldPrice: 27.99, newPrice: 19.99,
    },
    {
        title: "Start with Why",
        description: "Simon Sinek shows how the world's most inspiring leaders think, act, and communicate the same way — by starting with why — and how you can too.",
        category: "business", trending: true,
        coverImage: "book-35.png", oldPrice: 29.99, newPrice: 22.99,
    },

    // ===== Fiction =====
    {
        title: "The Catcher in the Rye",
        description: "Holden Caulfield's unforgettable voice narrates a few disaffected days in New York City — a landmark novel about alienation, identity, and growing up.",
        category: "fiction", trending: true,
        coverImage: "book-36.png", oldPrice: 21.99, newPrice: 15.99,
    },
    {
        title: "Lord of the Flies",
        description: "A group of schoolboys stranded on a desert island descends into savagery — William Golding's chilling allegory about the dark heart of human nature.",
        category: "fiction", trending: true,
        coverImage: "book-37.png", oldPrice: 18.99, newPrice: 12.99,
    },
    {
        title: "Animal Farm",
        description: "Orwell's devastating satire of revolution and power, told through the animals who overthrow their farmer only to trade one tyranny for another.",
        category: "fiction", trending: true,
        coverImage: "book-38.png", oldPrice: 15.99, newPrice: 10.99,
    },
    {
        title: "Brave New World",
        description: "Aldous Huxley's dystopian vision of a perfect, pleasure-driven society where individuality has been engineered away — as provocative today as ever.",
        category: "fiction", trending: false,
        coverImage: "book-39.png", oldPrice: 20.99, newPrice: 14.99,
    },
    {
        title: "Jane Eyre",
        description: "Charlotte Brontë's masterpiece of love, independence, and moral strength — the orphan Jane Eyre's journey from a bleak childhood to fierce self-possession.",
        category: "fiction", trending: true,
        coverImage: "book-40.png", oldPrice: 23.99, newPrice: 17.99,
    },
    {
        title: "Moby Dick",
        description: "Captain Ahab's obsessive hunt for the white whale powers Melville's epic novel of obsession, fate, and the boundless sea.",
        category: "fiction", trending: false,
        coverImage: "book-41.png", oldPrice: 26.99, newPrice: 19.99,
    },
    {
        title: "Wuthering Heights",
        description: "Emily Brontë's only novel — a sweeping, haunting saga of passion and vengeance across the moors of Yorkshire that defies every convention of its age.",
        category: "fiction", trending: true,
        coverImage: "book-42.png", oldPrice: 22.99, newPrice: 16.99,
    },
    {
        title: "Little Women",
        description: "Louisa May Alcott's beloved classic follows the four March sisters through love, loss, and ambition — a warm and enduring portrait of family life.",
        category: "fiction", trending: false,
        coverImage: "book-43.png", oldPrice: 24.99, newPrice: 18.99,
    },

    // ===== Horror =====
    {
        title: "It",
        description: "Stephen King's terrifying epic about a shape-shifting monster that haunts the sewers of Derry — and the seven friends who must confront it, decades later.",
        category: "horror", trending: true,
        coverImage: "book-44.png", oldPrice: 32.99, newPrice: 24.99,
    },
    {
        title: "The Haunting of Hill House",
        description: "Shirley Jackson's masterpiece of psychological terror — four strangers enter a house that knows what they fear, and it will not let them go.",
        category: "horror", trending: true,
        coverImage: "book-45.png", oldPrice: 25.99, newPrice: 18.99,
    },
    {
        title: "Pet Sematary",
        description: "When the Creed family moves to rural Maine, they discover a burial ground with a terrible power — and the road to the other side is paved with heartbreak.",
        category: "horror", trending: true,
        coverImage: "book-46.png", oldPrice: 31.99, newPrice: 23.99,
    },
    {
        title: "The Stand",
        description: "Stephen King's apocalyptic magnum opus — the survivors of a global plague must choose between good and evil in a ravaged America.",
        category: "horror", trending: false,
        coverImage: "book-47.png", oldPrice: 34.99, newPrice: 26.99,
    },
    {
        title: "The Silence of the Lambs",
        description: "FBI trainee Clarice Starling enlists the help of the brilliant, monstrous Hannibal Lecter to catch a serial killer — a modern horror classic.",
        category: "horror", trending: true,
        coverImage: "book-48.png", oldPrice: 28.99, newPrice: 21.99,
    },
    {
        title: "The Exorcist",
        description: "William Peter Blatty's terrifying novel of possession and faith that shocked the world — the ultimate battle between good and evil in a child's bedroom.",
        category: "horror", trending: false,
        coverImage: "book-49.png", oldPrice: 27.99, newPrice: 20.99,
    },

    // ===== Adventure =====
    {
        title: "Journey to the Center of the Earth",
        description: "Jules Verne's thrilling expedition plunges a professor and his nephew through a volcano into a prehistoric world beneath the Earth's crust.",
        category: "adventure", trending: true,
        coverImage: "book-50.png", oldPrice: 17.99, newPrice: 12.99,
    },
    {
        title: "The Lost World",
        description: "Arthur Conan Doyle's classic of high adventure — Professor Challenger leads an expedition to a remote plateau where dinosaurs still roam.",
        category: "adventure", trending: true,
        coverImage: "book-51.png", oldPrice: 19.99, newPrice: 13.99,
    },
    {
        title: "Around the World in 80 Days",
        description: "Phileas Fogg bets his fortune that he can circle the globe in just eighty days — Jules Verne's breathless race against the clock.",
        category: "adventure", trending: false,
        coverImage: "book-52.png", oldPrice: 18.99, newPrice: 13.99,
    },
    {
        title: "The Count of Monte Cristo",
        description: "Alexandre Dumas's epic tale of betrayal and revenge — Edmond Dantès escapes imprisonment and returns as a mysterious count to settle scores.",
        category: "adventure", trending: true,
        coverImage: "book-53.png", oldPrice: 29.99, newPrice: 22.99,
    },
    {
        title: "The Thirty-Nine Steps",
        description: "John Buchan's ingenious spy thriller — a man on the run races across Britain carrying a secret that could change the fate of a continent.",
        category: "adventure", trending: false,
        coverImage: "book-54.png", oldPrice: 16.99, newPrice: 11.99,
    },
    {
        title: "Robinson Crusoe",
        description: "Shipwrecked and alone, Crusoe survives twenty-eight years on a desert island — Daniel Defoe's pioneering novel of solitude and resourcefulness.",
        category: "adventure", trending: true,
        coverImage: "book-55.png", oldPrice: 20.99, newPrice: 14.99,
    },
    {
        title: "The Time Machine",
        description: "H.G. Wells's groundbreaking tale of a Victorian inventor who hurtles hundreds of thousands of years into the future — and into the twilight of humanity.",
        category: "adventure", trending: true,
        coverImage: "book-56.png", oldPrice: 18.99, newPrice: 12.99,
    },

    // ===== Islamic =====
    {
        title: "The Clear Quran",
        description: "Mustafa Khattab's acclaimed English translation of the Quran, written in clear, accessible modern English with helpful footnotes that make the message easy to understand.",
        category: "islamic", trending: true,
        coverImage: "book-57.png", oldPrice: 29.99, newPrice: 22.99,
    },
    {
        title: "The Holy Quran",
        description: "The complete English translation of the Holy Quran — the central religious text of Islam — presented in a faithful, readable rendering for both Muslims and non-Muslims.",
        category: "islamic", trending: true,
        coverImage: "book-58.png", oldPrice: 24.99, newPrice: 18.99,
    },
    {
        title: "The Sealed Nectar",
        description: "Ar-Raheeq Al-Makhtum — the award-winning biography of Prophet Muhammad (peace be upon him), tracing his life from birth in Makkah to the final days in Madinah.",
        category: "islamic", trending: true,
        coverImage: "book-59.png", oldPrice: 34.99, newPrice: 26.99,
    },
    {
        title: "The Alchemy of Happiness",
        description: "Imam al-Ghazali's timeless spiritual masterpiece on the quest for the soul — how to know oneself, know God, and find lasting contentment through faith.",
        category: "islamic", trending: false,
        coverImage: "book-60.png", oldPrice: 19.99, newPrice: 14.99,
    },
    {
        title: "Muhammad: His Life Based on the Earliest Sources",
        description: "Martin Lings's celebrated biography of the Prophet Muhammad, composed from the earliest Arabic sources and acclaimed as a masterpiece of scholarship and prose.",
        category: "islamic", trending: true,
        coverImage: "book-61.png", oldPrice: 31.99, newPrice: 24.99,
    },
    {
        title: "The Message of the Quran",
        description: "Muhammad Asad's monumental English translation and commentary of the Quran, blending classical scholarship with modern insight in rich, flowing prose.",
        category: "islamic", trending: false,
        coverImage: "book-62.png", oldPrice: 39.99, newPrice: 30.99,
    },
    {
        title: "No god but God",
        description: "Reza Aslan's eloquent introduction to Islam — the origins of the faith, the life of the Prophet, and the ongoing struggle to define its legacy in a modern world.",
        category: "islamic", trending: true,
        coverImage: "book-63.png", oldPrice: 22.99, newPrice: 16.99,
    },
    {
        title: "Islam: A Short History",
        description: "Karen Armstrong's concise, brilliant account of fourteen centuries of Islam — its history, its prophets, its triumphs, and its ongoing relationship with the modern West.",
        category: "islamic", trending: false,
        coverImage: "book-64.png", oldPrice: 20.99, newPrice: 15.99,
    },
    {
        title: "Destiny Disrupted",
        description: "Tamim Ansary's sweeping narrative of world history from a Muslim perspective — a thousand years of faith, empire, and transformation, told with wit and clarity.",
        category: "islamic", trending: false,
        coverImage: "book-65.png", oldPrice: 27.99, newPrice: 20.99,
    },
    {
        title: "The Forty Hadith of Imam Nawawi",
        description: "Forty essential sayings of Prophet Muhammad compiled by Imam al-Nawawi — the foundational collection that summarizes the core teachings of the faith.",
        category: "islamic", trending: true,
        coverImage: "book-66.png", oldPrice: 17.99, newPrice: 12.99,
    },
    {
        title: "Purification of the Soul",
        description: "A compilation of Quranic verses and Prophetic sayings on spiritual purification (tazkiyah), with practical guidance from the early scholars on healing the heart.",
        category: "islamic", trending: false,
        coverImage: "book-67.png", oldPrice: 18.99, newPrice: 13.99,
    },
    {
        title: "Fortress of the Muslim",
        description: "Hisnul Muslim — a pocket treasury of authentic supplications from the Quran and Sunnah for every moment of the day, from waking to sleeping and beyond.",
        category: "islamic", trending: true,
        coverImage: "book-68.png", oldPrice: 12.99, newPrice: 8.99,
    },
    {
        title: "Secrets of Divine Love",
        description: "A. Helwa's bestselling spiritual journey into the heart of Islam — an invitation to experience the love, mercy, and light of the Divine through the Quran and Sufi wisdom.",
        category: "islamic", trending: true,
        coverImage: "book-69.png", oldPrice: 26.99, newPrice: 19.99,
    },
    {
        title: "Revive Your Heart",
        description: "Nouman Ali Khan's warm, practical reflections on the Quran and everyday life — a gentle call to reconnect your heart with Allah in the modern age.",
        category: "islamic", trending: true,
        coverImage: "book-70.png", oldPrice: 23.99, newPrice: 17.99,
    },
    {
        title: "In the Shade of the Quran",
        description: "Sayyid Qutb's celebrated multi-volume commentary (tafsir) of the Quran, offering deep spiritual insight and an inspiring vision of the Islamic worldview.",
        category: "islamic", trending: false,
        coverImage: "book-71.png", oldPrice: 36.99, newPrice: 28.99,
    },
    {
        title: "Tafsir Ibn Kathir",
        description: "The most widely read commentary of the Quran in the English-speaking world — Ibn Kathir's classic explanation of every verse, grounded in authentic narrations.",
        category: "islamic", trending: false,
        coverImage: "book-72.png", oldPrice: 42.99, newPrice: 33.99,
    },
    {
        title: "Stories of the Prophets",
        description: "Ibn Kathir's classic collection of the lives of the prophets — from Adam to Jesus — a moving account of faith, patience, and the mercy of Allah throughout history.",
        category: "islamic", trending: true,
        coverImage: "book-73.png", oldPrice: 28.99, newPrice: 21.99,
    },
    {
        title: "The Book of Assistance",
        description: "Imam al-Haddad's luminous spiritual guide, cherished for centuries across the Islamic world for its practical path to devotion, humility, and nearness to God.",
        category: "islamic", trending: false,
        coverImage: "book-74.png", oldPrice: 21.99, newPrice: 15.99,
    },
    {
        title: "Al-Muwatta",
        description: "Imam Malik's Al-Muwatta — one of the earliest and most revered compilations of hadith and Islamic law, the foundational text of the Maliki school.",
        category: "islamic", trending: false,
        coverImage: "book-75.png", oldPrice: 33.99, newPrice: 25.99,
    },
    {
        title: "The Productive Muslim",
        description: "Mohammed Faris's bestselling guide to productive living — practical steps to align your work and worship, managing time, energy, and purpose as a modern Muslim.",
        category: "islamic", trending: true,
        coverImage: "book-76.png", oldPrice: 22.99, newPrice: 16.99,
    },
];

async function main() {
    await mongoose.connect(process.env.DB_URL);
    console.log('Connected to MongoDB.');

    const existingTitles = new Set(
        (await Book.find({}, 'title').lean()).map((b) => b.title.toLowerCase())
    );

    const toInsert = newBooks.filter((b) => !existingTitles.has(b.title.toLowerCase()));
    if (toInsert.length === 0) {
        console.log('All titles already exist. Nothing to insert.');
    } else {
        await Book.insertMany(toInsert);
        console.log(`Inserted ${toInsert.length} new books.`);
    }

    const total = await Book.countDocuments();
    console.log(`Total books in store now: ${total}`);

    await mongoose.disconnect();
    console.log('Done.');
}

main().catch((err) => {
    console.error('Failed:', err.message);
    process.exit(1);
});
