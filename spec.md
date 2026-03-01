# Specification

## Summary
**Goal:** Implement a Motoko backend actor and wire it to the existing Admin Portal frontend, replacing all hardcoded/local data with backend-sourced data.

**Planned changes:**
- Create `backend/main.mo` as a single Motoko actor exposing `getMembers()`, `getTeams()`, and `login()` functions with the 50-member / 13-team dataset and hardcoded valid credentials
- Update `frontend/src/hooks/useQueries.ts` to add `useMembersQuery()`, `useTeamsQuery()`, and `useLoginMutation()` hooks that call the backend actor via `useActor`
- Update `LoginPage.tsx` to replace hardcoded credential validation with `useLoginMutation()`, storing the username in sessionStorage on success and showing backend error messages on failure
- Update `DashboardPage.tsx` to fetch member data via `useMembersQuery()` instead of local imports, with a loading state while data loads
- Update `TeamsPage.tsx` to fetch team and member data via `useTeamsQuery()` and `useMembersQuery()` instead of local imports
- Update `EvaluationPage.tsx` to fetch team and member data via `useTeamsQuery()` and `useMembersQuery()` instead of local imports

**User-visible outcome:** The Admin Portal is fully connected to a Motoko backend; login, dashboard stats, team cards, and evaluation tabs all display live data served from the canister, while the existing UI layout and interactions remain unchanged.
