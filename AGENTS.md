# WattFit agent contract

Before changes, inspect current branch/PR and read README.md, docs/backlog.md, docs/design-system.md and docs/pilot-checklist.md. Preserve unrelated work.

## Shared software factory principles

Read the [shared principles v0.1](https://github.com/yaminm/roblox-ai-game-template/blob/5b7cdaeed5f25ebd69955c6d80d5b782d94c92aa/docs/SOFTWARE_FACTORY_PRINCIPLES.md) before meaningful product work. This reviewed-in-PR revision is pinned; adopt later versions deliberately. If the cross-repository document cannot be fetched, retain these minimum rules:

- Define the user outcome and acceptance scenario first; finish a valuable journey before widening scope.
- Hide or defer unproven public features with explicit re-entry criteria; retain their code/tests when appropriate.
- Review the whole experience, not just component colors: value first, contextual help, alignment, consistent states, mobile and accessibility.
- Use actual rendered/runtime evidence for UI changes. Synthetic tests are not real-data or real-device acceptance. Report what is pending.
- Fix failure classes with regressions; separate passing CI, preview, merge and verified release. Respect human approval, permissions, privacy and budget gates.
- At milestone close record material corrections, assumptions, blockers and reusable learning candidates. Promote the smallest effective control; avoid premature shared infrastructure.
- Advance independently inside approved scope; escalate high-impact or irreversible decisions.

## Product-specific gates

- Core pilot: CSV meter data acquisition, import, trustworthy plan comparison, understandable recommendation and practical consumption insights. Manual fixed-plan estimation is an alternative. PDF intake is deferred: keep public routes disabled until representative real-bill evidence and product review justify release.
- Keep personal consumption and bills local; never commit customer data or identifying screenshots. Verify tariff claims against primary supplier sources; clearly label incomplete or uncertain terms and estimates. Do not infer hourly usage from aggregate billing data.
- Preserve Sunlight visual identity; inspect rendered desktop/mobile screens for meaningful changes. Include geometry, navigation, errors and recovery in acceptance.
- Run npm test and relevant Playwright checks; review diffs and actual runtime evidence. Batch coherent commits and report exact PR/CI/deployment status. Do not merge or release without explicit approval or a documented applicable standing authorization.
- Record learning in docs/backlog.md or a milestone/PR evidence note. Factory changes are separate from product changes unless necessary to unblock delivery.
