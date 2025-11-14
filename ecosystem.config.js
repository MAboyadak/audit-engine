module.exports = {
  apps: [
    {
      name: 'audit-engine',
      script: 'dist/main.js',
      instances: 2,
      exec_mode: 'cluster',
      env: { NODE_ENV: 'production' }
      // interpreter: '/path/to/your/node' // Optional: set specific node path if needed
    },
    {
      name: 'audit-worker',
      script: 'dist/worker.js',
      instances: 2,
      exec_mode: 'fork',
      env: { NODE_ENV: 'production' }
      // interpreter: '/path/to/your/node' // Optional: set specific node path if needed
    }
  ]
};
