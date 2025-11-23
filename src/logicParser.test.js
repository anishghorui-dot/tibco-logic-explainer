/**
 * Test file for TIBCO Logic Parser
 * Run with: node src/logicParser.test.js
 */

import { explainLogic, exampleLogics } from './logicParser.js';

console.log('🧪 Testing TIBCO Logic Explainer\n');
console.log('='.repeat(60));

// Test each example
exampleLogics.forEach((example, index) => {
  console.log(`\n📝 Test ${index + 1}: ${example.title}`);
  console.log('-'.repeat(60));
  console.log(`Input: ${example.logic}`);
  console.log(`\nOutput:`);
  console.log(explainLogic(example.logic));
  console.log('='.repeat(60));
});

// Additional custom tests
const customTests = [
  'if x=5 then y=10',
  'if status!=\'pending\' then process=true',
  'if a>b and c<d then result=\'success\'',
];

console.log('\n\n🔬 Additional Custom Tests\n');
console.log('='.repeat(60));

customTests.forEach((test, index) => {
  console.log(`\n📝 Custom Test ${index + 1}`);
  console.log('-'.repeat(60));
  console.log(`Input: ${test}`);
  console.log(`\nOutput:`);
  console.log(explainLogic(test));
  console.log('='.repeat(60));
});

console.log('\n\n✅ All tests completed!\n');
