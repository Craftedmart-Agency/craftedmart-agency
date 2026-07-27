// app/api/users/route.ts
import clientPromise from "@/lib/mogodb";
import { NextRequest, NextResponse } from "next/server";

// POST: Register or save new user with role
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { uid, name, email, provider, user_role } = body;

    if (!uid || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    const client = await clientPromise;
    const db = client.db("webinnovation");
    const usersCollection = db.collection("users");

    // Check if already exists by email or uid
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists", user: existingUser }, { status: 200 });
    }

    // Insert new user with user_role (Default to "normal user" if not provided)
    const newUser = await usersCollection.insertOne({
      uid,
      name,
      email,
      provider,
      user_role: user_role || "normal user",
      createdAt: new Date(),
    });

    return NextResponse.json({ message: "User created", user: newUser }, { status: 201 });

  } catch (error) {
    console.error("Error saving user:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// GET: Fetch user role by UID
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const uid = searchParams.get("uid");

    if (!uid) {
      return NextResponse.json({ error: "Missing uid parameter" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("webinnovation");
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ uid });

    if (!user) {
      return NextResponse.json({ user_role: "normal user" }, { status: 200 });
    }

    return NextResponse.json({ user_role: user.user_role || "normal user" }, { status: 200 });

  } catch (error) {
    console.error("Error fetching user role:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}