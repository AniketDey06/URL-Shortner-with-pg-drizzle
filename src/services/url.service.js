import { and, eq } from "drizzle-orm"
import { db } from "../db/index.js"
import { urlsTable } from "../models/index.js"

export async function createShortenURL({ shortCode, targetURL, userId }) {
    const [result] = await db.insert(urlsTable).values({
        shortCode,
        targetURL,
        userId,
    }).returning({
        id: urlsTable.id,
        shortCode: urlsTable.shortCode,
        targetURL: urlsTable.targetURL
    })

    return result
}

export async function findUrlByShortcode({ shortCode }) {
    const [result] = await db
        .select({
            id: urlsTable.id,
            targetURL: urlsTable.targetURL,
        })
        .from(urlsTable)
        .where(eq(urlsTable.shortCode, shortCode))

    return result
}

export async function getUrlcodeByUserLogedin({ userId }) {
    const codes = await db
        .select({
            shortCode: urlsTable.shortCode,
            targetURL: urlsTable.targetURL,
        })
        .from(urlsTable)
        .where(eq(urlsTable.userId, userId))

    return codes;
}

export async function deleteUrlByIdAndUser({ id, userId }) {
    const result = await db.delete(urlsTable).where(and(
        eq(urlsTable.id, id),
        eq(urlsTable.userId, userId),
    ))

    return result
}

export async function updateURLbyShortcode({ newURL, code }) {
    const result = await db
        .update(urlsTable)
        .set({ targetURL: newURL })
        .where(eq(urlsTable.shortCode, code))

    return result
}