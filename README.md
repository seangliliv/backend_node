technology Stack:

Runtime — Node.js + TypeScript
Framework — Express
ORM — Prisma 7
Database — PostgreSQL



## migrate rold 
npx prisma migrate dev --name add_role_to_user

npx prisma generate


## for password

npm install bcrypt
npm install -D @types/bcrypt


## migrate password field 
npx prisma migrate dev --name add_password_to_user

## for Zod 
npm install jsonwebtoken zod
npm install -D @types/jsonwebtoken

## for refresh token 
npx prisma migrate dev --name add_refresh_token
npx prisma generate

