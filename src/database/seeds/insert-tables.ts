import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("tables").del();

    // Inserts seed entries
    await knex("tables").insert([
        { tablenumber: 1 },
        { tablenumber: 2 },
        { tablenumber: 3 },
        { tablenumber: 4 },
        { tablenumber: 5 },

    ]);
};
