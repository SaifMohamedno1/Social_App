// db.connection.ts
import mongoose from "mongoose";

export async function dbconnection() {
  try {
    // استخدم MONGO_URI بدلاً من DB_URL_local
    const uri = process.env.MONGO_URI;

    if (!uri) {
      // إضافة تحقق لضمان وجود المتغير
      throw new Error("MONGO_URI is not defined in environment variables.");
    }

    await mongoose.connect(uri); // لا تحتاج لـ 'as string' إذا كان هناك تحقق
    console.log(" Database connected");
  } catch (error) {
    // سيتم عرض رسالة الخطأ الجديدة إذا لم يتم العثور على MONGO_URI
    console.log(" Database connection error:", error);
  }
}