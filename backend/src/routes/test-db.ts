import dotenv from 'dotenv';
import path from 'path';
import { existsSync } from 'fs';

// Load environment variables from .env (in project root)
const envPath = path.resolve(__dirname, '../../../.env');

if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
  console.log(`✅ Loaded .env from: ${envPath}\n`);
} else {
  console.warn(`⚠️  .env not found at expected path: ${envPath}`);
  dotenv.config(); // Try current directory
}

const testMongoConnection = async () => {
  const mongoUri = process.env.MONGO_URI;
  
  console.log('\n🔍 MongoDB Connection Diagnostic Tool\n');
  console.log('━'.repeat(50));
  
  // Check if MONGO_URI is set
  if (!mongoUri) {
    console.error('❌ ERROR: MONGO_URI is not set in .env file');
    console.log('\nTo fix:');
    console.log('1. Open .env file');
    console.log('2. Add your MongoDB connection string:');
    console.log('   MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname');
    process.exit(1);
  }
  
  console.log('✅ MONGO_URI is configured');
  console.log(`📍 Connection String: ${mongoUri.substring(0, 50)}...`);
  
  // Check if it's a local or Atlas connection
  const isLocal = mongoUri.includes('localhost') || mongoUri.includes('127.0.0.1');
  const isAtlas = mongoUri.includes('mongodb+srv');
  
  if (isLocal) {
    console.log('🏠 Local MongoDB detected');
    console.log('\nTo use local MongoDB:');
    console.log('1. Install MongoDB Community: https://docs.mongodb.com/manual/installation/');
    console.log('2. Start MongoDB service: `mongod` or `net start MongoDB` (Windows)');
    console.log('3. Then run: npm run seed');
  } else if (isAtlas) {
    console.log('☁️  MongoDB Atlas (Cloud) detected');
    console.log('\nTo fix MongoDB Atlas connection issues:');
    console.log('1. Check IP Whitelist in Atlas:');
    console.log('   - Go to: https://cloud.mongodb.com/');
    console.log('   - Select your cluster');
    console.log('   - Network Access → Add IP Address');
    console.log('   - Add your current IP: 0.0.0.0/0 (allow all, for dev only)');
    console.log('\n2. Verify credentials:');
    console.log('   - Username and password are correct');
    console.log('   - No special characters need escaping in URI');
    console.log('\n3. Check connection string format:');
    console.log('   - Should be: mongodb+srv://user:password@cluster.mongodb.net/dbname');
  }
  
  // Try to connect
  console.log('\n⏳ Attempting connection...');
  console.log('━'.repeat(50));
  
  try {
    const mongoose = require('mongoose');
    const conn = mongoose.createConnection(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });
    
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Connection timeout (5s)'));
      }, 5000);
      
      conn.once('connected', () => {
        clearTimeout(timeout);
        resolve(true);
      });
      
      conn.once('error', (err: any) => {
        clearTimeout(timeout);
        reject(err);
      });
    });
    
    console.log('✅ MongoDB connection successful!\n');
    console.log('You can now run: npm run seed\n');
    process.exit(0);
    
  } catch (error: any) {
    console.error('❌ MongoDB connection failed');
    console.error(`\nError: ${error.message}\n`);
    
    if (error.message.includes('ECONNREFUSED')) {
      if (isLocal) {
        console.log('💡 Local MongoDB is not running');
        console.log('   Start MongoDB: mongod');
      }
    } else if (error.message.includes('authentication') || error.message.includes('unauthorized')) {
      console.log('💡 Authentication failed - check your username/password');
    } else if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
      console.log('💡 Host not found - check your connection string');
    } else if (error.message.includes('timeout')) {
      if (isAtlas) {
        console.log('💡 Connection timeout - your IP may not be whitelisted');
        console.log('   Go to: https://cloud.mongodb.com/');
        console.log('   Add your IP in Network Access section');
      }
    }
    
    console.log('\n━'.repeat(50));
    console.log('Troubleshooting steps:');
    console.log('1. Verify MONGO_URI in .env file');
    console.log('2. For Atlas: Whitelist your IP address');
    console.log('3. For Local: Ensure MongoDB service is running');
    console.log('4. Check your internet connection');
    console.log('5. Try again: npm run test-db\n');
    
    process.exit(1);
  }
};

testMongoConnection();
