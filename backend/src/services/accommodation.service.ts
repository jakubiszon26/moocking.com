import {prisma} from '../lib/prisma.js';

export async function findAccommodationById(id: number) {
    return prisma.accommodation.findUnique({
        where: {id: id, isActive: true}, include: {
            owner: {
                select: {id: true, firstName: true, lastName: true},
            },
            accommodationPictures: true,
            accommodationReviews: true
        }
    });
}
