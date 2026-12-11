# WanGP / Wan2GP

Official sources:
- Project site: https://www.wangp.ai/
- Repository: https://github.com/c-akhil/Wan2GP
- API documentation: https://github.com/c-akhil/Wan2GP/blob/main/docs/API.md

The documented API is associated with the WanGP Python runtime/session. Do not describe it as a public multi-tenant hosted REST service. The repository documents task submission/progress patterns and optional MCP server operation; confirm current flags and method signatures before implementation. Remote access should use a persistent GPU host behind authenticated HTTPS. Never expose an unauthenticated MCP endpoint. Hardware requirements vary by underlying model and settings; verify current documentation.
