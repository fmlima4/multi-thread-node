# Multi-Thread Node.js Hash Mining

A Node.js project that demonstrates the performance difference between single-threaded and multi-threaded hash mining using SHA-256. The project finds a nonce that, when appended to an input string, produces a hash starting with a specified prefix.

## 🚀 Features

- **Single-threaded implementation** - Sequential hash mining
- **Multi-threaded implementation** - Parallel hash mining using Worker Threads
- **Performance comparison** - Compare execution times between approaches
- **Hash validation** - Built-in validation using OpenSSL

## 📁 Project Structure

```
multi-thread-node/
├── index_single_thread.js    # Single-threaded hash mining
├── index_multi_thread.js     # Multi-threaded hash mining
└── README.md                 # This file
```

## 🛠️ Prerequisites

- Node.js (version 12+ recommended for Worker Threads support)
- OpenSSL (for hash validation)

## 📦 Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd multi-thread-node
   ```

##  Usage

### Single-Threaded Version

Run the single-threaded implementation:

```bash
node index_single_thread.js <prefix> <input_string>
```

**Example:**
```bash
node index_single_thread.js 000 rockeseat+
```

### Multi-Threaded Version

Run the multi-threaded implementation:

```bash
node index_multi_thread.js <number_of_threads> <prefix> <input_string>
```

**Examples:**
```bash
# Use 4 threads
node index_multi_thread.js 4 000 rockeseat+

# Use 8 threads
node index_multi_thread.js 8 0000 rockeseat+

# Use all available CPU cores (default)
node index_multi_thread.js 4 000 rockeseat+
```

## 🔍 How It Works

### Single-Threaded Process
1. Takes a prefix and input string as arguments
2. Generates random nonces sequentially
3. Creates SHA-256 hash of `input + nonce`
4. Checks if hash starts with the specified prefix
5. Continues until a valid hash is found
6. Displays the result

### Multi-Threaded Process
1. Main thread creates multiple worker threads
2. Each worker receives the prefix and input string
3. Workers run in parallel, each generating random nonces
4. When any worker finds a valid hash, it notifies the main thread
5. Main thread terminates all other workers
6. Displays the winning result

## 🧪 Hash Validation

After finding a hash, you can validate it using OpenSSL:

```bash
printf "rockeseat+<nonce>" | openssl sha256
```

Replace `<nonce>` with the actual nonce found by the program.

## ⚡ Performance Notes

- **Multi-threading** typically provides significant performance improvements for CPU-intensive tasks
- The actual speedup depends on:
  - Number of CPU cores available
  - Complexity of the prefix (more zeros = harder to find)
  - System load and other processes

## 🔧 Technical Details

### Dependencies
- `worker_threads` - Node.js built-in module for multi-threading
- `crypto` - Node.js built-in module for SHA-256 hashing
- `os` - Node.js built-in module for CPU core detection

### Key Features
- **Worker Thread Communication** - Uses `parentPort` and `workerData` for inter-thread communication
- **Automatic Cleanup** - Terminates all workers when a solution is found
- **CPU Core Detection** - Automatically uses available CPU cores if not specified
- **Real-time Progress** - Shows hash attempts in real-time (single-threaded version)

## 📊 Example Output

### Single-Threaded
```
input:rockeseat+ | nonce:1234567890 | hash:abc123...
input:rockeseat+ | nonce:0987654321 | hash:def456...
input:rockeseat+ | nonce:1122334455 | hash:000abc123...
```

### Multi-Threaded
```
thread created: 4
thread 2 | input:rockeseat+ | nonce:9988776655 | hash:000def456...
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Learning Objectives

This project demonstrates:
- Node.js Worker Threads API
- CPU-intensive task parallelization
- Inter-process communication in Node.js
- Performance comparison between single and multi-threaded approaches
- Hash mining concepts (similar to cryptocurrency mining)

This README provides a comprehensive overview of your project, including:

1. **Clear description** of what the project does
2. **Installation and usage instructions** with examples
3. **Technical explanation** of how both implementations work
4. **Performance considerations** and validation steps
5. **Code examples** and expected output
6. **Learning objectives** to help others understand the educational value

The README is structured to be both informative for users who want to run the code and educational for developers learning about multi-threading in Node.js.
