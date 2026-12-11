// Type-only imports: stripped out during TS compilation for smaller, tree-shakeable JS bundles.
import type { Request, Response, NextFunction } from "express";
import { getAuth, requireAuth } from "@clerk/express";
import { User } from "../models/User";

// Extend Express Request to include our MongoDB userId for downstream controllers.
export type AuthRequest = Request & {
    userId?: string;
}

export const protectRoute = [
    // 1. Verify Clerk session token; blocks unauthenticated requests automatically.
    requireAuth(),
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            // 2. Extract Clerk's auth ID and rename it to 'clerkId' to avoid confusion with MongoDB _id.
            const { userId: clerkId } = getAuth(req);
            if (!clerkId) return res.status(401).json({ message: "Unauthorized - invalid token" });

            // 3. Bridge Clerk auth to our DB by looking up the user via the stored clerkId field.
            const user = await User.findOne({ clerkId });
            if (!user) return res.status(404).json({ message: "User not found" });

            // 4. Attach the actual MongoDB ObjectId (as string) to req.userId for all subsequent DB queries.
            req.userId = user.id.toString();
            next();
            
        } catch (error) {
            console.error("Error in protectRoute middleware", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
]