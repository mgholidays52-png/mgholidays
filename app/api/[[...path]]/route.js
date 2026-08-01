import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';

const uri = process.env.MONGO_URL;
const dbName = process.env.DB_NAME || 'mgholidays';
let cached = global._mongo;
if (!cached) cached = global._mongo = { conn: null, promise: null };

async function getDb() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) cached.promise = MongoClient.connect(uri).then((c) => c.db(dbName));
  cached.conn = await cached.promise;
  return cached.conn;
}

export async function GET(request, { params }) {
  const { path = [] } = (await params) || {};
  const route = Array.isArray(path) ? path.join('/') : path;

  if (!route) return NextResponse.json({ message: 'MG Holidays API' });

  if (route === 'enquiries') {
    try {
      const db = await getDb();
      const items = await db.collection('enquiries').find({}).sort({ createdAt: -1 }).limit(50).toArray();
      return NextResponse.json({ items });
    } catch (e) {
      return NextResponse.json({ error: 'db_error' }, { status: 500 });
    }
  }
  return NextResponse.json({ error: 'not_found' }, { status: 404 });
}

export async function POST(request, { params }) {
  const { path = [] } = (await params) || {};
  const route = Array.isArray(path) ? path.join('/') : path;

  if (route === 'enquiry') {
    try {
      const body = await request.json();
      const record = {
        id: uuidv4(),
        name: String(body.name || '').slice(0, 120),
        mobile: String(body.mobile || '').slice(0, 30),
        email: String(body.email || '').slice(0, 200),
        destination: String(body.destination || '').slice(0, 200),
        travelDate: String(body.travelDate || '').slice(0, 60),
        travellers: String(body.travellers || '').slice(0, 30),
        budget: String(body.budget || '').slice(0, 100),
        message: String(body.message || '').slice(0, 2000),
        createdAt: new Date().toISOString(),
        source: 'website',
      };
      if (!record.name || !record.mobile) {
        return NextResponse.json({ error: 'name_and_mobile_required' }, { status: 400 });
      }
      try {
        const db = await getDb();
        await db.collection('enquiries').insertOne(record);
      } catch (e) {
        console.warn('Mongo insert failed, continuing:', e?.message);
      }
      return NextResponse.json({ ok: true, id: record.id });
    } catch (e) {
      return NextResponse.json({ error: 'bad_request' }, { status: 400 });
    }
  }
  return NextResponse.json({ error: 'not_found' }, { status: 404 });
}
