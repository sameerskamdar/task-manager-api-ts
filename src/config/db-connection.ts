import mongoose from 'mongoose';

const connectionURL = 'mongodb://localhost:27017/task-manager-api';

const connectdb = async () => {
  try {
    await mongoose.connect(connectionURL);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};

export default connectdb;
