const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


async function main() {
await prisma.entry.createMany({
data: [
{
title: 'The Grand Adventure',
type: 'MOVIE',
director: 'Jane Smith',
budget: 50000000,
location: 'New Zealand',
duration: '2h 10m',
yearTime: '2019'
},
{
title: 'Midnight Heist',
type: 'MOVIE',
director: 'Carlos Ruiz',
budget: 30000000,
location: 'Spain',
duration: '1h 45m',
yearTime: '2021'
},
{
title: 'City Lights',
type: 'TV_SHOW',
director: 'A. Director',
budget: 2000000,
location: 'USA',
duration: '45m per ep',
yearTime: '2018-2020'
},
{
title: 'Science Frontier',
type: 'TV_SHOW',
director: 'Dr. K',
budget: 1500000,
location: 'UK',
duration: '50m per ep',
yearTime: '2022-'
}
],
skipDuplicates: true
});


console.log('Seeded database with sample entries');
}


main()
.catch((e) => {
console.error(e);
process.exit(1);
})
.finally(async () => {
await prisma.$disconnect();
});