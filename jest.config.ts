// jest.config.ts
import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({
    dir: './', // loads next.config.* and .env.* into the test env
});

const config: Config = {
    testEnvironment: 'jest-environment-jsdom',

    // Run patterns
    testMatch: ['<rootDir>/**/*.(test|spec).{ts,tsx,js,jsx}'],
    testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/node_modules/'],

    // Setup for Testing Library, etc.
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

    reporters: [
        'default',
        [
            'jest-trx-results-processor',
            {
                outputFile: 'test-results.trx', // default if omitted
                defaultUserName: 'anonymous', // optional
            },
        ],
    ],

    // Coverage 👇
    collectCoverage: true,
    coverageProvider: 'v8',
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'html', 'cobertura'],
    collectCoverageFrom: [
        // typical Next layouts & components
        'app/**/*.{ts,tsx,js,jsx}',
        'components/**/*.{ts,tsx,js,jsx}',

        // exclude tests, types, build, stories, storybook, dist, etc.
        '!**/*.{test,spec}.{ts,tsx,js,jsx}',
        '!**/*.d.ts',
        '!**/.next/**',
        '!**/node_modules/**',
        '!**/*.stories.{ts,tsx,js,jsx}',
        '!**/coverage/**',
    ],

    // Helpful mappings for CSS modules & TS path aliases
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1',
        '\\.(css|less|sass|scss)$': 'identity-obj-proxy',
    },

    // Allow specific ESM packages in node_modules to be transformed if needed
    // (add here if a lib breaks under Jest)
    // transformIgnorePatterns: [
    //   '/node_modules/(?!(nanoid|uuid|lodash-es)/)',
    // ],

    // Optional: enforce minimum coverage in CI
    // coverageThreshold: {
    //   global: { statements: 70, branches: 60, functions: 70, lines: 70 },
    // },
};

export default createJestConfig(config);
