import Sequelize from "sequelize";

export const sequelize = new Sequelize("postgres", "postgres", "lovehunter79", {
  host: "localhost",
  dialect: "postgres",
});

export async function dbConnection() {
  try {
    // await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    // await sequelize.sync();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}
