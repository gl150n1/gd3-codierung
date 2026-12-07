# Project architecture

- Keep the vehicle catalog in `src/lib/vehicles.ts` and business address/mobile-service policy in `src/lib/business-profile.ts`; browser-safe shared modules keep form options, public business data and tests aligned.
- Preserve the existing TanStack routes and DE/EN dictionary; update content in place instead of introducing replacement navigation or pages.
- Run focused business-rule tests with `bun test src/lib/business-rules.test.js`; this uses Bun's built-in runner without a new runtime dependency.
