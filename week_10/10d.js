const { URL } = require('url');

const address = 'http://www.example.com/products?category=books&price=low';
const parsedUrl = new URL(address);

console.log('Host:', parsedUrl.host);
console.log('pathname:', parsedUrl.pathname);
console.log('Query Parameters:', Object.fromEntries(parsedUrl.searchParams.entries()));