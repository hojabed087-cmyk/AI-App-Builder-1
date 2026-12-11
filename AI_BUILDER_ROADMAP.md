# AI Builder integration roadmap

This branch adds a navigable `/builder` starter workspace to the existing FreeLLMAPI client.

## Important status
This is a UI scaffold, not a production AI Studio clone. The current prompt action is intentionally honest: it does not claim to generate code. The GitHub and ZIP actions explain the integrations still required.

## Production implementation sequence
1. Create authenticated project CRUD endpoints (owner-scoped project, files, revisions).
2. Add provider/model selection and stream generation using existing server-side provider routing.
3. Validate model output as a constrained file manifest; reject path traversal, symlinks, binary abuse and oversized files.
4. Persist generated files and revision diffs; add user-approved apply/revert.
5. Implement preview through an isolated disposable container/runtime with network and resource limits.
6. Add ZIP export server-side from an allowlisted workspace snapshot.
7. Add GitHub OAuth App integration. Store encrypted tokens server-side, request minimum scopes, support repo selection/create and push commits only after user confirmation.
8. Add audit logging, rate limits, quotas, secret scanning, CSRF protections and tests.

Never execute generated code in the API process. Never put GitHub tokens or provider secrets in browser localStorage or generated project files.
