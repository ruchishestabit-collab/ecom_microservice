"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestHelper = void 0;
const testing_1 = require("@nestjs/testing");
const mongodb_memory_server_1 = require("mongodb-memory-server");
const ioredis_mock_1 = __importDefault(require("ioredis-mock"));
const redis_module_1 = require("../modules/redis/redis.module");
class TestHelper {
    static async createTestingModule(imports) {
        // Start MongoDB Memory Server
        this.mongod = await mongodb_memory_server_1.MongoMemoryServer.create();
        const mongoUri = this.mongod.getUri();
        process.env.MONGO_URI = mongoUri;
        // Create Redis Mock
        this.redis = new ioredis_mock_1.default();
        return testing_1.Test.createTestingModule({
            imports: [
                ...imports,
                redis_module_1.RedisModule.register({
                    host: 'localhost',
                    port: 6379,
                }),
            ],
        })
            .overrideProvider('REDIS_CLIENT')
            .useValue(this.redis)
            .compile();
    }
    static async initApp(module) {
        const app = module.createNestApplication();
        await app.init();
        return app;
    }
    static getRedisClient() {
        return this.redis;
    }
    static async cleanup(connection) {
        if (connection) {
            await connection.dropDatabase();
            await connection.close();
        }
        await this.mongod?.stop();
        await this.redis?.quit();
    }
    static async clearRedis() {
        await this.redis?.flushall();
    }
}
exports.TestHelper = TestHelper;
//# sourceMappingURL=test.helper.js.map