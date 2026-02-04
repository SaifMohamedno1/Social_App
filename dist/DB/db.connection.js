"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbconnection = dbconnection;
// db.connection.ts
const mongoose_1 = __importDefault(require("mongoose"));
function dbconnection() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            // استخدم MONGO_URI بدلاً من DB_URL_local
            const uri = process.env.MONGO_URI;
            if (!uri) {
                // إضافة تحقق لضمان وجود المتغير
                throw new Error("MONGO_URI is not defined in environment variables.");
            }
            yield mongoose_1.default.connect(uri); // لا تحتاج لـ 'as string' إذا كان هناك تحقق
            console.log(" Database connected");
        }
        catch (error) {
            // سيتم عرض رسالة الخطأ الجديدة إذا لم يتم العثور على MONGO_URI
            console.log(" Database connection error:", error);
        }
    });
}
