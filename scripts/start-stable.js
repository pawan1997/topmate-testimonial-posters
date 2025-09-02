const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Remotion Studio with Auto-Restart...\n');

function startRemotion() {
  console.log('📡 Launching Remotion studio...');
  
  const remotionProcess = spawn('npx', ['remotion', 'studio', 'src/index.ts'], {
    stdio: 'inherit',
    shell: true,
    cwd: path.join(__dirname, '..')
  });

  remotionProcess.on('error', (error) => {
    console.error('❌ Failed to start Remotion:', error.message);
    console.log('🔄 Restarting in 3 seconds...\n');
    setTimeout(startRemotion, 3000);
  });

  remotionProcess.on('exit', (code, signal) => {
    if (code !== 0) {
      console.log(`⚠️  Remotion process exited with code ${code}`);
      if (signal) {
        console.log(`⚠️  Signal: ${signal}`);
      }
      console.log('🔄 Restarting in 3 seconds...\n');
      setTimeout(startRemotion, 3000);
    } else {
      console.log('✅ Remotion studio stopped normally');
    }
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down Remotion studio...');
    remotionProcess.kill('SIGINT');
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n🛑 Shutting down Remotion studio...');
    remotionProcess.kill('SIGTERM');
    process.exit(0);
  });
}

// Start the server
startRemotion();
