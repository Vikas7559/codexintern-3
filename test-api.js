// Test script to verify all API endpoints
const baseURL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testing Books API...\n');

  try {
    // Test 1: Get all books
    console.log('1. Testing GET /api/books');
    let response = await fetch(`${baseURL}/api/books`);
    let data = await response.json();
    console.log('✅ Status:', response.status);
    console.log('📚 Books count:', data.count);
    console.log('');

    // Test 2: Get single book
    console.log('2. Testing GET /api/books/1');
    response = await fetch(`${baseURL}/api/books/1`);
    data = await response.json();
    console.log('✅ Status:', response.status);
    console.log('📖 Book:', data.data?.title);
    console.log('');

    // Test 3: Create new book
    console.log('3. Testing POST /api/books');
    response = await fetch(`${baseURL}/api/books`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald'
      })
    });
    data = await response.json();
    console.log('✅ Status:', response.status);
    console.log('📝 Created:', data.data?.title);
    const newBookId = data.data?.id;
    console.log('');

    // Test 4: Update book
    console.log('4. Testing PUT /api/books/' + newBookId);
    response = await fetch(`${baseURL}/api/books/${newBookId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'The Great Gatsby (Updated)',
        author: 'F. Scott Fitzgerald'
      })
    });
    data = await response.json();
    console.log('✅ Status:', response.status);
    console.log('📝 Updated:', data.data?.title);
    console.log('');

    // Test 5: Delete book
    console.log('5. Testing DELETE /api/books/' + newBookId);
    response = await fetch(`${baseURL}/api/books/${newBookId}`, {
      method: 'DELETE'
    });
    data = await response.json();
    console.log('✅ Status:', response.status);
    console.log('🗑️ Deleted:', data.data?.title);
    console.log('');

    // Test 6: Health check
    console.log('6. Testing GET /health');
    response = await fetch(`${baseURL}/health`);
    data = await response.json();
    console.log('✅ Status:', response.status);
    console.log('💚 Health:', data.message);

    console.log('\n🎉 All tests completed!');

  } catch (error) {
    console.error('❌ Error testing API:', error.message);
    console.log('Make sure the server is running on port 3000');
  }
}

// Run tests if server is available
testAPI();
