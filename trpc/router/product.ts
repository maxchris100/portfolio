import { z } from 'zod';
import { publicProcedure, router } from '../index.js';
import { prisma } from '../../prisma/index.js';
// import moment from 'moment';

export const productRouter = router({
    getAll: publicProcedure.query(async () => {
        const data = await prisma.product.findMany();
        return data.map(product => ({
            ...product,
            // createdAt: moment(product.createdAt).format('YYYY-MM-DD HH:mm:ss'),
            // updatedAt: moment(product.updatedAt).format('YYYY-MM-DD HH:mm:ss'),
        }));
    }),
    // getById: publicProcedure
    //     .input(z.string())
    //     .query(async ({ input }) => {
    //         return await prisma.product.findUnique({ where: { id: input } });
    //     }),

    getById: publicProcedure
        .input(z.string()) // id
        .query(async ({ input }) => {
            const res = await fetch(`http://188.166.232.110:8081/api/post-comments/update`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer YOUR_TOKEN`,
                    'Content-Type': 'application/json',
                },
            });

            if (!res.ok) throw new Error('Failed to fetch from external API');
            const data = await res.json();

            return data;
        }),
    // POST: buat produk
    // create: publicProcedure
    //     .input(z.object({
    //         sku: z.string(),
    //         slug: z.string(),
    //         name: z.string(),
    //         description: z.string(),
    //         price: z.number(),
    //         imageUrl: z.string().url().optional(),
    //         stockQuantity: z.number(),
    //         minimumOrderQuantity: z.number(),
    //     }))
    //     .mutation(async ({ input }) => {
    //         return await prisma.product.create({ data: input });
    //     }),

    // PUT: update produk
    // update: publicProcedure
    //     .input(z.object({
    //         id: z.string(),
    //         sku: z.string(),
    //         slug: z.string(),
    //         name: z.string(),
    //         description: z.string(),
    //         price: z.number(),
    //         imageUrl: z.string().url().optional(),
    //         stockQuantity: z.number(),
    //         minimumOrderQuantity: z.number(),
    //     }))
    //     .mutation(async ({ input }) => {
    //         const { id, ...data } = input;
    //         return await prisma.product.update({
    //             where: { id },
    //             data,
    //         });
    //     }),

    // DELETE: hapus produk
    // delete: publicProcedure
    //     .input(z.object({ id: z.string() }))
    //     .mutation(async ({ input }) => {
    //         return await prisma.product.delete({
    //             where: { id: input.id },
    //         });
    //     }),
});