import { eq } from "drizzle-orm";
import { db } from "../../db/index";
import {type NewUser, usersTable } from "../../db/schema/user";

//================ create a user ================ //
export const create = async (data: NewUser) => {
  const [user] = await db.insert(usersTable).values(data).returning();
  if (!user) throw new Error("Failed to create user");
  return user;
};

// app.post("/api/users", async (req: Request, res: Response) => {
//*   const [user] = await db.insert(usersTable).values(req.body).returning();

//   res.status(201).json({
//     success: true,
//     message: "User created successfully",
//     data: user,
//   });
// });

//================ update a user ================ //
export const update = async (id: number, data: Partial<NewUser>) => {
  const [user] = await db
    .update(usersTable)
    .set(data)
    .where(eq(usersTable.id, id))
    .returning();

  return user;
};

//================ update a user ================ //
export const remove = async (id: number) => {
  const [user] = await db
    .delete(usersTable)
    .where(eq(usersTable.id, id))
    .returning();
  return user;
};

//================ get all user data ================ //
export const findAll = () => {
  return db.select().from(usersTable);
};
// app.get("/api/users", async (_req: Request, res: Response) => {
//*   const users = await db.select().from(usersTable);
//   res.status(200).json({
//     success: true,
//     message: "user retrieved successfully",
//     data: users,
//   });
// });

//================ get a single user data by :id ================ //
export const findById = async (id: number) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, id));
  return user;
};

// app.get("/api/users/:id", async (req: Request, res: Response) => {
//*   const id = Number(req.params.id);
//*   const [user] = await db
//*     .select()
//*     .from(usersTable)
//*     .where(eq(usersTable.id, id));

//   if (!user) {
//     res.status(404).json({
//       success: false,
//       message: "user not found",
//     });
//     return;
//   }

//   res.status(200).json({
//     success: true,
//     message: "user retrieved successfully",
//     data: user,
//   });
// });

//================ get a single user data by :email ================ //

export const findByEmail = async (email: string) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));
  return user;
};
