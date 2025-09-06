const { isMainThread, Worker, workerData, parentPort } = require("worker_threads")
const PerformanceLogger = require('./logger');

if(isMainThread){
    const { cpus } = require("os")
    const threads = process.argv[2];
    const prefix = isFinite(process.argv[3]) ? process.argv[3] : cpus().length;
    const input = process.argv.slice(4).join(" ");

    // Initialize logger
    const logger = new PerformanceLogger('multi');
    
    // Log configuration
    logger.logConfiguration(threads, prefix, input);
    
    // Start timing
    logger.start();

    console.log( `thread created: ${threads}`)

    const workers = []
    for (let i =0; i < threads; i++){
        //here is where e create new workeres using this file so each worker will run this file
        const worker = new Worker(__filename, {workerData: {prefix, input}})

        worker.on("message", message => {
            workers.filter(otherWorker => otherWorker !== worker)
            .forEach(otherWorker => otherWorker.terminate())

            console.log( `thread ${i} | ${message}`)
            
            // Simple logging - just log the result and stop timing
            logger.log(`🏆 Solution found by thread ${i}: ${message}`);
            logger.stop();
            console.log(`\n📁 Performance log saved to: ${logger.getLogFilePath()}`);
        })

        workers.push(worker);
    }
} else {
    //where we receive the father worker data
    const prefix = workerData.prefix
    const input = workerData.input
    const { createHash } = require("crypto");

    let nonce;
    let hash; 
    do {
        nonce = `${Math.random().toFixed(10).substring(2)}`
        //this is where we are consuming CPU
        hash = createHash("sha256").update(`${input}${nonce}`).digest("hex")
    } while (!hash.startsWith(prefix));

    parentPort.postMessage(`input:${input} | nonce:${nonce} | hash:${hash}`)
} 

// to start run -> node index_multi_thread.js 4 000 rockeseat+ 
//to validate the hash finded run -> printf "rockeseat+<nonse>" | openssl sha256