const prefix = process.argv[2];
const input = process.argv.slice(3).join(" ");
const { createHash } = require("crypto");
const PerformanceLogger = require('./logger');

// Initialize logger
const logger = new PerformanceLogger('single');

// Log configuration
logger.logConfiguration(1, prefix, input);

// Start timing
logger.start();

let nonce;
let hash; 
do {
    nonce = `${Math.random().toFixed(10).substring(2)}`
    hash = createHash("sha256").update(`${input}${nonce}`).digest("hex")

    logger.logAttempt(input, nonce, hash);
} while (!hash.startsWith(prefix));

// Stop timing and log results
logger.stop();

console.log(`\n📁 Performance log saved to: ${logger.getLogFilePath()}`);

// to start run -> node index_single_thread.js 000 rockeseat+
//to validate the hash finded run -> printf "rockeseat+<nonse>" | openssl sha256