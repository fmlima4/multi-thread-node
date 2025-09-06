const fs = require('fs');
const path = require('path');

class PerformanceLogger {
    constructor(type = 'single') {
        this.type = type;
        this.startTime = null;
        this.endTime = null;
        this.attempts = 0;
        this.logFile = path.join(__dirname, `performance_${type}_${this.getTimestamp()}.log`);
        this.initializeLog();
    }

    getTimestamp() {
        return new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    }

    initializeLog() {
        const header = `\n=== ${this.type.toUpperCase()}-THREADED HASH MINING PERFORMANCE LOG ===\n`;
        const timestamp = `Started at: ${new Date().toISOString()}\n`;
        const separator = '='.repeat(60) + '\n';
        
        fs.writeFileSync(this.logFile, header + timestamp + separator);
    }

    start() {
        this.startTime = process.hrtime.bigint();
        this.log(`🚀 Starting ${this.type}-threaded hash mining`);
    }

    stop() {
        this.endTime = process.hrtime.bigint();
        const executionTime = Number(this.endTime - this.startTime) / 1000000; // Convert to milliseconds
        
        this.log(`✅ Hash found! Execution completed`);
        this.log(`⏱️  Total execution time: ${executionTime.toFixed(2)}ms`);
        
        if (this.type === 'multi') {
            this.log(`🧵 Multi-threaded execution completed`);
            this.log(`⚡ Performance: ${(1000 / executionTime).toFixed(2)} operations/second (estimated)`);
        } else {
            this.log(` Total attempts: ${this.attempts}`);
            if (this.attempts > 0) {
                this.log(`⚡ Average time per attempt: ${(executionTime / this.attempts).toFixed(2)}ms`);
                this.log(`🎯 Performance: ${(this.attempts / (executionTime / 1000)).toFixed(2)} attempts/second`);
            }
        }
        
        this.log('='.repeat(60));
    }

    logAttempt(input, nonce, hash, threadId = null) {
        this.attempts++;
        const threadInfo = threadId !== null ? `[Thread ${threadId}] ` : '';
        const message = `${threadInfo}Attempt ${this.attempts}: input:${input} | nonce:${nonce} | hash:${hash}`;
        this.log(message);
    }

    log(message) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;
        
        // Write to file
        fs.appendFileSync(this.logFile, logEntry);
        
        // Also log to console
        console.log(message);
    }

    logWorkerStart(threadId, prefix, input) {
        this.log(` Worker ${threadId} started | Prefix: ${prefix} | Input: ${input}`);
    }

    logWorkerFound(threadId, input, nonce, hash) {
        this.log(` Worker ${threadId} found solution!`);
        this.log(`🏆 Result: input:${input} | nonce:${nonce} | hash:${hash}`);
    }

    logConfiguration(threads, prefix, input) {
        this.log(`⚙️  Configuration:`);
        this.log(`   - Threads: ${threads}`);
        this.log(`   - Prefix: ${prefix}`);
        this.log(`   - Input: ${input}`);
        this.log(`   - CPU Cores: ${require('os').cpus().length}`);
    }

    getLogFilePath() {
        return this.logFile;
    }
}

module.exports = PerformanceLogger;