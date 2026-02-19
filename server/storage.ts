import { db } from "./db";
import { nominations, type InsertNomination, type Nomination } from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  createNomination(nomination: InsertNomination): Promise<Nomination>;
  listNominations(): Promise<Nomination[]>;
  voteForNomination(id: number): Promise<Nomination | null>;
  deleteNomination(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async createNomination(insertNomination: InsertNomination): Promise<Nomination> {
    const [nomination] = await db
      .insert(nominations)
      .values(insertNomination)
      .returning();
    return nomination;
  }

  async listNominations(): Promise<Nomination[]> {
    return db.select().from(nominations).orderBy(sql`${nominations.votes} DESC`);
  }

  async voteForNomination(id: number): Promise<Nomination | null> {
    const [nomination] = await db
      .update(nominations)
      .set({ votes: sql`${nominations.votes} + 1` })
      .where(eq(nominations.id, id))
      .returning();
    return nomination || null;
  }

  async deleteNomination(id: number): Promise<boolean> {
    const result = await db
      .delete(nominations)
      .where(eq(nominations.id, id))
      .returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
