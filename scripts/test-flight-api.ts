import { getFlightStatus } from '../src/lib/aviation-stack';

async function main() {
  const flightNumber = 'KL4053';
  console.log(`Fetching status for flight ${flightNumber}...`);
  const flight = await getFlightStatus(flightNumber);

  if (flight) {
    console.log('Flight found:');
    console.log(JSON.stringify(flight, null, 2));
  } else {
    console.log('Flight not found.');
  }
}

main();
