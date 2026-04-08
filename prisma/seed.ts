import {PrismaClient} from "@prisma/client/extension";

const prisma = new PrismaClient()

async function main(){
    console.log("Debut du seeding")
    console.log("Seeding termine !")
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })