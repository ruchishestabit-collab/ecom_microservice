import { INestApplication } from '@nestjs/common';
import { TestingModule } from '@nestjs/testing';
import { Connection } from 'mongoose';
import IORedis from 'ioredis';
export declare class TestHelper {
    private static mongod;
    private static redis;
    static createTestingModule(imports: any[]): Promise<TestingModule>;
    static initApp(module: TestingModule): Promise<INestApplication>;
    static getRedisClient(): IORedis;
    static cleanup(connection?: Connection): Promise<void>;
    static clearRedis(): Promise<void>;
}
//# sourceMappingURL=test.helper.d.ts.map