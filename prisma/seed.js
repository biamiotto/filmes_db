import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.movie.createMany({
        data: [
             {
        id: 1,
        title: 'O Senhor dos Anéis: A Sociedade do Anel',
        description: 'Um jovem hobbit inicia uma jornada para destruir um anel maligno.',
        duration: 178,
        genre: 'Ação / Suspense',
        rating: 8.8,
        available: true,
        createdAt: new Date('2025-01-08T11:00:00Z'),
    },
    {
        id: 2,
        title: 'Forrest Gump',
        description: 'A vida extraordinária de um homem simples que presencia grandes eventos históricos.',
        duration: 142,
        genre: 'Drama / Romance',
        rating: 8.8,
        available: true,
        createdAt: new Date('2025-01-20T15:30:00Z'),
    },
    {
        id: 3,
        title: 'O Cavaleiro das Trevas',
        description: 'Batman enfrenta o caos instaurado pelo Coringa em Gotham.',
        duration: 152,
        genre: 'Ação / Suspense',
        rating: 9.0,
        available: false,
        createdAt: new Date('2025-02-10T09:45:00Z'),
    },
    {
        id: 4,
        title: 'Pulp Fiction: Tempo de Violência',
        description: 'Histórias interligadas do submundo do crime em Los Angeles.',
        duration: 154,
        genre: 'Drama',
        rating: 8.9,
        available: true,
        createdAt: new Date('2025-02-25T18:20:00Z'),
    },
    {
        id: 5,
        title: 'Gladiador',
        description: 'Um general romano busca vingança após ser traído e perder sua família.',
        duration: 155,
        genre: 'Ação / Drama',
        rating: 8.5,
        available: false,
        createdAt: new Date('2025-03-12T14:10:00Z'),
    },
    {
        id: 6,
        title: 'Titanic',
        description: 'Um romance nasce a bordo do navio condenado ao desastre.',
        duration: 195,
        genre: 'Romance / Drama',
        rating: 7.9,
        available: true,
        createdAt: new Date('2025-03-28T20:00:00Z'),
    },
    {
        id: 7,
        title: 'Whiplash: Em Busca da Perfeição',
        description: 'Um jovem baterista enfrenta a pressão extrema de seu exigente professor.',
        duration: 107,
        genre: 'Drama',
        rating: 8.5,
        available: true,
        createdAt: new Date('2025-04-09T10:25:00Z'),
    },
    {
        id: 8,
        title: 'A Origem',
        description: 'Um ladrão invade sonhos para roubar segredos corporativos.',
        duration: 148,
        genre: 'Ficção Científica / Suspense',
        rating: 8.8,
        available: false,
        createdAt: new Date('2025-04-22T16:40:00Z'),
    },
    {
        id: 9,
        title: 'O Silêncio dos Inocentes',
        description: 'Uma agente do FBI busca a ajuda de um serial killer para capturar outro criminoso.',
        duration: 118,
        genre: 'Suspense',
        rating: 8.6,
        available: true,
        createdAt: new Date('2025-05-05T13:15:00Z'),
    },
    {
        id: 10,
        title: 'Coringa',
        description: 'A origem sombria de um homem marginalizado que se torna um símbolo do caos.',
        duration: 122,
        genre: 'Drama / Terror',
        rating: 8.4,
        available: true,
        createdAt: new Date('2025-05-18T17:50:00Z'),
    }
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });