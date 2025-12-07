# TODO: Fix ESLint Errors in Frontend

## Steps to Complete

- [x] Remove unused import 'useLayoutEffect' from `frontend/src/context/AuthContext.jsx`
- [x] Wrap `fetchSchedule` function in `useCallback` with dependencies `[user.id]` in `frontend/src/pages/student/Schedule.jsx`
- [x] Update `useEffect` dependencies to `[user?.id, fetchSchedule]` in `frontend/src/pages/student/Schedule.jsx`
- [ ] Run ESLint again to verify all errors are fixed
