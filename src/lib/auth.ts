import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.DB_URI as string);
const db = client.db("bechedaw");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
    user: {
      additionalFields: {
        role: {
          type: ["admin", "buyer", "seller"],
          input: true,
          defaultValue: "buyer"
        },
        isApprovedseller: {
          type: ["pending", "approved", "rejected"],
          input: true,
          defaultValue: "pending",
        },
        termsAccepted: {
          type: "boolean",
          input: true,
          defaultValue: false,
        }
      }
    },
    emailAndPassword: {
      enabled: true,
    },
    plugins: [jwt()],
    session: {
      cookieCache:{
        enabled:true,
        strategy: 'jwt',
        maxAge: 7* 24* 60 *60
      }
    }
  });