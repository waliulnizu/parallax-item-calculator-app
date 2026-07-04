import { NextResponse } from 'next/server';

export async function POST(request) {
    try {

        const items = await request.json();


        if (!Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'Invalid input: Items must be a non-empty array' }, { status: 400 });
        }


        const totalSum = items.reduce((sum, item) => sum + Number(item.price), 0);


        const mostExpensiveItem = items.reduce((max, item) =>
            Number(item.price) > Number(max.price) ? item : max, items[0]
        );

        return NextResponse.json({ totalSum, mostExpensiveItem });

    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}