-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Car" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "dailyRate" REAL NOT NULL,
    "imageUrl" TEXT,
    "type" TEXT NOT NULL DEFAULT 'Sedan',
    "transmission" TEXT NOT NULL DEFAULT 'Automat',
    "fuel" TEXT NOT NULL DEFAULT 'PB 95',
    "hasAC" BOOLEAN NOT NULL DEFAULT true,
    "available" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Car" ("available", "brand", "createdAt", "dailyRate", "id", "imageUrl", "name") SELECT "available", "brand", "createdAt", "dailyRate", "id", "imageUrl", "name" FROM "Car";
DROP TABLE "Car";
ALTER TABLE "new_Car" RENAME TO "Car";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
