const fs = require('node:fs');
<<<<<<< HEAD
for (const dir of ['allure-results', 'allure-report', 'playwright-report', 'test-results', 'results', 'logs']) {
=======
for (const dir of ['allure-results', 'allure-report', 'playwright-report', 'test-results', 'logs']) {
>>>>>>> ece0be1ca3fec62586541ecdf58c2edc6463e77e
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log('cleaned');
