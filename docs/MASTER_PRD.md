# EVEN2WOO AI — Master Product Requirements

## 1. Vision
Help organizations understand their operations, connect systems, automate repetitive work, and improve performance through a family of focused AI-powered SaaS products.

## 2. Product model
A unified platform with shared identity and organization management. Each product can be enabled and subscribed to independently. Product access, roles, usage, and billing must be enforceable server-side.

## 3. Initial audience and market
Initial focus: small and medium businesses, with an architecture that can later support larger organizations. Initial go-to-market: Egypt and GCC. Support Arabic and English, currencies, locale formats, and time zones without hard-coding one market.

## 4. Product portfolio
- Reports: business data analysis, dashboards, AI insights, and exports.
- Intelligence: company and lead research, qualification, and opportunity workflows.
- Automate: workflow orchestration and integrations.
- CX: customer experience and service analytics.
- Tender AI: tender discovery, document extraction, and opportunity qualification.
- AI Assistant: knowledge-grounded assistants, chat widgets, and workflow integrations.

## 5. MVP priority
Build EVEN2WOO Reports first. Do not implement the other products in the first release, but keep boundaries clean enough to add them later.

## 6. Reports MVP user journey
1. User signs in and selects an organization/workspace.
2. User uploads a supported CSV or Excel file.
3. System validates the file and shows a preview.
4. System profiles the dataset: columns, types, missing values, duplicates, and basic distributions.
5. User chooses or confirms a dataset interpretation.
6. System generates a first useful dashboard from supported data.
7. User asks questions about the dataset in natural language.
8. Answers cite the relevant columns/aggregations or show how calculations were derived.
9. User saves an analysis and exports supported outputs.

## 7. MVP functional requirements
- Authentication and organization workspace.
- Secure upload and dataset ownership.
- CSV/XLSX validation and preview.
- Data profiling and quality warnings.
- Explicit, reproducible aggregation logic.
- Dashboard with suitable chart types.
- AI insights grounded in computed results.
- Natural-language Q&A with safeguards against unsupported claims.
- Saved analysis history.
- Export to PDF and/or Excel, with exact MVP export scope confirmed during technical planning.
- Usage measurement sufficient for internal limits; full billing can follow after validation.

## 8. Non-functional requirements
- Tenant isolation and server-side authorization.
- Secure secret management.
- File and request limits.
- Error handling and observability.
- Accessible responsive UI.
- Arabic RTL and English LTR.
- Maintainable modular code and automated tests.
- Clear data retention and deletion behavior.

## 9. Out of scope for first MVP
- Real-time enterprise data warehouse pipelines.
- Arbitrary SQL execution from user prompts.
- Autonomous actions against customer systems.
- Predictive analytics marketed as guaranteed forecasts.
- Full drag-and-drop dashboard designer.
- Complex multi-region infrastructure.
- The other five products.

## 10. Success criteria
A pilot user can securely upload a realistic dataset, understand its quality, obtain accurate and traceable summaries, explore a dashboard, ask supported questions, and export results without accessing another organization's data.

## 11. Open product decisions
These must be resolved before the related implementation:
- Initial file-size, row-count, and column-count limits.
- Exact supported Excel sheet behavior.
- Initial export formats and layout.
- Pilot user segment and representative datasets.
- AI provider and data-processing terms.
- Billing provider and payment availability by target market.
