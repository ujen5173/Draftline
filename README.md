# Draftline

A modern blogging platform developed as part of a technical assessment for **Vynspire AI Labs**.

---

## Reference Design

The UI and overall experience were inspired by the following platform:

* [AutoSend Blog](https://autosend.com/blog)

---

## Notes for the HR & Technical Review Team

The project requirements in the provided PDF were somewhat unclear. Based on my understanding of the assignment, I built a blogging platform following the guidance available in the document.

As the PDF mentioned using dummy APIs, the platform uses mock data sources such as JSONPlaceholder and includes a limited but relevant set of features.

For a broader view of my technical depth and experience, please feel free to review my other projects available on my **GitHub profile**.

---

## Technical Stack

### Runtime & Tooling

* **Node.js** >= 18.x
* **pnpm** (package manager)
* **VS Code** (development environment)

### Frontend

* **Next.js** (App Router)
* **Tailwind CSS** (styling)
* **Zustand** (state management)
* **Zod** (schema validation)

### Authentication

* JWT-based authentication (**mocked**)
* Client-side persistence using **localStorage**

### API Layer

* Dummy / Mock APIs (e.g., **JSONPlaceholder** or local mock services)
* No real backend or database integration
