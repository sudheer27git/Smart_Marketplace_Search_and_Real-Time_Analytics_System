import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import Event from './models/Event.js';
import { fingerprint } from './utils/algorithms.js';
const here = path.dirname(fileURLToPath(import.meta.url));
async function load(name) { return JSON.parse(await readFile(path.join(here, '../data', name), 'utf8')); }
try {
  await connectDB();
  const products = await load('products_1000.json');
  const events = await load('events_sample.json');
  await Product.deleteMany({});
  await Event.deleteMany({});
  await Product.insertMany(products.map(p => ({ ...p, fingerprint: fingerprint(p.description, 16) })));
  await Event.insertMany(events.map(e => ({ ...e, timestamp: new Date(e.timestamp) })));
  console.log(`Seed complete: ${products.length} products and ${events.length} events.`);
} catch (error) { console.error(error); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
