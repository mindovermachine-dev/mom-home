---
title: Repository skills
description: Find the repository-specific agent skills and when to use them.
---

Skills are instructions for a compatible AI assistant, not features of the
published website. They are distinct from the content entries they help create.

| Skill                  | Purpose                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| `documentation-writer` | Plan and write user-oriented documentation using the Diátaxis document types                               |
| `profile-entry`        | Convert a profile issue into a reviewable profile entry and image                                          |
| `project-entry`        | Convert a project issue into a reviewable project entry                                                    |
| `agentic-workflows`    | Route GitHub Agentic Workflow design, creation, debugging and upgrade requests to the appropriate guidance |

For example, open the profile issue form, complete its fields, and assign the
issue to Copilot when requesting assisted implementation. The profile skill
describes the field mapping and validation; the resulting content still requires
review. The project skill follows the corresponding project form. These skills
do not publish an issue form directly to the website.

The workflow router refers to guidance in the `github/gh-aw` repository that is
not stored locally. The skill files are the authoritative instructions for
trigger conditions and current procedure.

## Implementation files

- `.agents/skills/documentation-writer/SKILL.md`.
- `.github/skills/profile-entry/SKILL.md`.
- `.github/skills/project-entry/SKILL.md`.
- `.github/skills/agentic-workflows/SKILL.md`.
- Form inputs: `.github/ISSUE_TEMPLATE/profile.yml` and
  `.github/ISSUE_TEMPLATE/project.yml`.
